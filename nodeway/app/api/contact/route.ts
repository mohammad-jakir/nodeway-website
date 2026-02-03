import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const apiKey = process.env.RESEND_API_KEY;

    // 🛑 If No API Key, Log to Console & Return Success (Mock Mode)
    if (!apiKey) {
      console.log("========================================");
      console.log("✅ [MOCK API] Form Submitted Successfully!");
      console.log("📝 Data:", body);
      console.log("========================================");
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return NextResponse.json({ success: true, message: "Mock submission successful" });
    }

    // 📧 Real Email Logic (Only if API Key exists)
    const resend = new Resend(apiKey);
    const { name, company, role, goal } = body;

    const data = await resend.emails.send({
      from: 'Nodeway <forms@mail.nodeway.link>',
      to: ['contact@nodeway.io'], // Replace with your email if verified
      subject: `[Audit Request] ${company} - ${name}`,
      html: `
        <div>
          <h2>New Technical Audit Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Company:</strong> ${company}</p>
          <p><strong>Goal:</strong> ${goal}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, data });

  } catch (error) {
    console.error("Submission Error:", error);
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}