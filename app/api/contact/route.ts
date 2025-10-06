import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import nodemailer from "nodemailer";

interface PartnershipFormData {
  firstName: string;
  lastName: string;
  email: string;
  state: string;
  city: string;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body: PartnershipFormData = await req.json();
    const { firstName, lastName, email, state, city } = body;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST as string,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER as string,
        pass: process.env.SMTP_PASS as string,
      },
    });

    await transporter.sendMail({
      from: `"${firstName} ${lastName}" <${email}>`,
      to: "vaibhavthakkar26051999@gmail.com",
      subject: "New Contact Form Submission",
      text: `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${state}\nMessage: ${city}`,
      html: `<p><strong>Name:</strong> ${firstName} ${lastName}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>State:</strong> ${state}</p>
             <p><strong>City:</strong> ${city}</p>`,
    });

    return NextResponse.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json({ success: false, message: "Error sending email" }, { status: 500 });
  }
}
