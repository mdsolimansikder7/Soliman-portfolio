import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  deleteContactMessage,
  getContactMessages,
  updateContactMessage,
} from "@/lib/store";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const messages = await getContactMessages();
  return NextResponse.json({ messages });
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
