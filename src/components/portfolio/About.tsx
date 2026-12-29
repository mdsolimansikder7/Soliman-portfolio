"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Globe2,
  Layers3,
  MousePointer2,
  Sparkles,
} from "lucide-react";
import {
  defaultAbout,
  profile as defaultProfile,
  type AboutData,
  type AboutPrinciple,
  type ProfileData,
} from "@/lib/data";

const iconMap: Record<AboutPrinciple["icon"], typeof Code2> = {
  mouse: MousePointer2,
  layers: Layers3,
  code: Code2,
  sparkles: Sparkles,
  globe: Globe2,
};

export default function About({
  about = defaultAbout,
  profile = defaultProfile,
}: {
  about?: AboutData;
  profile?: ProfileData;
}) {
  return (
    <section className="section-wrap section-block" id="about">
      <div className="section-kicker">
        <span>01 / ABOUT ME</span>
        <i />
      </div>

      <div className="about-grid">
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-overline">{about.overline}</p>
          <h2>
            {about.headingLine1}
            <br />
            <span>{about.headingAccent}</span>
          </h2>
        </motion.div>

        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {about.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}

          <a
            className="text-link"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            {about.githubLinkText} <span>↗</span>
          </a>
        </motion.div>
      </div>

      <div className="principle-grid">
        {about.principles.map((v, i) => {
          const Icon = iconMap[v.icon] || Code2;
          return (
            <motion.article
              className="principle-card"
              key={`${v.title}-${i}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="principle-icon">
                <Icon size={20} />
              </div>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
              <span className="card-index">
                {String(i + 1).padStart(2, "0")}
              </span>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
