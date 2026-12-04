import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);

function loadTsModule(relativePath, cache = new Map()) {
  const fullPath = path.resolve(process.cwd(), relativePath);
  if (cache.has(fullPath)) return cache.get(fullPath);

  const source = fs.readFileSync(fullPath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });

  const mod = { exports: {} };
  cache.set(fullPath, mod.exports);

  const localRequire = (specifier) => {
    if (specifier.startsWith(".")) {
      const targetTs = path.resolve(path.dirname(fullPath), `${specifier}.ts`);
      return loadTsModule(path.relative(process.cwd(), targetTs), cache);
    }
    return require(specifier);
  };

  const fn = new Function("exports", "require", "module", "__filename", "__dirname", outputText);
  fn(mod.exports, localRequire, mod, fullPath, path.dirname(fullPath));
  return mod.exports;
}

const {
  InMemoryRateLimiter,
  processContactSubmission,
  resolveSmtpConfig,
  getClientIp,
} = loadTsModule("src/lib/contact/contactService.ts");

  const VALID_ENV = {
  SMTP_HOST: "smtp.hostinger.com",
  SMTP_PORT: "465",
  SMTP_SECURE: "true",
  SMTP_USER: "billing@atriowings.in",
  SMTP_PASS: "super-secret-pass",
  SMTP_FROM: "noreply@atriowings.in",
  CONTACT_TO_EMAIL: "billing@atriowings.in",
};

test("successful demo, partner, and contact submissions send escaped emails and customer ack", async () => {
  const sent = [];
  const fakeSend = async (config, mail) => {
    sent.push({ config, mail });
  };

  const baseNow = 1_700_000_000_000;

  const demo = await processContactSubmission(
    {
      type: "demo",
      name: 'Sri <Sakthi> "Textiles"',
      phone: "9876543210",
      email: "owner@sakthi.in",
      businessType: "Textile",
      platform: "Windows Desktop, Mobile App",
      sourcePage: "/pricing",
      formLoadedAt: baseNow - 5000,
    },
    { env: VALID_ENV, now: baseNow, sendMail: fakeSend }
  );

  assert.equal(demo.status, 200);
  assert.deepEqual(demo.body, { ok: true });
  assert.equal(demo.headers["Cache-Control"], "no-store");
  // Business notification + customer acknowledgement
  assert.equal(sent.length, 2);
  assert.equal(sent[0].mail.subject, "New Atriowings Billing Software — Demo Request");
  assert.equal(sent[0].mail.from, '"Atriowings Billing Software" <noreply@atriowings.in>');
  assert.equal(sent[0].mail.to, "billing@atriowings.in");
  assert.equal(sent[0].mail.replyTo, '"Sri Sakthi Textiles" <owner@sakthi.in>');
  assert.ok(sent[0].mail.html.includes("&lt;Sakthi&gt;"));
  assert.ok(sent[0].mail.text.includes("Customer Name:"));
  assert.ok(sent[0].mail.text.includes("Enquiry Submission Date and Time:"));

  // Customer acknowledgement uses configured business sender, not customer email
  assert.equal(sent[1].mail.to, "owner@sakthi.in");
  assert.equal(sent[1].mail.from, '"Atriowings Billing Software" <noreply@atriowings.in>');
  assert.equal(sent[1].mail.replyTo, "billing@atriowings.in");
  assert.match(sent[1].mail.text, /Atriowings Billing Software/);

  const partner = await processContactSubmission(
    {
      type: "partner",
      name: "Karthik POS",
      phone: "9123456789",
      city: "Chennai, TN",
      sourcePage: "//evil.example.com",
      formLoadedAt: baseNow - 5000,
    },
    { env: VALID_ENV, now: baseNow, sendMail: fakeSend }
  );

  assert.equal(partner.status, 200);
  assert.match(sent[2].mail.subject, /New Partner Inquiry/);
  assert.ok(sent[2].mail.text.includes("Source Page: /"));

  const contact = await processContactSubmission(
    {
      type: "contact",
      name: "Meena",
      email: "meena@store.in",
      message: "Need multi-branch billing demo.",
      sourcePage: "/company/contact-us",
      formLoadedAt: baseNow - 5000,
    },
    { env: VALID_ENV, now: baseNow, sendMail: fakeSend }
  );

  assert.equal(contact.status, 200);
  assert.match(sent[3].mail.subject, /New Contact Message/);
  assert.equal(sent[4].mail.to, "meena@store.in");
});

test("fails cleanly with 503 when SMTP credentials are missing without leaking env names", async () => {
  const outcome = await processContactSubmission(
    {
      type: "demo",
      phone: "9876543210",
    },
    {
      env: { SMTP_HOST: "smtp.hostinger.com", SMTP_USER: "", SMTP_PASS: "" },
    }
  );

  assert.equal(outcome.status, 503);
  assert.equal(outcome.body.ok, false);
  assert.ok(!/SMTP_USER|SMTP_PASS|\.env\.local/i.test(outcome.body.error));
  assert.equal(resolveSmtpConfig({ SMTP_USER: "a@b.com", SMTP_PASS: "your-email-password" }), null);
});

