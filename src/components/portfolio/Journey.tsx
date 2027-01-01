import { Fragment } from "react";
import {
  CalendarDays,
  GraduationCap,
  ArrowRight,
  Sparkles,
  BookOpen,
} from "lucide-react";
import {
  defaultJourney,
  type JourneyData,
  type JourneyStep,
} from "@/lib/data";

const stepIcons: Record<JourneyStep["icon"], typeof CalendarDays> = {
  calendar: CalendarDays,
  book: BookOpen,
  graduation: GraduationCap,
  sparkles: Sparkles,
};

export default function Journey({
  journey = defaultJourney,
}: {
  journey?: JourneyData;
}) {
  const pillars =
    journey.notePillars && journey.notePillars.length > 0
      ? journey.notePillars
      : ["LEARN", "BUILD", "GROW"];

  return (
    <section
      className="section-wrap section-block"
      id="journey"
    >
      <div className="section-kicker">
        <span>03 / EDUCATION & JOURNEY</span>
        <i />
      </div>

      <div className="section-heading-row">
        <div>
          <p className="section-overline">{journey.overline}</p>

          <h2>
            {journey.headingPrefix}{" "}
            <span>{journey.headingAccent}</span>
          </h2>
        </div>

        <p className="heading-aside">{journey.aside}</p>
      </div>

      <div className="journey-layout">
        <div className="timeline">
          {journey.steps.map((step, i) => {
            const Icon = stepIcons[step.icon] || CalendarDays;
            const isActive =
              typeof step.active === "boolean"
                ? step.active
                : i === 0;

            return (
              <article
                className="timeline-item"
                key={step.id || `${step.title}-${i}`}
              >
                <span
                  className={`timeline-dot ${
                    isActive ? "timeline-dot-active" : ""
                  }`}
                />

                <div className="timeline-meta">
                  <span>{step.category}</span>
                  <span>{step.date}</span>
                </div>

                <div className="timeline-title-row">
                  <h3>{step.title}</h3>
                  <Icon size={19} />
                </div>

                <p>{step.text}</p>
              </article>
            );
          })}
        </div>

        <aside className="journey-note">
          <div className="note-spark">
            <Sparkles size={21} />
          </div>

          <span className="note-label">{journey.noteLabel}</span>

          <h3>{journey.noteTitle}</h3>

          <p>{journey.noteText}</p>

          <div className="note-footer">
            {pillars.map((pillar, idx) => (
              <Fragment key={`${pillar}-${idx}`}>
                <span>{pillar}</span>
                {idx < pillars.length - 1 && (
                  <ArrowRight size={14} />
                )}
              </Fragment>
            ))}
          </div>

          <div className="note-decoration">↗</div>
        </aside>
      </div>
    </section>
  );
}
