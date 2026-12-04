import test from "node:test";
import assert from "node:assert/strict";
import { loadTsModule } from "./helpers/loadTsModule.mjs";

const TEST_SMTP_ENV = {
  SMTP_HOST: "smtp.example.test",
  SMTP_PORT: "465",
  SMTP_SECURE: "true",
  SMTP_USER: "noreply@atriowings.test",
  SMTP_PASS: "mock-test-secret-only",
  SMTP_FROM: "noreply@atriowings.test",
  CONTACT_TO_EMAIL: "billing@atriowings.test",
};

function withMockedEnv(overrides, fn) {
  const keys = Object.keys(TEST_SMTP_ENV);
  const previous = {};
  for (const k of keys) {
    previous[k] = process.env[k];
  }

  for (const k of keys) {
    if (overrides[k] === undefined) {
      delete process.env[k];
    } else {
      process.env[k] = overrides[k];
    }
  }

  return Promise.resolve()
    .then(fn)
    .finally(() => {
      for (const k of keys) {
        if (previous[k] === undefined) {
          delete process.env[k];
        } else {
          process.env[k] = previous[k];
        }
      }
    });
}

function createIsolatedContactRoute(sendMailImpl) {
  const sentMails = [];
  const transportConfigs = [];

  const mockNodemailer = {
    createTransport(config) {
      transportConfigs.push(config);
      return {
        async sendMail(mail) {
          if (sendMailImpl) {
            await sendMailImpl(config, mail, sentMails);
          } else {
            sentMails.push(mail);
          }
          return { messageId: `<mock-${sentMails.length}@atriowings.test>` };
        },
      };
    },
  };

  // Fresh cache per call isolates the module-scoped contactRateLimiter across tests
  const routeModule = loadTsModule("src/app/api/contact/route.ts", {
    cache: new Map(),
    mocks: { nodemailer: mockNodemailer },
  });

  return { POST: routeModule.POST, sentMails, transportConfigs };
}

function makeJsonRequest(body, options = {}) {
  const {
    ip = "198.51.100.42",
    contentType = "application/json",
    headers: extraHeaders = {},
  } = options;

  const headers = new Headers({
    "content-type": contentType,
    "x-forwarded-for": ip,
    ...extraHeaders,
  });

  const serialized = typeof body === "string" ? body : JSON.stringify(body);
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers,
    body: serialized,
  });
}

test("POST /api/contact handles valid demo enquiry and sends business notification + customer ack", async () => {
  await withMockedEnv(TEST_SMTP_ENV, async () => {
    const { POST, sentMails, transportConfigs } = createIsolatedContactRoute();
    const res = await POST(
      makeJsonRequest({
        type: "demo",
        name: "Anand Kumar",
        phone: "9876543210",
        email: "anand@retail.test",
        businessType: "Retail",
        platform: "Windows Desktop",
        sourcePage: "/pricing",
      })
    );

    assert.equal(res.status, 200);
    assert.equal(res.headers.get("cache-control"), "no-store");
    assert.deepEqual(await res.json(), { ok: true });

    assert.equal(transportConfigs.length, 2);
    assert.equal(sentMails.length, 2);
    assert.equal(sentMails[0].to, "billing@atriowings.test");
    assert.equal(sentMails[0].subject, "New Atriowings Billing Software — Demo Request");
    assert.match(sentMails[0].text, /Business Category: Retail/);
    assert.match(sentMails[0].text, /Preferred Platform: Windows Desktop/);
    assert.equal(sentMails[1].to, "anand@retail.test");
    assert.match(sentMails[1].subject, /We Received Your Enquiry/);
  });
});

