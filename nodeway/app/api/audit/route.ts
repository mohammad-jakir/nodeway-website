import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Helper: Escape HTML characters to prevent injection/layout breakage
const escapeHtml = (unsafe: unknown): string => {
  if (unsafe === null || unsafe === undefined) return '';
  return String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

// Helper: Escape HTML and preserve newlines as <br/>
const formatText = (text: unknown): string => {
  if (!text) return '';
  return escapeHtml(text).replace(/\n/g, '<br/>');
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const apiKey = process.env.RESEND_API_KEY;

    // 🛑 API Key Not Found: Log to Console & Return Success (Mock Mode)
    if (!apiKey) {
      console.log("========================================");
      console.log("⚠️ NO API KEY FOUND - MOCK MODE ENABLED");
      console.log("📨 Sending to: jakir@nodeway.io (Simulated)");
      console.log("📦 Form Data:", body);
      console.log("========================================");

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      return NextResponse.json({ success: true, message: "Mock submission successful" });
    }

    // ✅ API Key Found: Send Real Email
    const resend = new Resend(apiKey);
    const { name, email, whatsapp, company, role, goal, state, channel, risk, timeline, budget } = body;

    // Safely format channels (handle array, string, or empty)
    let channelsFormatted = 'Not provided';
    if (Array.isArray(channel) && channel.length > 0) {
      channelsFormatted = channel.map((c: unknown) => escapeHtml(c)).join(', ');
    } else if (typeof channel === 'string' && channel.trim() !== '') {
      channelsFormatted = escapeHtml(channel);
    }

    // Prepare content with sanitization (For HTML Body)
    const safeName = escapeHtml(name);
    const safeCompany = escapeHtml(company);
    const safeRole = escapeHtml(role);
    const safeEmail = escapeHtml(email);
    const safeWhatsapp = whatsapp ? escapeHtml(whatsapp) : 'Not provided';
    const safeGoal = formatText(goal);
    const safeState = escapeHtml(state);
    const safeRisk = formatText(risk);
    const safeTimeline = escapeHtml(timeline);
    const safeBudget = escapeHtml(budget);

    // Prepare raw email for Header (For Reply-To)
    const replyToEmail = typeof email === 'string' ? email.trim() : '';

    const data = await resend.emails.send({
      from: 'Nodeway <forms@mail.nodeway.link>',
      to: ['jakir@nodeway.io'],
      replyTo: replyToEmail, // ✅ FIXED: Uses 'replyTo' (camelCase) with raw email
      subject: `[Audit Request] ${safeCompany} - ${safeName}`,
      html: `
        <div style="font-family: sans-serif; color: #0B1F33;">
          <h2 style="color: #335EEA;">New Technical Audit Request</h2>
          <hr style="border: 1px solid #e2e8f0; margin: 20px 0;" />
          
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>WhatsApp:</strong> ${safeWhatsapp}</p>
          <p><strong>Role:</strong> ${safeRole}</p>
          <p><strong>Company:</strong> ${safeCompany}</p>
          
          <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <p><strong>Goal:</strong><br/>${safeGoal}</p>
            <p><strong>Current State:</strong> ${safeState}</p>
            <p><strong>System Types:</strong> ${channelsFormatted}</p>
            <p><strong>Primary Risk:</strong><br/>${safeRisk}</p>
          </div>

          <p><strong>Timeline:</strong> ${safeTimeline}</p>
          <p><strong>Budget Awareness:</strong> ${safeBudget}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Submission Error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}