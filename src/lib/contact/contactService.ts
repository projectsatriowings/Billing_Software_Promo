import nodemailer from "nodemailer";

export type InquiryType = "demo" | "partner" | "contact";
export const ALLOWED_BUSINESS_CATEGORIES = ["Retail", "Supermarket", "Textile"] as const;
export type BusinessCategory = (typeof ALLOWED_BUSINESS_CATEGORIES)[number];

export interface ContactPayload {
  type?: InquiryType;
  name?: string;
  phone?: string;
  email?: string;
  platform?: string;
  businessType?: string;
  city?: string;
  message?: string;
  selectedPlan?: string;
  billingPeriod?: string;
  selectedAddons?: string[];
  sourcePage?: string;
  website?: string; // Honeypot field (should remain empty for humans)
  formLoadedAt?: number; // Epoch ms when the form mounted
}

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  fromEmail: string;
  toEmail: string;
}

export interface MailOptions {
  from: string;
  to: string;
  replyTo: string;
  envelope: {
    from: string;
    to: string;
  };
  subject: string;
  text: string;
  html: string;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

/**
 * Fixed-window in-memory rate limiter keyed by client identifier (IP).
 * Prunes expired entries when the bucket map grows to avoid unbounded memory use.
 */
export class InMemoryRateLimiter {
  private readonly buckets = new Map<string, RateLimitBucket>();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(maxRequests = 5, windowMs = 15 * 60 * 1000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  check(key: string, now = Date.now()): RateLimitResult {
    if (this.buckets.size > 1000) {
      for (const [k, bucket] of this.buckets.entries()) {
        if (bucket.resetAt <= now) {
          this.buckets.delete(k);
        }
      }
    }

    const existing = this.buckets.get(key);
    if (!existing || existing.resetAt <= now) {
      this.buckets.set(key, { count: 1, resetAt: now + this.windowMs });
      return {
        allowed: true,
        remaining: Math.max(0, this.maxRequests - 1),
        retryAfterSeconds: Math.ceil(this.windowMs / 1000),
      };
    }

    if (existing.count >= this.maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    }

    existing.count += 1;
    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - existing.count),
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
}

export const MIN_HUMAN_SUBMIT_MS = 1200;
const MAX_MESSAGE_URLS = 3;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function cleanField(value: unknown, maxLength = 300): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength);
}

export function cleanMultilineField(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function normalizeSourcePage(value: unknown): string {
  const cleaned = cleanField(value, 160);
  if (!cleaned.startsWith("/") || cleaned.startsWith("//")) return "/";
  return cleaned;
}

export function isPlaceholder(value: string): boolean {
  const lower = value.toLowerCase();
  return (
    !value ||
    lower === "your-email@gmail.com" ||
    lower === "your-email-password" ||
    lower === "your-app-password" ||
    lower.includes("placeholder")
  );
}

export function getClientIp(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "unknown";
}

export function countUrls(text: string): number {
  if (!text) return 0;
  const matches = text.match(/(?:https?:\/\/|www\.)\S+/gi);
  return matches ? matches.length : 0;
}

export function resolveSmtpConfig(env: Record<string, string | undefined>): SmtpConfig | null {
  const user = (env.SMTP_USER ?? "").trim();
  const pass = (env.SMTP_PASS ?? "").trim();
  const host = (env.SMTP_HOST ?? "smtp.hostinger.com").trim();
  const port = Number(env.SMTP_PORT ?? "465");
  const secure =
    env.SMTP_SECURE !== undefined ? env.SMTP_SECURE === "true" : port === 465;
  const fromEmail = (env.SMTP_FROM ?? user).trim();
  const toEmail = (env.CONTACT_TO_EMAIL ?? user).trim();

  if (
    isPlaceholder(user) ||
    isPlaceholder(pass) ||
    isPlaceholder(fromEmail) ||
    isPlaceholder(toEmail) ||
    !host
  ) {
    return null;
  }

  return {
    host,
    port: Number.isFinite(port) && port > 0 ? port : 465,
    secure,
    user,
    pass,
    fromEmail,
    toEmail,
  };
}

export interface ProcessContactDeps {
  env?: Record<string, string | undefined>;
  rateLimiter?: InMemoryRateLimiter;
  clientIp?: string;
  now?: number;
  sendMail?: (config: SmtpConfig, mail: MailOptions) => Promise<void>;
}

export interface ProcessContactOutcome {
  status: number;
  body: {
    ok: boolean;
    error?: string;
  };
  headers?: Record<string, string>;
  spamDropped?: boolean;
}

async function defaultSendMail(config: SmtpConfig, mail: MailOptions): Promise<void> {
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 20_000,
    greetingTimeout: 20_000,
    socketTimeout: 25_000,
  });

  await transporter.sendMail(mail);
}

