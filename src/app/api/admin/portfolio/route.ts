import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import {
  getContactMessages,
  getPortfolioContent,
  getStorageMode,
  listMediaFiles,
  PORTFOLIO_CACHE_TAG,
  resetPortfolioContentToDefaults,
  savePortfolioContent,
} from "@/lib/store";
import type { PortfolioContent } from "@/lib/data";

function revalidatePortfolio() {
  revalidateTag(PORTFOLIO_CACHE_TAG);
  revalidatePath("/", "layout");
  revalidatePath("/projects/[slug]", "page");
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const [content, messages, media] = await Promise.all([
    getPortfolioContent(),
    getContactMessages(),
    listMediaFiles(),
  ]);

  return NextResponse.json({
    content,
    messages,
    media,
    storageMode: getStorageMode(),
    stats: {
      totalProjects: content.projects.length,
      visibleProjects: content.projects.filter((p) => !p.hidden).length,
      totalSkills: content.skillsSection.groups.reduce(
        (acc, g) => acc + g.skills.length,
        0
      ),
      totalMessages: messages.length,
      unreadMessages: messages.filter((m) => !m.read).length,
      totalMedia: media.length,
    },
  });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const payload = (await request.json()) as Partial<PortfolioContent>;
    const updated = await savePortfolioContent(payload);
    revalidatePortfolio();

    return NextResponse.json({
      success: true,
      content: updated,
    });
  } catch (error) {
    console.error("Save portfolio content error:", error);
    return NextResponse.json(
      { error: "Failed to save portfolio changes." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (body?.action === "reset") {
      const resetContent = await resetPortfolioContentToDefaults();
      revalidatePortfolio();
      return NextResponse.json({
        success: true,
        content: resetContent,
      });
    }

    if (body?.action === "import" && body?.content) {
      const imported = await savePortfolioContent(
        body.content as Partial<PortfolioContent>
      );
      revalidatePortfolio();
      return NextResponse.json({
        success: true,
        content: imported,
      });
    }

    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch (error) {
    console.error("Portfolio action error:", error);
    return NextResponse.json(
      { error: "Failed to perform portfolio action." },
      { status: 500 }
    );
  }
}
