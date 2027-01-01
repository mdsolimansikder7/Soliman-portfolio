import type { Metadata } from "next";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Journey from "@/components/portfolio/Journey";
import Projects from "@/components/portfolio/Projects";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";
import { getCachedPortfolioContent } from "@/lib/store";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const content = await getCachedPortfolioContent();
  return {
    title: content.profile.name,
    description: `Portfolio of ${content.profile.name} — ${content.profile.role.toLowerCase()} building thoughtful digital experiences.`,
  };
}

export default async function HomePage() {
  const content = await getCachedPortfolioContent();
  const visibleProjects = content.projects.filter((p) => !p.hidden);

  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <Navbar profile={content.profile} />
      <Hero profile={content.profile} hero={content.hero} />
      <About about={content.about} profile={content.profile} />
      <Skills skillsSection={content.skillsSection} />
      <Journey journey={content.journey} />
      <Projects projects={visibleProjects} profile={content.profile} />
      <Contact profile={content.profile} contact={content.contact} />
      <Footer profile={content.profile} />
    </main>
  );
}
