import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const name = formData.get("name");
    const countryCode = formData.get("countryCode");
    const phone = formData.get("phone");
    const aadhaar = formData.get("aadhaar");

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof countryCode !== "string" ||
      !countryCode.trim() ||
      typeof phone !== "string" ||
      !phone.trim() ||
      !(aadhaar instanceof File)
    ) {
      return NextResponse.json(
        { message: "Please fill in all required fields." },
        { status: 400 },
      );
    }

    const allowedTypes = new Set([
      "application/pdf",
      "image/jpeg",
      "image/png",
    ]);
    if (
      !allowedTypes.has(aadhaar.type) ||
      aadhaar.size === 0 ||
      aadhaar.size > 5 * 1024 * 1024
    ) {
      return NextResponse.json(
        { message: "Upload a non-empty PDF, JPG or PNG smaller than 5 MB." },
        { status: 400 },
      );
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json(
        { message: "Email configuration is missing." },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS.replace(/\s/g, ""),
      },
    });

    await transporter.sendMail({
      from: `"Wedding RSVP" <${process.env.EMAIL_USER}>`,
      to: "agamjasneet7@gmail.com",
      replyTo: process.env.EMAIL_USER,
      subject: `New Wedding RSVP — ${name.trim()}`,
      text: `
New Wedding RSVP

Name: ${name.trim()}
Phone: ${countryCode.trim()} ${phone.trim()}
      `,
      attachments: [
        {
          filename: aadhaar.name,
          content: Buffer.from(await aadhaar.arrayBuffer()),
          contentType: aadhaar.type,
        },
      ],
    });

    return NextResponse.json(
      { message: "RSVP submitted successfully!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("RSVP email error:", error);

    return NextResponse.json(
      { message: "Unable to submit RSVP. Please try again." },
      { status: 500 },
    );
  }
}