test("POST /api/contact handles valid partner and contact enquiries", async () => {
  await withMockedEnv(TEST_SMTP_ENV, async () => {
    const { POST, sentMails } = createIsolatedContactRoute();

    const partnerRes = await POST(
      makeJsonRequest(
        {
          type: "partner",
          name: "Priya Systems",
          phone: "9123456780",
          city: "Coimbatore",
          sourcePage: "/partner",
        },
        { ip: "198.51.100.51" }
      )
    );
    assert.equal(partnerRes.status, 200);
    assert.deepEqual(await partnerRes.json(), { ok: true });
    assert.equal(sentMails.length, 1); // No customer email -> no customer ack
    assert.match(sentMails[0].subject, /New Partner Inquiry/);

    const contactRes = await POST(
      makeJsonRequest(
        {
          type: "contact",
          name: "Suresh",
          email: "suresh@textile.test",
          businessType: "Textile",
          message: "Need multi-counter textile billing walkthrough.",
          sourcePage: "/company/contact-us",
        },
        { ip: "198.51.100.52" }
      )
    );
    assert.equal(contactRes.status, 200);
    assert.deepEqual(await contactRes.json(), { ok: true });
    assert.equal(sentMails.length, 3); // +1 business notification, +1 customer ack
    assert.match(sentMails[1].subject, /New Contact Message/);
    assert.equal(sentMails[2].to, "suresh@textile.test");
  });
});

test("POST /api/contact sends customer ack only when customer email is provided and business mail succeeds", async () => {
  await withMockedEnv(TEST_SMTP_ENV, async () => {
    const { POST, sentMails } = createIsolatedContactRoute();

    // Phone-only demo enquiry -> 1 business notification, 0 customer ack
    const phoneOnly = await POST(
      makeJsonRequest(
        { type: "demo", phone: "9876543210", businessType: "Supermarket" },
        { ip: "198.51.100.61" }
      )
    );
    assert.equal(phoneOnly.status, 200);
    assert.equal(sentMails.length, 1);

    // Email provided -> +1 business notification, +1 customer ack
    const withEmail = await POST(
      makeJsonRequest(
        { type: "demo", phone: "9876543210", email: "owner@supermarket.test" },
        { ip: "198.51.100.62" }
      )
    );
    assert.equal(withEmail.status, 200);
    assert.equal(sentMails.length, 3);
    assert.equal(sentMails[2].to, "owner@supermarket.test");
  });
});

test("POST /api/contact rejects missing fields, invalid email/phone, and unsupported business categories", async () => {
  await withMockedEnv(TEST_SMTP_ENV, async () => {
    const { POST, sentMails } = createIsolatedContactRoute();

    const missing = await POST(
      makeJsonRequest({ type: "demo", name: "Only Name" }, { ip: "198.51.100.71" })
    );
    assert.equal(missing.status, 400);
    assert.equal((await missing.json()).ok, false);

    const badEmail = await POST(
      makeJsonRequest({ type: "contact", email: "invalid-email" }, { ip: "198.51.100.72" })
    );
    assert.equal(badEmail.status, 400);

    const badPhone = await POST(
      makeJsonRequest({ type: "demo", phone: "12345" }, { ip: "198.51.100.73" })
    );
    assert.equal(badPhone.status, 400);

    for (const unsupported of ["Grocery", "Wholesale", "Medical", "Restaurant"]) {
      const res = await POST(
        makeJsonRequest(
          { type: "demo", phone: "9876543210", businessType: unsupported },
          { ip: `198.51.100.74` }
        )
      );
      assert.equal(res.status, 400);
      const body = await res.json();
      assert.equal(body.ok, false);
      assert.match(body.error, /Retail, Supermarket, or Textile/);
    }

    assert.equal(sentMails.length, 0);
  });
});

