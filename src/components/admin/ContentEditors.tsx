"use client";

import { useState, type KeyboardEvent } from "react";
import {
  ArrowDown,
  ArrowUp,
  Loader2,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import type {
  AboutData,
  AboutPrinciple,
  ContactSectionData,
  HeroData,
  JourneyData,
  JourneyStep,
  PortfolioContent,
  ProfileData,
  SkillGroup,
  SkillsSectionData,
} from "@/lib/data";
import FileUploadField from "./FileUploadField";

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-[#c3c9cd]">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] placeholder-[#5e6870] outline-none transition focus:border-[#c5f36a]"
      />
    </div>
  );
}

function SectionSaveBar({
  title,
  subtitle,
  saving,
  onSave,
}: {
  title: string;
  subtitle: string;
  saving: boolean;
  onSave: () => void;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#11151a] p-5 sm:flex-row sm:items-center">
      <div>
        <h2 className="text-xl font-bold text-[#f4f4f1]">{title}</h2>
        <p className="mt-0.5 text-xs text-[#8e969e]">{subtitle}</p>
      </div>
      <button
        type="button"
        disabled={saving}
        onClick={onSave}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#c5f36a] px-5 py-2.5 text-xs font-bold text-[#10140b] transition hover:bg-[#d5ff86] disabled:opacity-60"
      >
        {saving ? (
          <Loader2 size={15} className="animate-spin" />
        ) : (
          <Save size={15} />
        )}
        Save Changes
      </button>
    </div>
  );
}

// ==================== 1. PROFILE & RESUME EDITOR ====================

