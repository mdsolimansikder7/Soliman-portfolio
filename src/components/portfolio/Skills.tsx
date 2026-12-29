"use client";

import { motion } from "framer-motion";
import { Code2, Globe2, Layers3 } from "lucide-react";
import {
  defaultSkillsSection,
  type SkillGroup,
  type SkillsSectionData,
} from "@/lib/data";

const fallbackIcons = [Code2, Layers3, Globe2];
const iconByKey: Record<NonNullable<SkillGroup["icon"]>, typeof Code2> = {
  code: Code2,
  layers: Layers3,
  globe: Globe2,
};

export default function Skills({
  skillsSection = defaultSkillsSection,
}: {
  skillsSection?: SkillsSectionData;
}) {
  return (
    <section className="section-wrap section-block" id="skills">
      <div className="section-kicker">
        <span>02 / TOOLKIT</span>
        <i />
      </div>

      <div className="section-heading-row">
        <div>
          <p className="section-overline">
            {skillsSection.overline}
          </p>
          <h2>
            {skillsSection.headingPrefix}{" "}
            <span>{skillsSection.headingAccent}</span>
          </h2>
        </div>

        <p className="heading-aside">{skillsSection.aside}</p>
      </div>

      <div className="skills-grid">
        {skillsSection.groups.map((group, i) => {
          const Icon =
            (group.icon && iconByKey[group.icon]) ||
            fallbackIcons[i % fallbackIcons.length];

          return (
            <motion.article
              className="skill-panel"
              key={group.id || `${group.title}-${i}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="skill-panel-head">
                <span className="skill-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="skill-panel-icon">
                  <Icon size={19} />
                </span>
              </div>

              <h3>{group.title}</h3>
              <p>{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
