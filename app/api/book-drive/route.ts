import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import nodemailer from "nodemailer";

interface BookDriveFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  vehicleModel: string;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body: BookDriveFormData = await req.json();
    const { firstName, lastName, email, phone, vehicleModel } = body;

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
      subject: "New Test Drive Booking",
      text: `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\nVehicle Model: ${vehicleModel}`,
      html: `<p><strong>Name:</strong> ${firstName} ${lastName}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Phone:</strong> ${phone}</p>
             <p><strong>Vehicle Model:</strong> ${vehicleModel}</p>`,
    });

    return NextResponse.json({ success: true, message: "Test drive email sent successfully!" });
  } catch (error) {
    console.error("Error sending test drive email:", error);
    return NextResponse.json({ success: false, message: "Error sending test drive request" }, { status: 500 });
  }
}