export function ProfileResumeEditor({
  profile,
  onSave,
  saving,
  onMediaUploaded,
}: {
  profile: ProfileData;
  onSave: (patch: Partial<PortfolioContent>) => Promise<void>;
  saving: boolean;
  onMediaUploaded?: () => void;
}) {
  const [draft, setDraft] = useState<ProfileData>(profile);

  return (
    <div className="space-y-6">
      <SectionSaveBar
        title="Profile, Branding & Resume"
        subtitle="Update your name, role, portrait photo, CV/Resume PDF, and social contact links across the entire site."
        saving={saving}
        onSave={() => onSave({ profile: draft })}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
            <h3 className="text-sm font-bold text-[#f4f4f1]">
              Personal Identity & Brand
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Full Name"
                value={draft.name}
                onChange={(v) => setDraft({ ...draft, name: v })}
                placeholder="Md. Soliman Sikder"
              />
              <Field
                label="Primary Role"
                value={draft.role}
                onChange={(v) => setDraft({ ...draft, role: v })}
                placeholder="Full Stack Developer"
              />
              <Field
                label="Location"
                value={draft.location}
                onChange={(v) => setDraft({ ...draft, location: v })}
                placeholder="Dhaka, Bangladesh"
              />
              <div className="grid grid-cols-3 gap-2">
                <Field
                  label="Navbar Brand"
                  value={draft.brandFirst}
                  onChange={(v) => setDraft({ ...draft, brandFirst: v })}
                  placeholder="soliman"
                />
                <Field
                  label="Dot Suffix"
                  value={draft.brandSuffix}
                  onChange={(v) => setDraft({ ...draft, brandSuffix: v })}
                  placeholder="dev"
                />
                <Field
                  label="Mark"
                  value={draft.brandMark}
                  onChange={(v) => setDraft({ ...draft, brandMark: v })}
                  placeholder="S."
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
            <h3 className="text-sm font-bold text-[#f4f4f1]">
              Contact & Social Links
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Public Email Address"
                type="email"
                value={draft.email}
                onChange={(v) => setDraft({ ...draft, email: v })}
                placeholder="mdsolimansikder62@gmail.com"
              />
              <Field
                label="Phone / WhatsApp Number"
                value={draft.phone}
                onChange={(v) => setDraft({ ...draft, phone: v })}
                placeholder="+8801791445773"
              />
              <Field
                label="GitHub Profile URL"
                type="url"
                value={draft.github}
                onChange={(v) => setDraft({ ...draft, github: v })}
                placeholder="https://github.com/mdsolimansikder7"
              />
              <Field
                label="LinkedIn Profile URL"
                type="url"
                value={draft.linkedin}
                onChange={(v) => setDraft({ ...draft, linkedin: v })}
                placeholder="https://www.linkedin.com/in/mdsolimansikder7"
              />
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
            <h3 className="text-sm font-bold text-[#f4f4f1]">
              Footer Text
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Footer Tagline"
                value={draft.footerTagline}
                onChange={(v) => setDraft({ ...draft, footerTagline: v })}
                placeholder="Designed with curiosity. Built with care."
              />
              <Field
                label="Footer Origin Text"
                value={draft.footerLocation}
                onChange={(v) => setDraft({ ...draft, footerLocation: v })}
                placeholder="MADE IN BANGLADESH"
              />
            </div>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
            <h3 className="text-sm font-bold text-[#f4f4f1]">
              Hero Portrait Photo
            </h3>
            <FileUploadField
              label="Portrait Image"
              value={draft.photo}
              onChange={(url) => setDraft({ ...draft, photo: url })}
              helperText="Upload a portrait photo directly or paste an image URL."
              onUploaded={onMediaUploaded}
            />
          </div>

          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
            <h3 className="text-sm font-bold text-[#f4f4f1]">
              Resume / CV (PDF)
            </h3>
            <FileUploadField
              label="Resume PDF File or Link"
              value={draft.resumePath}
              onChange={(url) => setDraft({ ...draft, resumePath: url })}
              accept="application/pdf"
              kind="pdf"
              placeholder="/resume/Md_Soliman_Sikder_Resume.pdf"
              helperText="Upload a PDF directly or paste a Google Drive / hosted PDF URL."
              onUploaded={onMediaUploaded}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== 2. HERO & ABOUT EDITOR ====================

export function HeroAboutEditor({
  hero,
  about,
  onSave,
  saving,
}: {
  hero: HeroData;
  about: AboutData;
  onSave: (patch: Partial<PortfolioContent>) => Promise<void>;
  saving: boolean;
}) {
  const [heroDraft, setHeroDraft] = useState<HeroData>(hero);
  const [aboutDraft, setAboutDraft] = useState<AboutData>(about);
  const [focusInput, setFocusInput] = useState("");

  function addFocusItem() {
    const cleaned = focusInput.trim();
    if (!cleaned) return;
    setHeroDraft({
      ...heroDraft,
      focusItems: [...heroDraft.focusItems, cleaned],
    });
    setFocusInput("");
  }

  function updatePrinciple(
    idx: number,
    patch: Partial<AboutPrinciple>
  ) {
    const next = [...aboutDraft.principles];
    next[idx] = { ...next[idx], ...patch };
    setAboutDraft({ ...aboutDraft, principles: next });
  }

  return (
    <div className="space-y-6">
      <SectionSaveBar
        title="Hero & About Me Sections"
        subtitle="Customize your homepage headline, status pill, portrait captions, current focus ticker, and About story."
        saving={saving}
        onSave={() => onSave({ hero: heroDraft, about: aboutDraft })}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-5 rounded-2xl border border-white/10 bg-[#11151a] p-5">
          <p className="text-[10px] font-semibold tracking-[1.6px] text-[#c5f36a]">
            00 / HERO SECTION
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Badge Role Text"
              value={heroDraft.badgeRole}
              onChange={(v) => setHeroDraft({ ...heroDraft, badgeRole: v })}
            />
            <Field
              label="Badge Availability Status"
              value={heroDraft.badgeStatus}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, badgeStatus: v })
              }
            />
            <Field
              label="Headline Top Line"
              value={heroDraft.headlineTop}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, headlineTop: v })
              }
            />
            <Field
              label="Headline Accent Word"
              value={heroDraft.headlineAccent}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, headlineAccent: v })
              }
            />
            <Field
              label="Intro Prefix (Before Name)"
              value={heroDraft.introPrefix}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, introPrefix: v })
              }
            />
            <Field
              label="Portrait Top Indicator"
              value={heroDraft.availabilityText}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, availabilityText: v })
              }
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#c3c9cd]">
              Hero Bio Description (After your name)
            </label>
            <textarea
              rows={3}
              value={heroDraft.description}
              onChange={(e) =>
                setHeroDraft({ ...heroDraft, description: e.target.value })
              }
              className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Primary CTA Button"
              value={heroDraft.primaryCtaText}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, primaryCtaText: v })
              }
            />
            <Field
              label="Resume Button Label"
              value={heroDraft.resumeButtonText}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, resumeButtonText: v })
              }
            />
            <Field
              label="Portrait Bottom Left"
              value={heroDraft.portraitCaptionLeft}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, portraitCaptionLeft: v })
              }
            />
            <Field
              label="Portrait Bottom Right"
              value={heroDraft.portraitCaptionRight}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, portraitCaptionRight: v })
              }
            />
            <Field
              label="Floating Card 1 Title"
              value={heroDraft.floatingCard1Title}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, floatingCard1Title: v })
              }
            />
            <Field
              label="Floating Card 1 Subtitle"
              value={heroDraft.floatingCard1Sub}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, floatingCard1Sub: v })
              }
            />
            <Field
              label="Floating Card 2 Title"
              value={heroDraft.floatingCard2Title}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, floatingCard2Title: v })
              }
            />
            <Field
              label="Floating Card 2 Subtitle"
              value={heroDraft.floatingCard2Sub}
              onChange={(v) =>
                setHeroDraft({ ...heroDraft, floatingCard2Sub: v })
              }
            />
          </div>

          <div className="space-y-2 border-t border-white/10 pt-4">
            <label className="block text-xs font-medium text-[#c3c9cd]">
              Current Focus Strip Items
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={focusInput}
                onChange={(e) => setFocusInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addFocusItem();
                  }
                }}
                placeholder="Add focus phrase..."
                className="flex-1 rounded-lg border border-[#30373d] bg-[#0d1013] px-3 py-2 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
              />
              <button
                type="button"
                onClick={addFocusItem}
                className="rounded-lg border border-[#3c4632] bg-[#192015] px-3 py-2 text-xs font-semibold text-[#c5f36a]"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {heroDraft.focusItems.map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#30373d] bg-[#191e23] px-2.5 py-1 text-xs text-[#d4d9dc]"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() =>
                      setHeroDraft({
                        ...heroDraft,
                        focusItems: heroDraft.focusItems.filter(
                          (_, i) => i !== idx
                        ),
                      })
                    }
                    className="text-[#8e969e] hover:text-red-400"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5 rounded-2xl border border-white/10 bg-[#11151a] p-5">
          <p className="text-[10px] font-semibold tracking-[1.6px] text-[#c5f36a]">
            01 / ABOUT ME SECTION
          </p>

          <Field
            label="Section Overline"
            value={aboutDraft.overline}
            onChange={(v) =>
              setAboutDraft({ ...aboutDraft, overline: v })
            }
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Heading Line 1"
              value={aboutDraft.headingLine1}
              onChange={(v) =>
                setAboutDraft({ ...aboutDraft, headingLine1: v })
              }
            />
            <Field
              label="Heading Accent Line"
              value={aboutDraft.headingAccent}
              onChange={(v) =>
                setAboutDraft({ ...aboutDraft, headingAccent: v })
              }
            />
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-[#c3c9cd]">
                Bio Paragraphs
              </label>
              <button
                type="button"
                onClick={() =>
                  setAboutDraft({
                    ...aboutDraft,
                    paragraphs: [...aboutDraft.paragraphs, ""],
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#c5f36a] hover:underline"
              >
                <Plus size={13} /> Add Paragraph
              </button>
            </div>

            {aboutDraft.paragraphs.map((p, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <textarea
                  rows={3}
                  value={p}
                  onChange={(e) => {
                    const copy = [...aboutDraft.paragraphs];
                    copy[idx] = e.target.value;
                    setAboutDraft({ ...aboutDraft, paragraphs: copy });
                  }}
                  className="flex-1 rounded-lg border border-[#30373d] bg-[#0d1013] px-3 py-2 text-xs leading-relaxed text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
                />
                {aboutDraft.paragraphs.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setAboutDraft({
                        ...aboutDraft,
                        paragraphs: aboutDraft.paragraphs.filter(
                          (_, i) => i !== idx
                        ),
                      })
                    }
                    className="mt-1 rounded-lg p-1.5 text-[#8e969e] hover:bg-red-500/15 hover:text-red-400"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <Field
            label="GitHub Link Label"
            value={aboutDraft.githubLinkText}
            onChange={(v) =>
              setAboutDraft({ ...aboutDraft, githubLinkText: v })
            }
          />

          <div className="space-y-3 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#f4f4f1]">
                Principle / Value Cards
              </label>
              <button
                type="button"
                onClick={() =>
                  setAboutDraft({
                    ...aboutDraft,
                    principles: [
                      ...aboutDraft.principles,
                      {
                        icon: "sparkles",
                        title: "New principle",
                        text: "Describe what guides your engineering work.",
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#c5f36a]"
              >
                <Plus size={13} /> Add Card
              </button>
            </div>

            {aboutDraft.principles.map((card, idx) => (
              <div
                key={idx}
                className="space-y-2.5 rounded-xl border border-white/10 bg-[#0d1013] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <select
                    value={card.icon}
                    onChange={(e) =>
                      updatePrinciple(idx, {
                        icon: e.target.value as AboutPrinciple["icon"],
                      })
                    }
                    className="rounded-md border border-[#30373d] bg-[#14191e] px-2.5 py-1 text-xs text-[#c5f36a] outline-none"
                  >
                    <option value="mouse">Pointer Icon</option>
                    <option value="layers">Layers Icon</option>
                    <option value="code">Code Icon</option>
                    <option value="sparkles">Sparkles Icon</option>
                    <option value="globe">Globe Icon</option>
                  </select>

                  {aboutDraft.principles.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setAboutDraft({
                          ...aboutDraft,
                          principles: aboutDraft.principles.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="text-xs text-[#8e969e] hover:text-red-400"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  value={card.title}
                  onChange={(e) =>
                    updatePrinciple(idx, { title: e.target.value })
                  }
                  placeholder="Card Title"
                  className="w-full rounded-lg border border-[#2a3137] bg-[#13181d] px-3 py-2 text-xs font-semibold text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
                />
                <textarea
                  rows={2}
                  value={card.text}
                  onChange={(e) =>
                    updatePrinciple(idx, { text: e.target.value })
                  }
                  placeholder="Card Description"
                  className="w-full rounded-lg border border-[#2a3137] bg-[#13181d] px-3 py-2 text-xs text-[#c3c9cd] outline-none focus:border-[#c5f36a]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== 3. SKILLS / TOOLKIT EDITOR ====================

export function SkillsEditor({
  skillsSection,
  onSave,
  saving,
}: {
  skillsSection: SkillsSectionData;
  onSave: (patch: Partial<PortfolioContent>) => Promise<void>;
  saving: boolean;
}) {
  const [draft, setDraft] = useState<SkillsSectionData>(skillsSection);
  const [tagInputs, setTagInputs] = useState<Record<number, string>>({});

  function updateGroup(idx: number, patch: Partial<SkillGroup>) {
    const groups = [...draft.groups];
    groups[idx] = { ...groups[idx], ...patch };
    setDraft({ ...draft, groups });
  }

  function addSkillTag(groupIdx: number) {
    const raw = tagInputs[groupIdx] || "";
    const tags = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (tags.length === 0) return;

    const current = draft.groups[groupIdx].skills;
    const set = new Set(current.map((s) => s.toLowerCase()));
    const next = [...current];
    for (const t of tags) {
      if (!set.has(t.toLowerCase())) {
        next.push(t);
        set.add(t.toLowerCase());
      }
    }
    updateGroup(groupIdx, { skills: next });
    setTagInputs({ ...tagInputs, [groupIdx]: "" });
  }

  function moveGroup(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= draft.groups.length) return;
    const groups = [...draft.groups];
    const [item] = groups.splice(idx, 1);
    groups.splice(target, 0, item);
    setDraft({ ...draft, groups });
  }

  return (
    <div className="space-y-6">
      <SectionSaveBar
        title="Skills & Toolkit"
        subtitle="Manage skill categories and add or remove technology tags shown in your Toolkit section."
        saving={saving}
        onSave={() => onSave({ skillsSection: draft })}
      />

      <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
        <h3 className="text-sm font-bold text-[#f4f4f1]">
          Section Header
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field
            label="Overline"
            value={draft.overline}
            onChange={(v) => setDraft({ ...draft, overline: v })}
          />
          <Field
            label="Heading Prefix"
            value={draft.headingPrefix}
            onChange={(v) => setDraft({ ...draft, headingPrefix: v })}
          />
          <Field
            label="Heading Accent"
            value={draft.headingAccent}
            onChange={(v) => setDraft({ ...draft, headingAccent: v })}
          />
        </div>
        <Field
          label="Right Aside Description"
          value={draft.aside}
          onChange={(v) => setDraft({ ...draft, aside: v })}
        />
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-[#f4f4f1]">
          Skill Categories ({draft.groups.length})
        </h3>
        <button
          type="button"
          onClick={() =>
            setDraft({
              ...draft,
              groups: [
                ...draft.groups,
                {
                  id: `group-${Date.now()}`,
                  title: "New Skill Category",
                  description: "Describe how you use these tools.",
                  icon: "code",
                  skills: [],
                },
              ],
            })
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#3c4632] bg-[#192015] px-3.5 py-2 text-xs font-semibold text-[#c5f36a] hover:border-[#c5f36a]"
        >
          <Plus size={14} /> Add Skill Group
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {draft.groups.map((group, idx) => (
          <div
            key={group.id || idx}
            className="flex flex-col space-y-3.5 rounded-2xl border border-white/10 bg-[#11151a] p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#c5f36a]">
                0{idx + 1}
              </span>
              <div className="flex items-center gap-1">
                <select
                  value={group.icon || "code"}
                  onChange={(e) =>
                    updateGroup(idx, {
                      icon: e.target.value as SkillGroup["icon"],
                    })
                  }
                  className="rounded-md border border-[#30373d] bg-[#0d1013] px-2 py-1 text-[11px] text-[#c3c9cd] outline-none"
                >
                  <option value="code">Code Icon</option>
                  <option value="layers">Layers Icon</option>
                  <option value="globe">Globe Icon</option>
                </select>
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveGroup(idx, -1)}
                  className="rounded p-1 text-[#8e969e] hover:text-white disabled:opacity-30"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  type="button"
                  disabled={idx === draft.groups.length - 1}
                  onClick={() => moveGroup(idx, 1)}
                  className="rounded p-1 text-[#8e969e] hover:text-white disabled:opacity-30"
                >
                  <ArrowDown size={14} />
                </button>
                {draft.groups.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        groups: draft.groups.filter((_, i) => i !== idx),
                      })
                    }
                    className="rounded p-1 text-[#8e969e] hover:text-red-400"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>

            <Field
              label="Category Title"
              value={group.title}
              onChange={(v) => updateGroup(idx, { title: v })}
            />

            <Field
              label="Short Description"
              value={group.description}
              onChange={(v) => updateGroup(idx, { description: v })}
            />

            <div className="flex gap-2">
              <input
                type="text"
                value={tagInputs[idx] || ""}
                onChange={(e) =>
                  setTagInputs({ ...tagInputs, [idx]: e.target.value })
                }
                onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === "Enter" || e.key === ",") {
                    e.preventDefault();
                    addSkillTag(idx);
                  }
                }}
                placeholder="Add skill (e.g. Docker)..."
                className="flex-1 rounded-lg border border-[#30373d] bg-[#0d1013] px-3 py-2 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
              />
              <button
                type="button"
                onClick={() => addSkillTag(idx)}
                className="rounded-lg border border-[#3c4632] bg-[#192015] px-3 py-2 text-xs font-semibold text-[#c5f36a]"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {group.skills.map((skill, sIdx) => (
                <span
                  key={`${skill}-${sIdx}`}
                  className="inline-flex items-center gap-1 rounded-md border border-[#30373d] bg-[#191e23] px-2.5 py-1 text-xs text-[#d4d9dc]"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() =>
                      updateGroup(idx, {
                        skills: group.skills.filter((_, i) => i !== sIdx),
                      })
                    }
                    className="text-[#8e969e] hover:text-red-400"
                  >
                    <X size={11} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==================== 4. JOURNEY & CONTACT SECTION EDITOR ====================

export function JourneyContactEditor({
  journey,
  contact,
  onSave,
  saving,
}: {
  journey: JourneyData;
  contact: ContactSectionData;
  onSave: (patch: Partial<PortfolioContent>) => Promise<void>;
  saving: boolean;
}) {
  const [journeyDraft, setJourneyDraft] = useState<JourneyData>(journey);
  const [contactDraft, setContactDraft] =
    useState<ContactSectionData>(contact);

  function updateStep(idx: number, patch: Partial<JourneyStep>) {
    const steps = [...journeyDraft.steps];
    steps[idx] = { ...steps[idx], ...patch };
    setJourneyDraft({ ...journeyDraft, steps });
  }

  function moveStep(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= journeyDraft.steps.length) return;
    const steps = [...journeyDraft.steps];
    const [item] = steps.splice(idx, 1);
    steps.splice(target, 0, item);
    setJourneyDraft({ ...journeyDraft, steps });
  }

  return (
    <div className="space-y-6">
      <SectionSaveBar
        title="Education / Journey & Contact Copy"
        subtitle="Manage your academic & career timeline milestones, current focus card, and contact section headings."
        saving={saving}
        onSave={() =>
          onSave({ journey: journeyDraft, contact: contactDraft })
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#f4f4f1]">
                Education & Journey Timeline ({journeyDraft.steps.length})
              </h3>
              <button
                type="button"
                onClick={() =>
                  setJourneyDraft({
                    ...journeyDraft,
                    steps: [
                      {
                        id: `step-${Date.now()}`,
                        category: "EXPERIENCE / EDUCATION",
                        date: "2026 – PRESENT",
                        title: "New Milestone Title",
                        text: "Describe your achievement, role, or degree.",
                        icon: "calendar",
                        active: true,
                      },
                      ...journeyDraft.steps,
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#3c4632] bg-[#192015] px-3 py-1.5 text-xs font-semibold text-[#c5f36a]"
              >
                <Plus size={14} /> Add Milestone
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <Field
                label="Overline"
                value={journeyDraft.overline}
                onChange={(v) =>
                  setJourneyDraft({ ...journeyDraft, overline: v })
                }
              />
              <Field
                label="Heading Prefix"
                value={journeyDraft.headingPrefix}
                onChange={(v) =>
                  setJourneyDraft({ ...journeyDraft, headingPrefix: v })
                }
              />
              <Field
                label="Heading Accent"
                value={journeyDraft.headingAccent}
                onChange={(v) =>
                  setJourneyDraft({ ...journeyDraft, headingAccent: v })
                }
              />
            </div>

            <Field
              label="Section Aside Summary"
              value={journeyDraft.aside}
              onChange={(v) =>
                setJourneyDraft({ ...journeyDraft, aside: v })
              }
            />

            <div className="space-y-3 pt-2">
              {journeyDraft.steps.map((step, idx) => (
                <div
                  key={step.id || idx}
                  className="space-y-3 rounded-xl border border-white/10 bg-[#0d1013] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-2 text-xs text-[#c5f36a]">
                      <input
                        type="checkbox"
                        checked={Boolean(step.active)}
                        onChange={(e) =>
                          updateStep(idx, { active: e.target.checked })
                        }
                        className="accent-[#c5f36a]"
                      />
                      Active Glowing Dot
                    </label>

                    <div className="flex items-center gap-1.5">
                      <select
                        value={step.icon}
                        onChange={(e) =>
                          updateStep(idx, {
                            icon: e.target.value as JourneyStep["icon"],
                          })
                        }
                        className="rounded-md border border-[#30373d] bg-[#14191e] px-2 py-1 text-[11px] text-[#c3c9cd] outline-none"
                      >
                        <option value="calendar">Calendar</option>
                        <option value="book">Book</option>
                        <option value="graduation">Graduation Cap</option>
                        <option value="sparkles">Sparkles</option>
                      </select>
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveStep(idx, -1)}
                        className="rounded p-1 text-[#8e969e] hover:text-white disabled:opacity-30"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        disabled={idx === journeyDraft.steps.length - 1}
                        onClick={() => moveStep(idx, 1)}
                        className="rounded p-1 text-[#8e969e] hover:text-white disabled:opacity-30"
                      >
                        <ArrowDown size={14} />
                      </button>
                      {journeyDraft.steps.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setJourneyDraft({
                              ...journeyDraft,
                              steps: journeyDraft.steps.filter(
                                (_, i) => i !== idx
                              ),
                            })
                          }
                          className="rounded p-1 text-[#8e969e] hover:text-red-400"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field
                      label="Category Label"
                      value={step.category}
                      onChange={(v) => updateStep(idx, { category: v })}
                    />
                    <Field
                      label="Date / Semester"
                      value={step.date}
                      onChange={(v) => updateStep(idx, { date: v })}
                    />
                  </div>

                  <Field
                    label="Degree / Role Title"
                    value={step.title}
                    onChange={(v) => updateStep(idx, { title: v })}
                  />

                  <div>
                    <label className="mb-1 block text-xs text-[#c3c9cd]">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={step.text}
                      onChange={(e) =>
                        updateStep(idx, { text: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#30373d] bg-[#13181d] px-3 py-2 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
            <h3 className="text-sm font-bold text-[#f4f4f1]">
              Journey Side Note Card
            </h3>
            <Field
              label="Note Label"
              value={journeyDraft.noteLabel}
              onChange={(v) =>
                setJourneyDraft({ ...journeyDraft, noteLabel: v })
              }
            />
            <Field
              label="Note Heading"
              value={journeyDraft.noteTitle}
              onChange={(v) =>
                setJourneyDraft({ ...journeyDraft, noteTitle: v })
              }
            />
            <div>
              <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                Note Description
              </label>
              <textarea
                rows={3}
                value={journeyDraft.noteText}
                onChange={(e) =>
                  setJourneyDraft({
                    ...journeyDraft,
                    noteText: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3 py-2 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
              />
            </div>
            <Field
              label="Bottom Pillars (comma-separated)"
              value={journeyDraft.notePillars.join(", ")}
              onChange={(v) =>
                setJourneyDraft({
                  ...journeyDraft,
                  notePillars: v
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              placeholder="LEARN, BUILD, GROW"
            />
          </div>

          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
            <h3 className="text-sm font-bold text-[#f4f4f1]">
              Contact Banner & Section Copy
            </h3>
            <Field
              label="Banner Overline"
              value={contactDraft.bandOverline}
              onChange={(v) =>
                setContactDraft({ ...contactDraft, bandOverline: v })
              }
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <Field
                label="Banner Heading Line 1"
                value={contactDraft.bandHeadingLine1}
                onChange={(v) =>
                  setContactDraft({
                    ...contactDraft,
                    bandHeadingLine1: v,
                  })
                }
              />
              <Field
                label="Banner Accent Word"
                value={contactDraft.bandHeadingAccent}
                onChange={(v) =>
                  setContactDraft({
                    ...contactDraft,
                    bandHeadingAccent: v,
                  })
                }
              />
            </div>
            <Field
              label="Banner Button Label"
              value={contactDraft.bandButtonText}
              onChange={(v) =>
                setContactDraft({ ...contactDraft, bandButtonText: v })
              }
            />
            <Field
              label="Contact Section Overline"
              value={contactDraft.overline}
              onChange={(v) =>
                setContactDraft({ ...contactDraft, overline: v })
              }
            />
            <div className="grid gap-3 sm:grid-cols-3">
              <Field
                label="Heading Line 1"
                value={contactDraft.headingLine1}
                onChange={(v) =>
                  setContactDraft({ ...contactDraft, headingLine1: v })
                }
              />
              <Field
                label="Line 2 Prefix"
                value={contactDraft.headingPrefix2}
                onChange={(v) =>
                  setContactDraft({
                    ...contactDraft,
                    headingPrefix2: v,
                  })
                }
              />
              <Field
                label="Line 2 Accent"
                value={contactDraft.headingAccent}
                onChange={(v) =>
                  setContactDraft({
                    ...contactDraft,
                    headingAccent: v,
                  })
                }
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                Contact Intro Paragraph
              </label>
              <textarea
                rows={2}
                value={contactDraft.description}
                onChange={(e) =>
                  setContactDraft({
                    ...contactDraft,
                    description: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3 py-2 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