test("POST /api/contact handles invalid JSON, empty/non-object payloads, wrong content-type, and oversized bodies", async () => {
  await withMockedEnv(TEST_SMTP_ENV, async () => {
    const { POST } = createIsolatedContactRoute();

    const wrongType = await POST(
      makeJsonRequest(
        JSON.stringify({ type: "demo", phone: "9876543210" }),
        { contentType: "text/plain", ip: "198.51.100.81" }
      )
    );
    assert.equal(wrongType.status, 415);

    const invalidJson = await POST(
      makeJsonRequest("{not valid json", { ip: "198.51.100.82" })
    );
    assert.equal(invalidJson.status, 400);

    const emptyBody = await POST(makeJsonRequest("", { ip: "198.51.100.83" }));
    assert.equal(emptyBody.status, 400);

    const arrayBody = await POST(makeJsonRequest("[]", { ip: "198.51.100.84" }));
    assert.equal(arrayBody.status, 400);

    const oversizedBody = await POST(
      makeJsonRequest(
        { type: "contact", email: "a@b.test", message: "x".repeat(17 * 1024) },
        { ip: "198.51.100.85" }
      )
    );
    assert.equal(oversizedBody.status, 413);

    const oversizedHeader = await POST(
      makeJsonRequest(
        { type: "demo", phone: "9876543210" },
        { ip: "198.51.100.86", headers: { "content-length": String(20 * 1024) } }
      )
    );
    assert.equal(oversizedHeader.status, 413);
  });
});

test("POST /api/contact silently drops honeypot submissions without sending email", async () => {
  await withMockedEnv(TEST_SMTP_ENV, async () => {
    const { POST, sentMails, transportConfigs } = createIsolatedContactRoute();
    const res = await POST(
      makeJsonRequest({
        type: "demo",
        phone: "9876543210",
        website: "https://spam.example",
      })
    );

    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });
    assert.equal(sentMails.length, 0);
    assert.equal(transportConfigs.length, 0);
  });
});

test("POST /api/contact enforces per-IP rate limiting (429 + Retry-After)", async () => {
  await withMockedEnv(TEST_SMTP_ENV, async () => {
    const { POST } = createIsolatedContactRoute();
    const targetIp = "203.0.113.99";

    for (let i = 0; i < 5; i++) {
      const okRes = await POST(
        makeJsonRequest({ type: "demo", phone: "9876543210" }, { ip: targetIp })
      );
      assert.equal(okRes.status, 200);
    }

    const limitedRes = await POST(
      makeJsonRequest({ type: "demo", phone: "9876543210" }, { ip: targetIp })
    );
    assert.equal(limitedRes.status, 429);
    assert.ok(Number(limitedRes.headers.get("retry-after")) > 0);
    const limitedBody = await limitedRes.json();
    assert.equal(limitedBody.ok, false);

    // Different client IP remains unaffected
    const otherIpRes = await POST(
      makeJsonRequest({ type: "demo", phone: "9876543210" }, { ip: "203.0.113.100" })
    );
    assert.equal(otherIpRes.status, 200);
  });
});

test("POST /api/contact returns safe 503 when SMTP config is missing and safe 500 when SMTP fails", async () => {
  await withMockedEnv({ ...TEST_SMTP_ENV, SMTP_USER: "", SMTP_PASS: "" }, async () => {
    const { POST } = createIsolatedContactRoute();
    const res = await POST(
      makeJsonRequest({ type: "demo", phone: "9876543210" }, { ip: "198.51.100.91" })
    );
    assert.equal(res.status, 503);
    const body = await res.json();
    assert.equal(body.ok, false);
    assert.ok(!/SMTP_USER|SMTP_PASS|\.env/i.test(body.error));
  });

  await withMockedEnv(TEST_SMTP_ENV, async () => {
    const { POST } = createIsolatedContactRoute(async () => {
      const err = new Error("EAUTH mock-test-secret-only rejected at smtp.example.test");
      err.code = "EAUTH";
      throw err;
    });
    const res = await POST(
      makeJsonRequest({ type: "demo", phone: "9876543210" }, { ip: "198.51.100.92" })
    );
    assert.equal(res.status, 500);
    const body = await res.json();
    assert.equal(body.ok, false);
    assert.ok(!body.error.includes("EAUTH"));
    assert.ok(!body.error.includes("mock-test-secret-only"));
    assert.ok(!body.error.includes("smtp.example.test"));
  });
});
