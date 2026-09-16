import path from "path";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactFormSchema } from "@/lib/validations/contact-us";

// ── reCAPTCHA v2 verification ──────────────────────────────────────────────
async function verifyRecaptcha(token: string): Promise<boolean> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;
  if (!secretKey) {
    console.error("[contact] RECAPTCHA_SECRET_KEY is not configured");
    return false;
  }
  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `secret=${encodeURIComponent(secretKey)}&response=${encodeURIComponent(token)}`,
    });
    const data = (await res.json()) as { success: boolean; score?: number; action?: string };
    if (!data.success) return false;
    if (data.action && data.action !== "contact_form") return false;

    // For v3, also verify the score is reasonable (e.g., >= 0.5)
    if (data.score !== undefined) {
      return data.score >= 0.5;
    }
    return true;
  } catch (err) {
    console.error("[contact] reCAPTCHA verification error:", err);
    return false;
  }
}

// ── Nodemailer transporter ─────────────────────────────────────────────────
function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

// ── Route handler ──────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate with Zod
    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { fullName, organisation, email, phone, message, tier, captchaToken } = parsed.data;

    // Verify reCAPTCHA token
    const captchaValid = await verifyRecaptcha(captchaToken ?? "");
    if (!captchaValid) {
      return NextResponse.json(
        { error: "CAPTCHA verification failed. Please complete the checkbox and try again." },
        { status: 400 },
      );
    }

    const transporter = createTransporter();
    const salesEmail = process.env.CONTACT_SALES_EMAIL ?? "sales@nestnepal.com.np";
    const pdfPath = path.join(process.cwd(), "public", "company-profile.pdf");

    // ── Email 1: Internal alert to sales team ──────────────────────────────
    await transporter.sendMail({
      from: `"Nest SMS Contact Form" <${process.env.SMTP_USER}>`,
      to: salesEmail,
      replyTo: email,
      subject: `New Quote Request from ${fullName} (${organisation})`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
          <div style="background:#0565EB;padding:24px 32px;">
            <h2 style="color:#fff;margin:0;font-size:20px;"> New Contact Form Submission</h2>
          </div>
          <div style="padding:32px;">
            <table style="width:100%;border-collapse:collapse;font-size:15px;">
              <tr>
                <td style="padding:10px 12px;font-weight:bold;color:#6b7280;width:140px;">Full Name</td>
                <td style="padding:10px 12px;color:#111827;">${fullName}</td>
              </tr>
              <tr style="background:#f9fafb;">
                <td style="padding:10px 12px;font-weight:bold;color:#6b7280;">Organisation</td>
                <td style="padding:10px 12px;color:#111827;">${organisation}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px;font-weight:bold;color:#6b7280;">Email</td>
                <td style="padding:10px 12px;"><a href="mailto:${email}" style="color:#0565EB;">${email}</a></td>
              </tr>
              <tr style="background:#f9fafb;">
                <td style="padding:10px 12px;font-weight:bold;color:#6b7280;">Phone</td>
                <td style="padding:10px 12px;color:#111827;">${phone}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px;font-weight:bold;color:#6b7280;">Selected Tier</td>
                <td style="padding:10px 12px;color:#111827;">${tier}</td>
              </tr>
              <tr style="background:#f9fafb;">
                <td style="padding:10px 12px;font-weight:bold;color:#6b7280;vertical-align:top;">Message</td>
                <td style="padding:10px 12px;color:#111827;white-space:pre-wrap;">${message}</td>
              </tr>
            </table>
          </div>
          <div style="padding:16px 32px;background:#f9fafb;border-top:1px solid #e5e7eb;font-size:13px;color:#9ca3af;">
            Sent via Nest SMS Contact Form
          </div>
        </div>
      `,
    });

    // ── Email 2: Thank-you to the submitter with company profile PDF ────────
    await transporter.sendMail({
      from: `"Nest SMS" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Thank you for contacting Nest SMS! ",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
          <div style="background:#0565EB;padding:40px 32px;text-align:center;">
            <h1 style="color:#fff;margin:0;font-size:28px;font-weight:bold;">Thank You, ${fullName}!</h1>
            <p style="color:#bfdbfe;margin:8px 0 0;font-size:16px;">We've received your message.</p>
          </div>
          <div style="padding:40px 32px;background:#fff;">
            <p style="color:#374151;font-size:16px;line-height:1.7;margin:0 0 20px;">
              Thank you for reaching out to <strong>Nest SMS</strong>. Our sales team has been notified
              and will get back to you within <strong>a days</strong>.
            </p>
            <p style="color:#374151;font-size:16px;line-height:1.7;margin:0 0 24px;">
              We've attached our <strong>Company Profile</strong> to this email so you can explore our
              services, solutions, and capabilities while you wait.
            </p>
            <div style="background:#eff6ff;border-left:4px solid #0565EB;border-radius:0 8px 8px 0;padding:20px 24px;margin-bottom:32px;">
              <p style="margin:0 0 8px;font-weight:bold;color:#0565EB;font-size:15px;">Your Submission Summary</p>
              <p style="margin:4px 0;color:#374151;font-size:14px;"><strong>Organisation:</strong> ${organisation}</p>
              <p style="margin:4px 0;color:#374151;font-size:14px;"><strong>Selected Plan:</strong> ${tier}</p>
              <p style="margin:4px 0;color:#374151;font-size:14px;"><strong>Phone:</strong> ${phone}</p>
            </div>
            <p style="color:#6b7280;font-size:14px;margin:0 0 32px;">
              Have an urgent query? Simply reply to this email and we'll get back to you as soon as possible.
            </p>
            <p style="color:#374151;font-size:15px;margin:0;">
              Warm regards,<br/>
              <strong>The Nest SMS Team</strong><br/>
              <span style="color:#6b7280;font-size:13px;">Nepal's Leading Bulk SMS Provider</span>
            </p>
          </div>
          <div style="padding:20px 32px;background:#f9fafb;border-top:1px solid #e5e7eb;text-align:center;">
            <p style="margin:0;font-size:13px;color:#9ca3af;">
              © 2025 Nest SMS · Nepal
            </p>
          </div>
        </div>
      `,
      attachments: [
        {
          filename: "Nest-SMS-Company-Profile.pdf",
          path: pdfPath,
          contentType: "application/pdf",
        },
      ],
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[contact] Failed to process contact form:", error);
    return NextResponse.json(
      { error: "Failed to send your message. Please try again later." },
      { status: 500 },
    );
  }
}
