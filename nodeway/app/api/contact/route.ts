// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CONTACT_TO = process.env.CONTACT_TO;
const CONTACT_FROM = process.env.CONTACT_FROM;

const resend = new Resend(RESEND_API_KEY);

/**
 * POST /api/contact
 * Accepts JSON: { name, email, message }
 */
export async function POST(req: NextRequest) {
  try {
    if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
      console.error(
        "[api/contact] Missing RESEND_API_KEY / CONTACT_TO / CONTACT_FROM env variables."
      );
      return NextResponse.json(
        { ok: false, error: "Server email configuration is missing." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { name, email, message } = body as {
      name?: string;
      email?: string;
      message?: string;
    };

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Name, email and message are required." },
        { status: 400 }
      );
    }

    // Metadata
    const submittedAt = new Date().toISOString();
    const ip =
      req.headers.get("x-forwarded-for") ||
      req.headers.get("x-real-ip") ||
      "Unknown";
    const sourceUrl = req.headers.get("referer") || "Unknown";

    // === CLEAN, WHITE-SPACE-FIRST HTML TEMPLATE ===
    const html = `
    <div style="margin:0;padding:24px 16px;background:#ffffff;
                font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
                color:#0f172a;">
      <div style="max-width:640px;margin:0 auto;">

        <!-- Text-based logo -->
<div style="text-align:center;margin-bottom:24px;">
  <div style="font-size:18px;font-weight:600;letter-spacing:0.02em;color:#0f172a;">
    nodeway<span style="color:#335EEA;">.</span>
  </div>
</div>

        <!-- Title + intro -->
        <h1 style="margin:0 0 8px;font-size:18px;font-weight:600;color:#0f172a;">
          New contact request
        </h1>
        <p style="margin:0 0 24px;font-size:14px;color:#64748b;">
          Someone just submitted the contact form on nodeway.io.
        </p>

        <!-- Divider -->
        <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0 20px;">

        <!-- Contact details -->
        <h2 style="margin:0 0 10px;font-size:15px;font-weight:600;color:#0f172a;">
          Contact details
        </h2>

        <p style="margin:0 0 6px;font-size:14px;color:#111827;">
          <strong>Name:</strong> ${escapeHtml(name)}
        </p>
        <p style="margin:0 0 18px;font-size:14px;color:#111827;">
          <strong>Email:</strong> ${escapeHtml(email)}
        </p>

        <!-- Divider -->
        <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0 20px;">

        <!-- Message -->
        <h2 style="margin:0 0 10px;font-size:15px;font-weight:600;color:#0f172a;">
          Message
        </h2>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#111827;white-space:pre-wrap;">
          ${escapeHtml(message)}
        </p>

        <!-- Divider -->
        <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0 18px;">

        <!-- Submission info (metadata) -->
        <h2 style="margin:0 0 8px;font-size:13px;font-weight:600;color:#0f172a;">
          Submission info
        </h2>
        <p style="margin:0 0 4px;font-size:12px;color:#4b5563;">
          <strong>Submitted at:</strong> ${submittedAt}
        </p>
        <p style="margin:0 0 4px;font-size:12px;color:#4b5563;">
          <strong>IP address:</strong> ${ip}
        </p>
        <p style="margin:0 0 0;font-size:12px;color:#4b5563;">
          <strong>Source page:</strong> ${sourceUrl}
        </p>

        <!-- Footer -->
        <p style="margin:28px 0 0;font-size:11px;color:#9ca3af;">
          © ${new Date().getFullYear()} nodeway — automate your way.
        </p>
      </div>
    </div>
    `;

    await resend.emails.send({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      subject: `New message from ${name}`,
      html,
      replyTo: email,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("[api/contact] Error sending email:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Something went wrong while sending your message.",
      },
      { status: 500 }
    );
  }
}

/**
 * Simple HTML escaping to avoid breaking the email layout.
 */
function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
