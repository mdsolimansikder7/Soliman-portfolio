import { ArrowDown, Code2, Mail } from "lucide-react";
import {
  profile as defaultProfile,
  type ProfileData,
} from "@/lib/data";
import SocialIcon from "./SocialIcon";

export default function Footer({
  profile = defaultProfile,
}: {
  profile?: ProfileData;
}) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a className="brand" href="#home">
          <span className="brand-mark">
            <Code2 size={18} />
          </span>
          <span>
            {profile.brandFirst || "soliman"}
            <span className="brand-dot">.</span>
            <span className="brand-dev">
              {profile.brandSuffix || "dev"}
            </span>
          </span>
        </a>
        <p>
          {profile.footerTagline ||
            "Designed with curiosity. Built with care."}
        </p>
        <a href="#home" className="back-top">
          BACK TO TOP{" "}
          <ArrowDown size={13} className="back-top-icon" />
        </a>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>
          {profile.footerLocation || "MADE IN BANGLADESH"}{" "}
          <span className="footer-star">✳</span>
        </span>
        <div className="footer-socials">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <SocialIcon type="github" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <SocialIcon type="linkedin" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
