import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import {
  getPortfolioContent,
  PORTFOLIO_CACHE_TAG,
  savePortfolioContent,
} from "@/lib/store";
import type { Project } from "@/lib/data";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function sanitizeProject(raw: Partial<Project>, fallbackSlug?: string): Project {
  const name = String(raw.name || "").trim();
  const slug = slugify(String(raw.slug || fallbackSlug || name));

  return {
    slug,
    name,
    category: String(raw.category || "Web Application").trim(),
    featured: String(raw.featured || "Featured Project").trim(),
    summary: String(raw.summary || "").trim(),
    description: String(raw.description || "").trim(),
    stack: Array.isArray(raw.stack)
      ? raw.stack.map((s) => String(s).trim()).filter(Boolean)
      : [],
    image: String(raw.image || "/images/screenshot-home.webp").trim(),
    liveUrl: String(raw.liveUrl || "").trim() || undefined,
    marketplaceUrl: String(raw.marketplaceUrl || "").trim() || undefined,
    repoUrl: String(raw.repoUrl || "").trim(),
    implementedFeatures: Array.isArray(raw.implementedFeatures)
      ? raw.implementedFeatures.map((s) => String(s).trim()).filter(Boolean)
      : [],
    challenges: Array.isArray(raw.challenges)
      ? raw.challenges.map((s) => String(s).trim()).filter(Boolean)
      : [],
    improvements: Array.isArray(raw.improvements)
      ? raw.improvements.map((s) => String(s).trim()).filter(Boolean)
      : [],
    hidden: Boolean(raw.hidden),
  };
}

function revalidateProjects(slug?: string) {
  revalidateTag(PORTFOLIO_CACHE_TAG);
  revalidatePath("/", "layout");
  revalidatePath("/projects/[slug]", "page");
  if (slug) {
    revalidatePath(`/projects/${slug}`);
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const project = sanitizeProject(body?.project || body);

    if (!project.name || !project.slug) {
      return NextResponse.json(
        { error: "Project name and slug are required." },
        { status: 400 }
      );
    }

    if (!project.summary || !project.description) {
      return NextResponse.json(
        { error: "Project summary and full description are required." },
        { status: 400 }
      );
    }

    const content = await getPortfolioContent();
    if (content.projects.some((p) => p.slug === project.slug)) {
      return NextResponse.json(
        { error: `A project with slug "${project.slug}" already exists.` },
        { status: 409 }
      );
    }

    const position = body?.position === "end" ? "end" : "start";
    const nextProjects =
      position === "start"
        ? [project, ...content.projects]
        : [...content.projects, project];

    const updated = await savePortfolioContent({ projects: nextProjects });
    revalidateProjects(project.slug);

    return NextResponse.json({
      success: true,
      project,
      projects: updated.projects,
    });
  } catch (error) {
    console.error("Create project error:", error);
    return NextResponse.json(
      { error: "Could not add project." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const content = await getPortfolioContent();

    if (body?.action === "reorder" && Array.isArray(body?.slugs)) {
      const slugOrder = body.slugs as string[];
      const map = new Map(content.projects.map((p) => [p.slug, p]));
      const reordered: Project[] = [];

      for (const s of slugOrder) {
        const item = map.get(s);
        if (item) {
          reordered.push(item);
          map.delete(s);
        }
      }
      for (const leftover of map.values()) {
        reordered.push(leftover);
      }

      const updated = await savePortfolioContent({ projects: reordered });
      revalidateProjects();
      return NextResponse.json({
        success: true,
        projects: updated.projects,
      });
    }

    const originalSlug = String(
      body?.originalSlug || body?.project?.slug || ""
    ).trim();
    const index = content.projects.findIndex((p) => p.slug === originalSlug);

    if (index === -1) {
      return NextResponse.json(
        { error: "Project not found." },
        { status: 404 }
      );
    }

    const nextProject = sanitizeProject(body?.project || body, originalSlug);
    if (!nextProject.name || !nextProject.slug) {
      return NextResponse.json(
        { error: "Project name and slug are required." },
        { status: 400 }
      );
    }

    const duplicate = content.projects.some(
      (p, idx) => idx !== index && p.slug === nextProject.slug
    );
    if (duplicate) {
      return NextResponse.json(
        { error: `Another project already uses slug "${nextProject.slug}".` },
        { status: 409 }
      );
    }

    const nextProjects = [...content.projects];
    nextProjects[index] = nextProject;

    const updated = await savePortfolioContent({ projects: nextProjects });
    revalidateProjects(originalSlug);
    if (nextProject.slug !== originalSlug) {
      revalidateProjects(nextProject.slug);
    }

    return NextResponse.json({
      success: true,
      project: nextProject,
      projects: updated.projects,
    });
  } catch (error) {
    console.error("Update project error:", error);
    return NextResponse.json(
      { error: "Could not update project." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    let slug = searchParams.get("slug") || "";

    if (!slug) {
      const body = await request.json().catch(() => ({}));
      slug = String(body?.slug || "");
    }

    slug = slug.trim();
    if (!slug) {
      return NextResponse.json(
        { error: "Project slug is required." },
        { status: 400 }
      );
    }

    const content = await getPortfolioContent();
    const nextProjects = content.projects.filter((p) => p.slug !== slug);

    if (nextProjects.length === content.projects.length) {
      return NextResponse.json(
        { error: "Project not found." },
        { status: 404 }
      );
    }

    const updated = await savePortfolioContent({ projects: nextProjects });
    revalidateProjects(slug);

    return NextResponse.json({
      success: true,
      projects: updated.projects,
    });
  } catch (error) {
    console.error("Delete project error:", error);
    return NextResponse.json(
      { error: "Could not delete project." },
      { status: 500 }
    );
  }
}