test("fails cleanly with 500 when SMTP transport throws", async () => {
  const outcome = await processContactSubmission(
    {
      type: "contact",
      email: "test@example.com",
      message: "Hello",
    },
    {
      env: VALID_ENV,
      sendMail: async () => {
        const err = new Error("EAUTH invalid credentials");
        err.code = "EAUTH";
        throw err;
      },
    }
  );

  assert.equal(outcome.status, 500);
  assert.equal(outcome.body.ok, false);
  assert.ok(!outcome.body.error.includes("EAUTH"));
});

test("rejects invalid contact inputs and unsupported business categories with 400", async () => {
  const missingContact = await processContactSubmission(
    { type: "demo", name: "No Contact" },
    { env: VALID_ENV }
  );
  assert.equal(missingContact.status, 400);

  const badEmail = await processContactSubmission(
    { type: "contact", email: "not-an-email" },
    { env: VALID_ENV }
  );
  assert.equal(badEmail.status, 400);

  for (const invalidCat of ["Grocery", "Medical", "Restaurant"]) {
    const badCategory = await processContactSubmission(
      { type: "demo", phone: "9876543210", businessType: invalidCat },
      { env: VALID_ENV }
    );
    assert.equal(badCategory.status, 400);
  }
});

test("spam protection blocks honeypot, instant bot submits, and link spam", async () => {
  let sentCount = 0;
  const fakeSend = async () => {
    sentCount += 1;
  };
  const now = 1_700_000_000_000;

  // Honeypot triggered -> silent 200 without sending email
  const honeypot = await processContactSubmission(
    {
      type: "demo",
      phone: "9876543210",
      website: "https://spam-bot.example",
      formLoadedAt: now - 5000,
    },
    { env: VALID_ENV, now, sendMail: fakeSend }
  );
  assert.equal(honeypot.status, 200);
  assert.equal(honeypot.spamDropped, true);
  assert.equal(sentCount, 0);

  // Too-fast submission (< 1200ms)
  const tooFast = await processContactSubmission(
    {
      type: "demo",
      phone: "9876543210",
      formLoadedAt: now - 300,
    },
    { env: VALID_ENV, now, sendMail: fakeSend }
  );
  assert.equal(tooFast.status, 400);
  assert.equal(sentCount, 0);

  // Excessive URLs in message
  const linkSpam = await processContactSubmission(
    {
      type: "contact",
      email: "bot@example.com",
      message: "Check https://a.com https://b.com https://c.com https://d.com",
      formLoadedAt: now - 5000,
    },
    { env: VALID_ENV, now, sendMail: fakeSend }
  );
  assert.equal(linkSpam.status, 400);
  assert.equal(sentCount, 0);
});

test("rate limiter blocks after max requests per IP and resets after window", async () => {
  const limiter = new InMemoryRateLimiter(2, 60_000);
  const fakeSend = async () => {};
  const t0 = 1_700_000_000_000;

  const r1 = await processContactSubmission(
    { type: "demo", phone: "9876543210" },
    { env: VALID_ENV, rateLimiter: limiter, clientIp: "203.0.113.10", now: t0, sendMail: fakeSend }
  );
  const r2 = await processContactSubmission(
    { type: "demo", phone: "9876543210" },
    { env: VALID_ENV, rateLimiter: limiter, clientIp: "203.0.113.10", now: t0 + 1000, sendMail: fakeSend }
  );
  const r3 = await processContactSubmission(
    { type: "demo", phone: "9876543210" },
    { env: VALID_ENV, rateLimiter: limiter, clientIp: "203.0.113.10", now: t0 + 2000, sendMail: fakeSend }
  );

  assert.equal(r1.status, 200);
  assert.equal(r2.status, 200);
  assert.equal(r3.status, 429);
  assert.ok(Number(r3.headers["Retry-After"]) > 0);

  // Different IP is unaffected
  const otherIp = await processContactSubmission(
    { type: "demo", phone: "9876543210" },
    { env: VALID_ENV, rateLimiter: limiter, clientIp: "203.0.113.11", now: t0 + 2000, sendMail: fakeSend }
  );
  assert.equal(otherIp.status, 200);

  // Original IP allowed again after window expires
  const afterWindow = await processContactSubmission(
    { type: "demo", phone: "9876543210" },
    { env: VALID_ENV, rateLimiter: limiter, clientIp: "203.0.113.10", now: t0 + 61_000, sendMail: fakeSend }
  );
  assert.equal(afterWindow.status, 200);
});

test("getClientIp extracts first forwarded IP safely", () => {
  const headers = new Headers({ "x-forwarded-for": "198.51.100.1, 10.0.0.1" });
  assert.equal(getClientIp(headers), "198.51.100.1");
  assert.equal(getClientIp(new Headers()), "unknown");
});
