"use client";

import { Fragment } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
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
  const reduce = useReducedMotion();

  const resume = () => {
    if (profile.resumePath) {
      window.open(
        profile.resumePath,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      window.alert(
        "Resume coming soon. Please email me for a copy."
      );
    }
  };

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}`;

  const focusList =
    hero.focusItems && hero.focusItems.length > 0
      ? hero.focusItems
      : defaultHero.focusItems;

  const photoSrc = profile.photo || "/images/profile.png";
  const skipPhotoOptimization =
    photoSrc.startsWith("/api/") || photoSrc.startsWith("data:");

  return (
    <>
      <section className="hero section-wrap" id="home">
        <motion.div
          className="hero-copy"
          initial={reduce ? false : { y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
        >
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

            <button
              type="button"
              className="button-secondary"
              onClick={resume}
            >
              <Download size={16} />
              {hero.resumeButtonText || "Resume"}
              <ArrowUpRight size={14} />
            </button>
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
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reduce ? false : { scale: 0.98 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.55 }}
        >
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
                src={photoSrc}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                unoptimized={skipPhotoOptimization}
                sizes="(max-width: 900px) 82vw, 340px"
                className="portrait-image"
              />
            </div>

            <div className="portrait-bottomline">
              <span>{hero.portraitCaptionLeft}</span>
              <span>{hero.portraitCaptionRight}</span>
            </div>
          </div>

          <motion.div
            className="floating-card code-card"
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="floating-icon">
              <Braces size={18} />
            </span>

            <div>
              <strong>{hero.floatingCard1Title}</strong>
              <small>{hero.floatingCard1Sub}</small>
            </div>
          </motion.div>

          <motion.div
            className="floating-card stack-card"
            animate={reduce ? undefined : { y: [0, 8, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="stack-pips">
              <i>R</i>
              <i>N</i>
              <i>Ts</i>
            </span>

            <div>
              <strong>{hero.floatingCard2Title}</strong>
              <small>{hero.floatingCard2Sub}</small>
            </div>
          </motion.div>

          <span className="visual-coordinate coord-top">
            {hero.coordTop}
          </span>

          <span className="visual-coordinate coord-bottom">
            {hero.coordBottom}
          </span>
        </motion.div>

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
