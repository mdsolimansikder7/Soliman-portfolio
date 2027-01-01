import { NextResponse } from "next/server";
import { getMediaFile } from "@/lib/store";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const etag = `"media-${id}"`;

  if (request.headers.get("if-none-match") === etag) {
    return new NextResponse(null, {
      status: 304,
      headers: {
        ETag: etag,
        "Cache-Control":
          "public, max-age=31536000, s-maxage=31536000, immutable",
      },
    });
  }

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
      ETag: etag,
      "Cache-Control":
        "public, max-age=31536000, s-maxage=31536000, immutable",
      "CDN-Cache-Control": "public, s-maxage=31536000, immutable",
      "Vercel-CDN-Cache-Control": "public, s-maxage=31536000, immutable",
    },
  });
}
