import { NextResponse } from "next/server";
import { getMediaFile } from "@/lib/store";

export const revalidate = 31536000;

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const media = await getMediaFile(id);

  if (!media) {
    return NextResponse.json({ error: "Media not found." }, { status: 404 });
  }

  const safeName = media.filename.replace(/["\r\n]/g, "_");
  const body = new Uint8Array(media.buffer);

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": media.mimeType,
      "Content-Length": String(body.byteLength),
      "Content-Disposition": `inline; filename="${safeName}"`,
      "Cache-Control":
        "public, max-age=31536000, s-maxage=31536000, stale-while-revalidate=86400, immutable",
      "CDN-Cache-Control": "public, s-maxage=31536000, immutable",
      "Vercel-CDN-Cache-Control": "public, s-maxage=31536000, immutable",
    },
  });
}
