import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const RSVP_EVENTS = new Set([
  "Welcome Lunch",
  "Mehendi & Sangeet",
  "Wedding",
  "After-party",
]);

export async function POST(request) {
  try {
    const body = await request.json();

    const { name, countryCode, phone, events, cannotAttend } = body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof countryCode !== "string" ||
      !countryCode.trim() ||
      typeof phone !== "string" ||
      !phone.trim() ||
      !Array.isArray(events) ||
      !events.every((event) => RSVP_EVENTS.has(event)) ||
      (cannotAttend !== true && events.length === 0) ||
      (cannotAttend === true && events.length > 0)
    ) {
      return NextResponse.json(
        { message: "Please fill in all required fields." },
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
      to: "shaadijazzy@gmail.com",
      replyTo: process.env.EMAIL_USER,
      subject: `New Wedding RSVP — ${name.trim()}`,
      text: `
New Wedding RSVP

Name: ${name.trim()}
Phone: ${countryCode.trim()} ${phone.trim()}
Attendance: ${cannotAttend ? "Unable to attend" : "Attending"}
Events: ${cannotAttend ? "None" : events.join(", ")}
      `,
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
