import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

type InquiryType = "demo" | "partner" | "contact";

interface ContactPayload {
  type?: InquiryType;
  name?: string;
  phone?: string;
  email?: string;
  platform?: string;
  businessType?: string;
  city?: string;
  message?: string;
  sourcePage?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanField(value: unknown, maxLength = 300): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength);
}

function cleanMultilineField(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function isPlaceholder(value: string): boolean {
  const lower = value.toLowerCase();
  return (
    !value ||
    lower === "your-email@gmail.com" ||
    lower === "your-app-password" ||
    lower.includes("placeholder")
  );
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const type: InquiryType =
    body.type === "partner" || body.type === "contact" ? body.type : "demo";
  const name = cleanField(body.name, 120);
  const phoneDigits = cleanField(body.phone, 20).replace(/\D/g, "");
  const email = cleanField(body.email, 160);
  const platform = cleanField(body.platform, 200);
  const businessType = cleanField(body.businessType, 80);
  const city = cleanField(body.city, 120);
  const message = cleanMultilineField(body.message, 2000);
  const sourcePage = cleanField(body.sourcePage, 160) || "/";

  if (phoneDigits.length < 10 && !email) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid 10-digit mobile number or email address." },
      { status: 400 }
    );
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const smtpUser = (process.env.SMTP_USER ?? "").trim();
  const smtpPass = (process.env.SMTP_PASS ?? "").trim();
  const smtpHost = (process.env.SMTP_HOST ?? "smtp.hostinger.com").trim();
  const smtpPort = Number(process.env.SMTP_PORT ?? "465");
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : smtpPort === 465;
  const toEmail = (process.env.CONTACT_TO_EMAIL ?? smtpUser).trim();

  if (isPlaceholder(smtpUser) || isPlaceholder(smtpPass) || isPlaceholder(toEmail)) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Email service is not configured yet. Please add SMTP_USER and SMTP_PASS in .env.local.",
      },
      { status: 503 }
    );
  }

  const subjectPrefix =
    type === "partner"
      ? "New Partner Inquiry"
      : type === "contact"
      ? "New Contact Message"
      : "New Demo Request";

  const subjectTarget = name || (phoneDigits ? `+91 ${phoneDigits}` : email);
  const subject = `Atriowings Billing Software — ${subjectPrefix} (${subjectTarget})`;

  const submittedAt = new Date().toISOString();
  const rows: { label: string; value: string }[] = [
    { label: "Inquiry Type", value: subjectPrefix },
    ...(name ? [{ label: "Name / Business", value: name }] : []),
    ...(phoneDigits ? [{ label: "Mobile Number", value: `+91 ${phoneDigits}` }] : []),
    ...(email ? [{ label: "Email", value: email }] : []),
    ...(businessType ? [{ label: "Business Category", value: businessType }] : []),
    ...(platform ? [{ label: "Preferred Platform", value: platform }] : []),
    ...(city ? [{ label: "City / State", value: city }] : []),
    ...(message ? [{ label: "Message", value: message }] : []),
    { label: "Source Page", value: sourcePage },
    { label: "Submitted At", value: submittedAt },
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
    : smtpUser;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isFinite(smtpPort) ? smtpPort : 465,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Atriowings Billing Software" <${smtpUser}>`,
      to: toEmail,
      replyTo,
      envelope: {
        from: smtpUser,
        to: toEmail,
      },
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Nodemailer sendMail error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to send email right now. Please verify your SMTP settings or try again.",
      },
      { status: 500 }
    );
  }
}