export async function processContactSubmission(
  body: ContactPayload,
  deps: ProcessContactDeps = {}
): Promise<ProcessContactOutcome> {
  const now = deps.now ?? Date.now();
  const clientIp = deps.clientIp ?? "unknown";
  const baseHeaders: Record<string, string> = {
    "Cache-Control": "no-store",
  };

  // 1. Rate limiting per IP
  if (deps.rateLimiter) {
    const rate = deps.rateLimiter.check(clientIp, now);
    if (!rate.allowed) {
      return {
        status: 429,
        body: {
          ok: false,
          error: "Too many enquiries submitted. Please wait a few minutes before trying again.",
        },
        headers: {
          ...baseHeaders,
          "Retry-After": String(rate.retryAfterSeconds),
        },
      };
    }
  }

  // 2. Honeypot spam protection (silent drop so bots cannot probe)
  const honeypot = cleanField(body.website, 200);
  if (honeypot) {
    console.warn("Contact form honeypot triggered; dropping submission.");
    return {
      status: 200,
      body: { ok: true },
      headers: baseHeaders,
      spamDropped: true,
    };
  }

  // 3. Minimum submission timing check against automated instant-posts
  if (typeof body.formLoadedAt === "number" && Number.isFinite(body.formLoadedAt)) {
    const elapsed = now - body.formLoadedAt;
    if (elapsed >= 0 && elapsed < MIN_HUMAN_SUBMIT_MS) {
      return {
        status: 400,
        body: {
          ok: false,
          error: "Please take a moment to review your details before submitting.",
        },
        headers: baseHeaders,
      };
    }
  }

  // 4. Sanitize and validate fields
  const type: InquiryType =
    body.type === "partner" || body.type === "contact" ? body.type : "demo";
  const name = cleanField(body.name, 120);
  const phoneDigits = cleanField(body.phone, 20).replace(/\D/g, "");
  const email = cleanField(body.email, 160);
  const platform = cleanField(body.platform, 200);
  const businessType = cleanField(body.businessType, 80);
  const city = cleanField(body.city, 120);
  const message = cleanMultilineField(body.message, 2000);
  const selectedPlan = cleanField(body.selectedPlan, 80);
  const billingPeriod = cleanField(body.billingPeriod, 40);
  const selectedAddons = Array.isArray(body.selectedAddons)
    ? body.selectedAddons
        .map((item) => cleanField(item, 140))
        .filter(Boolean)
        .slice(0, 20)
    : [];
  const sourcePage = normalizeSourcePage(body.sourcePage);

  if (phoneDigits.length < 10 && !email) {
    return {
      status: 400,
      body: {
        ok: false,
        error: "Please provide a valid 10-digit mobile number or email address.",
      },
      headers: baseHeaders,
    };
  }

  if (phoneDigits && (phoneDigits.length < 10 || phoneDigits.length > 15)) {
    return {
      status: 400,
      body: {
        ok: false,
        error: "Please enter a valid 10-digit mobile number.",
      },
      headers: baseHeaders,
    };
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: 400,
      body: {
        ok: false,
        error: "Please enter a valid email address.",
      },
      headers: baseHeaders,
    };
  }

  if (countUrls(message) > MAX_MESSAGE_URLS || countUrls(name) > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        error: "Your message contains too many links and could not be accepted.",
      },
      headers: baseHeaders,
    };
  }

  if (
    businessType &&
    !ALLOWED_BUSINESS_CATEGORIES.includes(businessType as BusinessCategory)
  ) {
    return {
      status: 400,
      body: {
        ok: false,
        error: "Please select a valid business category (Retail, Supermarket, or Textile).",
      },
      headers: baseHeaders,
    };
  }

  // 5. Resolve SMTP config without exposing internal configuration details
  const smtpConfig = resolveSmtpConfig(deps.env ?? process.env);
  if (!smtpConfig) {
    console.error("Enquiry service unavailable: SMTP credentials are missing or invalid.");
    return {
      status: 503,
      body: {
        ok: false,
        error: "Enquiry service is temporarily unavailable. Please try again later.",
      },
      headers: baseHeaders,
    };
  }

  // 6. Compose email safely (HTML-escaped, header-injection safe)
  const subjectPrefix =
    type === "partner"
      ? "New Partner Inquiry"
      : type === "contact"
      ? "New Contact Message"
      : "Demo Request";

  const subjectTarget = name || (phoneDigits ? `+91 ${phoneDigits}` : email);
  const hasAddons = selectedAddons.length > 0;
  const subject =
    type === "demo"
      ? hasAddons
        ? `New Atriowings Billing Software — Plan & Add-ons Enquiry (${selectedPlan || "Custom"})`
        : selectedPlan
        ? `New Atriowings Billing Software — ${selectedPlan} Demo / Trial Request`
        : "New Atriowings Billing Software — Demo Request"
      : `Atriowings Billing Software — ${subjectPrefix} (${subjectTarget})`;

  const submittedAt = new Date(now).toISOString();
  const rows: { label: string; value: string }[] = [
    { label: "Inquiry Type", value: subjectPrefix },
    ...(name ? [{ label: "Customer Name", value: name }] : []),
    ...(phoneDigits ? [{ label: "Mobile Number", value: `+91 ${phoneDigits}` }] : []),
    ...(email ? [{ label: "Email Address", value: email }] : []),
    ...(businessType ? [{ label: "Business Category", value: businessType }] : []),
    ...(platform ? [{ label: "Preferred Platform", value: platform }] : []),
    ...(selectedPlan ? [{ label: "Selected Plan", value: selectedPlan }] : []),
    ...(billingPeriod ? [{ label: "Billing Period", value: billingPeriod }] : []),
    ...(selectedAddons.length > 0
      ? [{ label: "Selected Add-ons", value: selectedAddons.join("\n") }]
      : []),
    ...(city ? [{ label: "City / Location", value: city }] : []),
    ...(message ? [{ label: "Additional Message", value: message }] : []),
    { label: "Source Page", value: sourcePage },
    { label: "Enquiry Submission Date and Time", value: submittedAt },
  ];

  const text = [
    `Atriowings Billing Software — ${subjectPrefix}`,
    "",
    ...rows.map((r) => `${r.label}: ${r.value}`),
    "",
    "Sent via the Atriowings Billing Software website inquiry form.",
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin: 0; padding: 16px; background-color: #F9EEF3; font-family: Arial, Helvetica, sans-serif; color: #371024;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #E9B1C8; border-radius: 12px; overflow: hidden;">
    <div style="background-color: #371024; color: #ffffff; padding: 18px 24px;">
      <h2 style="margin: 0; font-size: 18px; font-weight: 700;">Atriowings Billing Software &mdash; ${escapeHtml(subjectPrefix)}</h2>
    </div>
    <div style="padding: 20px 24px; background-color: #ffffff;">
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        ${rows
          .map(
            (r) => `
          <tr>
            <td style="padding: 8px 12px 8px 0; color: #723351; font-weight: 600; vertical-align: top; width: 160px; border-bottom: 1px solid #F9EEF3;">
              ${escapeHtml(r.label)}
            </td>
            <td style="padding: 8px 0; color: #371024; border-bottom: 1px solid #F9EEF3; white-space: pre-wrap;">
              ${escapeHtml(r.value)}
            </td>
          </tr>`
          )
          .join("")}
      </table>
      <p style="margin: 16px 0 0; font-size: 12px; color: #723351;">
        Sent via the Atriowings Billing Software website inquiry form.
      </p>
    </div>
  </div>
</body>
</html>`;

  const safeReplyToName = name.replace(/["<>]/g, "");
  const replyTo = email
    ? safeReplyToName
      ? `"${safeReplyToName}" <${email}>`
      : email
    : smtpConfig.fromEmail;

  const mail: MailOptions = {
    from: `"Atriowings Billing Software" <${smtpConfig.fromEmail}>`,
    to: smtpConfig.toEmail,
    replyTo,
    envelope: {
      from: smtpConfig.fromEmail,
      to: smtpConfig.toEmail,
    },
    subject,
    text,
    html,
  };

  try {
    const send = deps.sendMail ?? defaultSendMail;
    await send(smtpConfig, mail);

    // Send customer acknowledgement email when a valid customer email was provided
    if (email) {
      const ackGreeting = name ? `Hello ${name},` : "Hello,";
      const ackText = [
        ackGreeting,
        "",
        "Thank you for your interest in Atriowings Billing Software!",
        "We have received your enquiry and our team will contact you shortly to coordinate your walkthrough.",
        "",
        "Best regards,",
        "Atriowings Billing Software Team",
      ].join("\n");

      const ackHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Atriowings Billing Software — Enquiry Received</title>
</head>
<body style="margin: 0; padding: 16px; background-color: #F9EEF3; font-family: Arial, Helvetica, sans-serif; color: #371024;">
  <div style="max-width: 560px; margin: 0 auto; background-color: #ffffff; border: 1px solid #E9B1C8; border-radius: 12px; overflow: hidden;">
    <div style="background-color: #371024; color: #ffffff; padding: 18px 24px;">
      <h2 style="margin: 0; font-size: 18px; font-weight: 700;">Atriowings Billing Software</h2>
    </div>
    <div style="padding: 20px 24px; font-size: 14px; line-height: 1.6;">
      <p style="margin: 0 0 12px;">${escapeHtml(ackGreeting)}</p>
      <p style="margin: 0 0 12px;">
        Thank you for your interest in <strong>Atriowings Billing Software</strong>! We have received your enquiry and our team will contact you shortly.
      </p>
      <p style="margin: 16px 0 0; color: #723351; font-size: 13px;">
        Best regards,<br />
        <strong>Atriowings Billing Software Team</strong>
      </p>
    </div>
  </div>
</body>
</html>`;

      try {
        await send(smtpConfig, {
          from: `"Atriowings Billing Software" <${smtpConfig.fromEmail}>`,
          to: email,
          replyTo: smtpConfig.toEmail,
          envelope: {
            from: smtpConfig.fromEmail,
            to: email,
          },
          subject: "Atriowings Billing Software — We Received Your Enquiry",
          text: ackText,
          html: ackHtml,
        });
      } catch (ackErr) {
        const ackCode =
          ackErr && typeof ackErr === "object" && "code" in ackErr
            ? String(ackErr.code)
            : "UNKNOWN";
        console.warn(`Customer acknowledgement email failed (code=${ackCode}).`);
      }
    }

    return {
      status: 200,
      body: { ok: true },
      headers: baseHeaders,
    };
  } catch (err) {
    const errCode =
      err && typeof err === "object" && "code" in err ? String(err.code) : "UNKNOWN";
    const errMsg = err instanceof Error ? err.message : "";
    console.error(`Enquiry sendMail failed (type=${type}, code=${errCode}): ${errMsg}`);
    return {
      status: 500,
      body: {
        ok: false,
        error: "Unable to send your enquiry right now. Please try again later.",
      },
      headers: baseHeaders,
    };
  }
}
