import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getAdminSession } from "@/lib/auth";
import {
  appendReplyToContactMessage,
  deleteContactMessage,
  getContactMessageById,
  getContactMessages,
  getPortfolioContent,
  updateContactMessage,
} from "@/lib/store";

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildReplyHtmlEmail(params: {
  replyBody: string;
  recipientName: string;
  originalMessage: string;
  originalDate: string;
  senderName: string;
  senderRole: string;
  senderEmail: string;
  senderGithub?: string;
  senderLinkedin?: string;
}): string {
  const formattedReply = escapeHtml(params.replyBody).replace(/\r?\n/g, "<br />");
  const formattedOriginal = escapeHtml(params.originalMessage).replace(
    /\r?\n/g,
    "<br />"
  );
  const safeSenderName = escapeHtml(params.senderName);
  const safeSenderRole = escapeHtml(params.senderRole);
  const safeRecipientName = escapeHtml(params.recipientName);
  const safeDate = escapeHtml(params.originalDate);

  const socialLinks: string[] = [];
  if (params.senderGithub) {
    socialLinks.push(
      `<a href="${escapeHtml(params.senderGithub)}" style="color:#6b8e23;text-decoration:none;font-weight:600;">GitHub</a>`
    );
  }
  if (params.senderLinkedin) {
    socialLinks.push(
      `<a href="${escapeHtml(params.senderLinkedin)}" style="color:#6b8e23;text-decoration:none;font-weight:600;">LinkedIn</a>`
    );
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:24px 12px;background-color:#f4f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#181b20;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e4e7ec;">
    <tr>
      <td style="background:#0b0d10;padding:20px 26px;border-bottom:3px solid #c5f36a;">
        <span style="font-size:18px;font-weight:800;color:#f4f4f1;letter-spacing:-0.4px;">
          soliman<span style="color:#c5f36a;">.</span><span style="font-size:12px;color:#9da5ad;font-weight:500;letter-spacing:1px;margin-left:2px;">dev</span>
        </span>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 26px 22px;font-size:15px;line-height:1.7;color:#1f242b;">
        <div>${formattedReply}</div>

        <div style="margin-top:28px;padding-top:18px;border-top:1px solid #eaecf0;">
          <strong style="display:block;font-size:14px;color:#11151a;">${safeSenderName}</strong>
          <span style="display:block;font-size:12px;color:#667085;margin-top:2px;">${safeSenderRole}</span>
          ${
            socialLinks.length > 0
              ? `<div style="margin-top:8px;font-size:12px;color:#98a2b3;">${socialLinks.join(" &nbsp;·&nbsp; ")}</div>`
              : ""
          }
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:0 26px 26px;">
        <div style="background:#f8f9fb;border-left:3px solid #c5f36a;border-radius:8px;padding:14px 16px;font-size:12px;line-height:1.6;color:#5c6470;">
          <div style="font-weight:600;color:#344054;margin-bottom:6px;">
            Original message from ${safeRecipientName} (${safeDate}):
          </div>
          <div>${formattedOriginal}</div>
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const messages = await getContactMessages();
  return NextResponse.json({ messages });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = String(body?.id || "").trim();
    const subject = String(body?.subject || "").trim();
    const replyMessage = String(body?.replyMessage || "").trim();

    if (!id) {
      return NextResponse.json(
        { error: "Message ID is required." },
        { status: 400 }
      );
    }

    if (!replyMessage) {
      return NextResponse.json(
        { error: "Please write a reply message before sending." },
        { status: 400 }
      );
    }

    const user = process.env.EMAIL_USER;
    const appPassword = process.env.EMAIL_APP_PASSWORD;

    if (!user || !appPassword) {
      return NextResponse.json(
        {
          error:
            "EMAIL_USER and EMAIL_APP_PASSWORD are not configured in environment variables.",
        },
        { status: 500 }
      );
    }

    const [original, portfolio] = await Promise.all([
      getContactMessageById(id),
      getPortfolioContent(),
    ]);

    if (!original) {
      return NextResponse.json(
        { error: "Original message not found." },
        { status: 404 }
      );
    }

    const senderProfile = portfolio.profile;
    const finalSubject =
      subject || `Re: Your message on ${senderProfile.name}'s Portfolio`;
    const originalDateFormatted = new Date(
      original.createdAt
    ).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass: appPassword,
      },
    });

    const htmlBody = buildReplyHtmlEmail({
      replyBody: replyMessage,
      recipientName: original.name,
      originalMessage: original.message,
      originalDate: originalDateFormatted,
      senderName: senderProfile.name,
      senderRole: senderProfile.role,
      senderEmail: senderProfile.email || user,
      senderGithub: senderProfile.github,
      senderLinkedin: senderProfile.linkedin,
    });

    const plainTextBody = [
      replyMessage,
      "",
      "--",
      senderProfile.name,
      senderProfile.role,
      senderProfile.github || "",
      "",
      `--- Original message from ${original.name} (${originalDateFormatted}) ---`,
      original.message,
    ]
      .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
      .join("\n");

    await transporter.sendMail({
      from: `"${senderProfile.name}" <${user}>`,
      to: original.email,
      replyTo: senderProfile.email || user,
      subject: finalSubject,
      text: plainTextBody,
      html: htmlBody,
    });

    const updated = await appendReplyToContactMessage(id, {
      subject: finalSubject,
      body: replyMessage,
    });

    return NextResponse.json({
      success: true,
      message: updated,
    });
  } catch (error) {
    console.error("Send email reply error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to send email reply. Please check email settings.",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = String(body?.id || "").trim();
    if (!id) {
      return NextResponse.json(
        { error: "Message ID is required." },
        { status: 400 }
      );
    }

    const patch: { read?: boolean; starred?: boolean } = {};
    if (typeof body.read === "boolean") patch.read = body.read;
    if (typeof body.starred === "boolean") patch.starred = body.starred;

    const updated = await updateContactMessage(id, patch);
    if (!updated) {
      return NextResponse.json(
        { error: "Message not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: updated });
  } catch (error) {
    console.error("Update message error:", error);
    return NextResponse.json(
      { error: "Failed to update message." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  let id = searchParams.get("id") || "";
  if (!id) {
    const body = await request.json().catch(() => ({}));
    id = String(body?.id || "");
  }

  id = id.trim();
  if (!id) {
    return NextResponse.json(
      { error: "Message ID is required." },
      { status: 400 }
    );
  }

  const deleted = await deleteContactMessage(id);
  return NextResponse.json({ success: deleted });
}
