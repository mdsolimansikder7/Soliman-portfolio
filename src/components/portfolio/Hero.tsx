import { Fragment } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import {
  defaultHero,
  profile as defaultProfile,
  type HeroData,
  type ProfileData,
} from "@/lib/data";
import SocialIcon from "./SocialIcon";

export default function Hero({
  profile = defaultProfile,
  hero = defaultHero,
}: {
  profile?: ProfileData;
  hero?: HeroData;
}) {
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}`;

  const focusList =
    hero.focusItems && hero.focusItems.length > 0
      ? hero.focusItems
      : defaultHero.focusItems;

  return (
    <>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow status-pill">
            <span className="status-dot" />
            {hero.badgeRole}
            {hero.badgeStatus && (
              <>
                <span className="pill-divider" />
                {hero.badgeStatus}
              </>
            )}
          </div>

          <h1>
            {hero.headlineTop}
            <span className="headline-line">
              {hero.headlineAccent}
              <span className="headline-period">.</span>
            </span>
          </h1>

          <p className="hero-description">
            {hero.introPrefix || "Hey, I'm"}{" "}
            <strong>{profile.name}</strong> — {hero.description}
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              {hero.primaryCtaText || "Explore my work"}{" "}
              <ArrowDownRight size={18} />
            </a>

            {profile.resumePath ? (
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="button-secondary"
              >
                <Download size={16} />
                {hero.resumeButtonText || "Resume"}
                <ArrowUpRight size={14} />
              </a>
            ) : (
              <a href="#contact" className="button-secondary">
                <Download size={16} />
                {hero.resumeButtonText || "Resume"}
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          <div className="hero-socials">
            <span>FIND ME ON</span>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="Visit my GitHub"
            >
              <SocialIcon type="github" />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="Connect on LinkedIn"
            >
              <SocialIcon type="linkedin" />
            </a>

            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email me via Gmail"
              title="Send me an email"
            >
              <Mail size={18} />
            </a>

            <i />

            <span className="hero-location">
              <MapPin size={13} />
              {profile.location}
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-halo" />

          <div className="portrait-orbit orbit-a">
            <span />
          </div>

          <div className="portrait-orbit orbit-b">
            <span />
          </div>

          <div className="portrait-frame">
            <div className="portrait-topline">
              <span>PROFILE_01</span>
              <span className="live-indicator">
                {hero.availabilityText}
              </span>
            </div>

            <div className="portrait-image-wrap">
              <Image
                src={profile.photo || "/images/profile.png"}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                fetchPriority="high"
                decoding="sync"
                sizes="(max-width: 900px) 82vw, 340px"
                className="portrait-image"
              />
            </div>

            <div className="portrait-bottomline">
              <span>{hero.portraitCaptionLeft}</span>
              <span>{hero.portraitCaptionRight}</span>
            </div>
          </div>

          <div className="floating-card code-card">
            <span className="floating-icon">
              <Braces size={18} />
            </span>

            <div>
              <strong>{hero.floatingCard1Title}</strong>
              <small>{hero.floatingCard1Sub}</small>
            </div>
          </div>

          <div className="floating-card stack-card">
            <span className="stack-pips">
              <i>R</i>
              <i>N</i>
              <i>Ts</i>
            </span>

            <div>
              <strong>{hero.floatingCard2Title}</strong>
              <small>{hero.floatingCard2Sub}</small>
            </div>
          </div>

          <span className="visual-coordinate coord-top">
            {hero.coordTop}
          </span>

          <span className="visual-coordinate coord-bottom">
            {hero.coordBottom}
          </span>
        </div>

        <a href="#about" className="scroll-cue">
          <span className="scroll-line" />
          SCROLL TO EXPLORE
          <ArrowDown size={13} />
        </a>
      </section>

      <section className="signal-strip">
        <div className="signal-inner">
          <span className="signal-label">✳ CURRENT FOCUS</span>
          {focusList.map((item, idx) => (
            <Fragment key={`${item}-${idx}`}>
              <span>{item}</span>
              {idx < focusList.length - 1 && <b>✳</b>}
            </Fragment>
          ))}
        </div>
      </section>
    </>
  );
}
