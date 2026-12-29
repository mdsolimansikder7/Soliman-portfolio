import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  createContactMessage,
  getPortfolioContent,
  updateContactMessage,
} from "@/lib/store";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      message.length > 5000 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { error: "Please check your details and try again." },
        { status: 400 }
      );
    }

    // Save message to Admin Panel Inbox
    let savedMessageId: string | null = null;
    try {
      const saved = await createContactMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        emailDelivered: false,
      });
      savedMessageId = saved.id;
    } catch (storeErr) {
      console.error("Failed to save message to inbox store:", storeErr);
    }

    const user = process.env.EMAIL_USER;
    const appPassword = process.env.EMAIL_APP_PASSWORD;

    if (user && appPassword) {
      try {
        const portfolio = await getPortfolioContent();
        const recipientEmail =
          portfolio.profile.email || "mdsolimansikder62@gmail.com";

        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user,
            pass: appPassword,
          },
        });

        await transporter.sendMail({
          from: `"Portfolio Contact" <${user}>`,
          to: recipientEmail,
          replyTo: {
            name: name.trim(),
            address: email.trim(),
          },
          subject: `Portfolio enquiry from ${name.trim()}`,
          text: [
            `Name: ${name.trim()}`,
            `Email: ${email.trim()}`,
            "",
            "Message:",
            message.trim(),
          ].join("\n"),
        });

        if (savedMessageId) {
          await updateContactMessage(savedMessageId, {
            emailDelivered: true,
          }).catch(() => {});
        }
      } catch (mailError) {
        console.error("Contact form email delivery error:", mailError);
        if (!savedMessageId) {
          return NextResponse.json(
            { error: "Unable to send your message. Please try again later." },
            { status: 500 }
          );
        }
      }
    } else if (!savedMessageId) {
      console.error("Email environment variables are missing.");
      return NextResponse.json(
        { error: "Email service is not configured yet." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      { error: "Unable to send your message. Please try again later." },
      { status: 500 }
    );
  }
}
