import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import {
  getCachedPortfolioContent,
  getProjectBySlug,
  getVisibleProjects,
} from "@/lib/store";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const visible = await getVisibleProjects();
  return visible.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  return {
    title: project
      ? `${project.name} | Soliman Portfolio`
      : "Project not found",
  };
}

export default async function ProjectDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, content] = await Promise.all([
    getProjectBySlug(slug),
    getCachedPortfolioContent(),
  ]);

  if (!project) notFound();

  const profile = content.profile;
  const imageSrc = project.image || "/images/screenshot-home.webp";
  const skipOptimization =
    imageSrc.startsWith("/api/") || imageSrc.startsWith("data:");

  return (
    <main className="details-shell">
      <header className="details-header">
        <Link href="/" className="brand">
          <span className="brand-mark">
            {profile.brandMark || "S."}
          </span>

          <span>
            {profile.brandFirst || "soliman"}
            <span className="brand-dot">.</span>
            <span className="brand-dev">
              {profile.brandSuffix || "dev"}
            </span>
          </span>
        </Link>

        <Link href="/#projects" className="back-link">
          <ArrowLeft size={16} />
          All projects
        </Link>
      </header>

      <article className="project-detail section-wrap">
        <div className="section-kicker">
          <span>PROJECT / {project.slug.toUpperCase()}</span>
          <i />
        </div>

        <p className="section-overline">{project.category}</p>

        <h1>
          {project.name}
          <span>.</span>
        </h1>

        <p className="detail-lead">{project.summary}</p>

        <div className="detail-cover">
          <Image
            src={imageSrc}
            alt={`${project.name} preview`}
            fill
            priority
            unoptimized={skipOptimization}
            sizes="(max-width: 900px) 94vw, 1100px"
          />
        </div>

        <div className="detail-actions">
          {project.liveUrl && (
            <a
              className="button-primary"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View live project
              <ExternalLink size={16} />
            </a>
          )}

          {project.marketplaceUrl && (
            <a
              className="button-primary"
              href={project.marketplaceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Marketplace
              <ExternalLink size={16} />
            </a>
          )}

          {project.repoUrl && (
            <a
              className="button-secondary"
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub repository
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>

        <div className="detail-grid">
          <section>
            <p className="section-overline">OVERVIEW</p>
            <h2>What it&apos;s about</h2>
            <p>{project.description}</p>
          </section>

          <section>
            <p className="section-overline">TECHNOLOGY</p>
            <h2>Built with</h2>
            <div className="skill-tags detail-tags">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </section>

          {project.implementedFeatures &&
            project.implementedFeatures.length > 0 && (
              <section style={{ gridColumn: "1 / -1" }}>
                <p className="section-overline">KEY FEATURES</p>
                <h2>Implemented features</h2>
                <ul>
                  {project.implementedFeatures.map((item) => (
                    <li key={item}>
                      <Sparkles size={17} />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

          <section>
            <p className="section-overline">THE PROCESS</p>
            <h2>Challenges</h2>
            <ul>
              {project.challenges.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <p className="section-overline">NEXT ITERATION</p>
            <h2>Future improvements</h2>
            <ul>
              {project.improvements.map((item) => (
                <li key={item}>
                  <ArrowUpRight size={17} />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <Link href="/#projects" className="text-link detail-back">
          <ArrowLeft size={16} />
          Back to all projects
        </Link>
      </article>

      <footer className="detail-footer">
        © {new Date().getFullYear()} {profile.name} · Built with
        curiosity.
      </footer>
    </main>
  );
}
