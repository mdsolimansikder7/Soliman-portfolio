"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  Github,
  Loader2,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import type { Project } from "@/lib/data";
import FileUploadField from "./FileUploadField";

type ProjectsManagerProps = {
  projects: Project[];
  onProjectsChange: (next: Project[]) => void;
  notify: (type: "success" | "error", text: string) => void;
  onMediaUploaded?: () => void;
};

const EMPTY_PROJECT: Project = {
  slug: "",
  name: "",
  category: "Full-Stack Web App",
  featured: "Full-Stack Web App",
  summary: "",
  description: "",
  stack: [],
  image: "",
  liveUrl: "",
  marketplaceUrl: "",
  repoUrl: "",
  implementedFeatures: [],
  challenges: [],
  improvements: [],
  hidden: false,
};

function slugifyText(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function ListEditor({
  label,
  subtitle,
  items,
  onChange,
  placeholder,
}: {
  label: string;
  subtitle: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder: string;
}) {
  const [draft, setDraft] = useState("");

  function addDraft() {
    const lines = draft
      .split("\n")
      .map((l) => l.replace(/^[-•*]\s*/, "").trim())
      .filter(Boolean);
    if (lines.length === 0) return;
    onChange([...items, ...lines]);
    setDraft("");
  }

  function updateItem(idx: number, val: string) {
    const copy = [...items];
    copy[idx] = val;
    onChange(copy);
  }

  function removeItem(idx: number) {
    onChange(items.filter((_, i) => i !== idx));
  }

  return (
    <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#0e1216] p-4">
      <div>
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-[#f4f4f1]">
            {label}
          </label>
          <span className="text-[11px] text-[#7f8990]">
            {items.length} item{items.length === 1 ? "" : "s"}
          </span>
        </div>
        <p className="text-[11px] text-[#8e969e]">{subtitle}</p>
      </div>

      {items.length > 0 && (
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="mt-2.5 text-[10px] font-mono text-[#c5f36a]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <input
                type="text"
                value={item}
                onChange={(e) => updateItem(idx, e.target.value)}
                className="flex-1 rounded-lg border border-[#2a3137] bg-[#13181d] px-3 py-2 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
              />
              <button
                type="button"
                onClick={() => removeItem(idx)}
                className="mt-1 rounded-lg p-1.5 text-[#8e969e] transition hover:bg-red-500/15 hover:text-red-400"
                title="Remove point"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-2 sm:flex-row">
        <textarea
          rows={2}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-[#30373d] bg-[#0b0d10] px-3 py-2 text-xs text-[#f4f4f1] placeholder-[#5e6870] outline-none focus:border-[#c5f36a]"
        />
        <button
          type="button"
          onClick={addDraft}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 self-end rounded-lg border border-[#3c4632] bg-[#192015] px-3.5 py-2 text-xs font-semibold text-[#c5f36a] transition hover:border-[#c5f36a]"
        >
          <Plus size={14} />
          Add Point(s)
        </button>
      </div>
    </div>
  );
}

export default function ProjectsManager({
  projects,
  onProjectsChange,
  notify,
  onMediaUploaded,
}: ProjectsManagerProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "visible" | "hidden">("all");
  const [editorMode, setEditorMode] = useState<"closed" | "create" | "edit">(
    "closed"
  );
  const [originalSlug, setOriginalSlug] = useState<string>("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [insertPosition, setInsertPosition] = useState<"start" | "end">(
    "start"
  );
  const [form, setForm] = useState<Project>(EMPTY_PROJECT);
  const [stackInput, setStackInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [busySlug, setBusySlug] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (filter === "visible" && p.hidden) return false;
      if (filter === "hidden" && !p.hidden) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [projects, query, filter]);

  function openCreate() {
    setForm({ ...EMPTY_PROJECT });
    setOriginalSlug("");
    setSlugTouched(false);
    setStackInput("");
    setInsertPosition("start");
    setEditorMode("create");
  }

  function openEdit(project: Project) {
    setForm({
      ...EMPTY_PROJECT,
      ...structuredClone(project),
      implementedFeatures: project.implementedFeatures || [],
      challenges: project.challenges || [],
      improvements: project.improvements || [],
    });
    setOriginalSlug(project.slug);
    setSlugTouched(true);
    setStackInput("");
    setEditorMode("edit");
  }

  function addStackTags(raw: string) {
    const parts = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    const existing = new Set(form.stack.map((s) => s.toLowerCase()));
    const merged = [...form.stack];
    for (const tag of parts) {
      if (!existing.has(tag.toLowerCase())) {
        merged.push(tag);
        existing.add(tag.toLowerCase());
      }
    }
    setForm({ ...form, stack: merged });
    setStackInput("");
  }

  function handleStackKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addStackTags(stackInput);
    }
  }

  async function saveProject() {
    const finalStack = stackInput.trim()
      ? [
          ...form.stack,
          ...stackInput
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        ]
      : form.stack;

    const payloadProject: Project = {
      ...form,
      slug: slugifyText(form.slug || form.name),
      stack: finalStack,
    };

    if (!payloadProject.name.trim() || !payloadProject.slug) {
      notify("error", "Project name and slug are required.");
      return;
    }
    if (!payloadProject.summary.trim() || !payloadProject.description.trim()) {
      notify("error", "Please enter both short summary and full description.");
      return;
    }

    setSaving(true);
    try {
      const isCreate = editorMode === "create";
      const res = await fetch("/api/admin/projects", {
        method: isCreate ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isCreate
            ? { project: payloadProject, position: insertPosition }
            : { originalSlug, project: payloadProject }
        ),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save project.");
      }

      onProjectsChange(data.projects);
      setEditorMode("closed");
      notify(
        "success",
        isCreate
          ? `"${payloadProject.name}" added to your portfolio!`
          : `"${payloadProject.name}" updated successfully!`
      );
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Could not save project."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteProject(project: Project) {
    const confirmed = window.confirm(
      `Delete "${project.name}" permanently from your portfolio?`
    );
    if (!confirmed) return;

    setBusySlug(project.slug);
    try {
      const res = await fetch(
        `/api/admin/projects?slug=${encodeURIComponent(project.slug)}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not delete project.");
      }
      onProjectsChange(data.projects);
      notify("success", `"${project.name}" removed.`);
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Delete failed."
      );
    } finally {
      setBusySlug(null);
    }
  }

  async function toggleVisibility(project: Project) {
    setBusySlug(project.slug);
    try {
      const updatedProject = { ...project, hidden: !project.hidden };
      const res = await fetch("/api/admin/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          originalSlug: project.slug,
          project: updatedProject,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not update visibility.");
      }
      onProjectsChange(data.projects);
      notify(
        "success",
        updatedProject.hidden
          ? `"${project.name}" hidden from public portfolio.`
          : `"${project.name}" is now live on your portfolio.`
      );
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Could not toggle visibility."
      );
    } finally {
      setBusySlug(null);
    }
  }

  async function moveProject(slug: string, direction: -1 | 1) {
    const currentIndex = projects.findIndex((p) => p.slug === slug);
    const targetIndex = currentIndex + direction;
    if (
      currentIndex < 0 ||
      targetIndex < 0 ||
      targetIndex >= projects.length
    ) {
      return;
    }

    const reordered = [...projects];
    const [moved] = reordered.splice(currentIndex, 1);
    reordered.splice(targetIndex, 0, moved);

    onProjectsChange(reordered);
    setBusySlug(slug);

    try {
      const res = await fetch("/api/admin/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reorder",
          slugs: reordered.map((p) => p.slug),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Reorder failed.");
      }
      onProjectsChange(data.projects);
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Could not reorder projects."
      );
    } finally {
      setBusySlug(null);
    }
  }

  if (editorMode !== "closed") {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#11151a] p-5">
          <div>
            <p className="text-[10px] font-semibold tracking-[1.6px] text-[#c5f36a]">
              {editorMode === "create"
                ? "NEW PORTFOLIO PROJECT"
                : `EDITING / ${originalSlug.toUpperCase()}`}
            </p>
            <h2 className="mt-1 text-xl font-bold text-[#f4f4f1]">
              {editorMode === "create"
                ? "Add a New Project"
                : `Edit "${form.name || originalSlug}"`}
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setEditorMode("closed")}
              className="rounded-lg border border-[#343c42] bg-[#161b21] px-4 py-2 text-xs font-semibold text-[#d4d9dc] transition hover:border-white/30"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={saveProject}
              className="inline-flex items-center gap-2 rounded-lg bg-[#c5f36a] px-5 py-2 text-xs font-bold text-[#10140b] transition hover:bg-[#d5ff86] disabled:opacity-60"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              {editorMode === "create" ? "Publish Project" : "Save Changes"}
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
              <h3 className="text-sm font-bold text-[#f4f4f1]">
                Core Information
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                    Project Name <span className="text-[#c5f36a]">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      const nextName = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        name: nextName,
                        slug: slugTouched
                          ? prev.slug
                          : slugifyText(nextName),
                      }));
                    }}
                    placeholder="e.g. Zayro"
                    className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                    URL Slug <span className="text-[#c5f36a]">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setForm({ ...form, slug: slugifyText(e.target.value) });
                    }}
                    placeholder="zayro-cloth"
                    className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 font-mono text-xs text-[#c5f36a] outline-none focus:border-[#c5f36a]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                    Category
                  </label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    placeholder="E-commerce / Developer Tool"
                    className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                    Featured Badge Label
                  </label>
                  <input
                    type="text"
                    value={form.featured}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.value })
                    }
                    placeholder="Full-Stack Web App"
                    className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                  Short Summary (Card Preview){" "}
                  <span className="text-[#c5f36a]">*</span>
                </label>
                <textarea
                  rows={2}
                  value={form.summary}
                  onChange={(e) =>
                    setForm({ ...form, summary: e.target.value })
                  }
                  placeholder="One or two crisp sentences shown on the portfolio project card..."
                  className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                  Full Project Overview (Details Page){" "}
                  <span className="text-[#c5f36a]">*</span>
                </label>
                <textarea
                  rows={6}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Detailed overview explaining what the project does, architecture, and user experience..."
                  className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs leading-relaxed text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
                />
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
              <h3 className="text-sm font-bold text-[#f4f4f1]">
                Case Study Sections (Details Page)
              </h3>

              <ListEditor
                label="Implemented / Key Features (Optional)"
                subtitle="Shown as a Key Features highlight section on the project details page."
                items={form.implementedFeatures || []}
                onChange={(next) =>
                  setForm({ ...form, implementedFeatures: next })
                }
                placeholder="Paste one or multiple feature lines (press Add Point(s))..."
              />

              <ListEditor
                label="Challenges (The Process)"
                subtitle="Technical & UX challenges solved while building this project."
                items={form.challenges}
                onChange={(next) => setForm({ ...form, challenges: next })}
                placeholder="Add one or multiple lines describing challenges..."
              />

              <ListEditor
                label="Future Improvements (Next Iteration)"
                subtitle="Planned enhancements and next steps for this project."
                items={form.improvements}
                onChange={(next) => setForm({ ...form, improvements: next })}
                placeholder="Add one or multiple lines for future improvements..."
              />
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
              <h3 className="text-sm font-bold text-[#f4f4f1]">
                Cover Image & Visibility
              </h3>

              <FileUploadField
                label="Project Cover Image"
                value={form.image}
                onChange={(url) => setForm({ ...form, image: url })}
                helperText="Upload PNG, JPG, WebP, or paste any image URL (16:9 ratio recommended)."
                onUploaded={onMediaUploaded}
              />

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-[#0d1013] px-3.5 py-3">
                  <div>
                    <span className="block text-xs font-semibold text-[#f4f4f1]">
                      Visible on Site
                    </span>
                    <span className="text-[11px] text-[#7f8990]">
                      {form.hidden ? "Hidden (Draft)" : "Live on portfolio"}
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={!form.hidden}
                    onChange={(e) =>
                      setForm({ ...form, hidden: !e.target.checked })
                    }
                    className="h-4 w-4 accent-[#c5f36a]"
                  />
                </label>

                {editorMode === "create" && (
                  <div className="rounded-xl border border-white/10 bg-[#0d1013] px-3.5 py-2.5">
                    <label className="block text-[11px] text-[#8e969e]">
                      Placement Order
                    </label>
                    <select
                      value={insertPosition}
                      onChange={(e) =>
                        setInsertPosition(
                          e.target.value === "end" ? "end" : "start"
                        )
                      }
                      className="mt-1 w-full bg-transparent text-xs font-semibold text-[#c5f36a] outline-none"
                    >
                      <option value="start" className="bg-[#11151a]">
                        First (Top of Projects)
                      </option>
                      <option value="end" className="bg-[#11151a]">
                        Last (Bottom of Projects)
                      </option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
              <h3 className="text-sm font-bold text-[#f4f4f1]">
                Project Links
              </h3>

              <div>
                <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                  Live Demo URL (Optional)
                </label>
                <input
                  type="url"
                  value={form.liveUrl || ""}
                  onChange={(e) =>
                    setForm({ ...form, liveUrl: e.target.value })
                  }
                  placeholder="https://your-project.vercel.app"
                  className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                  Marketplace / Store URL (Optional)
                </label>
                <input
                  type="url"
                  value={form.marketplaceUrl || ""}
                  onChange={(e) =>
                    setForm({ ...form, marketplaceUrl: e.target.value })
                  }
                  placeholder="https://marketplace.visualstudio.com/..."
                  className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                  GitHub Repository URL
                </label>
                <input
                  type="url"
                  value={form.repoUrl}
                  onChange={(e) =>
                    setForm({ ...form, repoUrl: e.target.value })
                  }
                  placeholder="https://github.com/mdsolimansikder7/repo"
                  className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
                />
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#f4f4f1]">
                  Tech Stack Tags
                </h3>
                <span className="text-[11px] text-[#7f8990]">
                  First 4 appear on card
                </span>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={stackInput}
                  onChange={(e) => setStackInput(e.target.value)}
                  onKeyDown={handleStackKeyDown}
                  placeholder="Type e.g. Next.js, MongoDB and press Enter..."
                  className="flex-1 rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
                />
                <button
                  type="button"
                  onClick={() => addStackTags(stackInput)}
                  className="rounded-lg border border-[#3c4632] bg-[#192015] px-3.5 py-2 text-xs font-semibold text-[#c5f36a] hover:border-[#c5f36a]"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {form.stack.length === 0 && (
                  <p className="text-xs text-[#6e7780]">
                    No stack tags added yet.
                  </p>
                )}
                {form.stack.map((tag, idx) => (
                  <span
                    key={`${tag}-${idx}`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#30373d] bg-[#191e23] px-2.5 py-1 text-xs text-[#d4d9dc]"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          stack: form.stack.filter((_, i) => i !== idx),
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
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#11151a] p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-[10px] font-semibold tracking-[1.6px] text-[#c5f36a]">
            PORTFOLIO PROJECTS ({projects.length})
          </p>
          <h2 className="mt-1 text-xl font-bold text-[#f4f4f1]">
            Manage Your Projects
          </h2>
          <p className="mt-0.5 text-xs text-[#8e969e]">
            Add new projects, edit case studies, upload cover images, hide
            drafts, or reorder how they appear on your homepage.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#c5f36a] px-4 py-2.5 text-xs font-bold text-[#10140b] transition hover:-translate-y-0.5 hover:bg-[#d5ff86]"
        >
          <Plus size={16} />
          Add New Project
        </button>
      </div>

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6e7780]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects by name, slug, category, or tech stack..."
            className="w-full rounded-xl border border-white/10 bg-[#11151a] py-2.5 pl-10 pr-4 text-xs text-[#f4f4f1] placeholder-[#6e7780] outline-none focus:border-[#c5f36a]"
          />
        </div>

        <div className="inline-flex rounded-xl border border-white/10 bg-[#11151a] p-1">
          {(["all", "visible", "hidden"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition ${
                filter === tab
                  ? "bg-[#c5f36a] text-[#10140b] font-bold"
                  : "text-[#9da5ad] hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#11151a] py-16 text-center">
          <FolderKanban size={36} className="text-[#c5f36a]/70" />
          <h3 className="mt-3 text-base font-bold text-[#f4f4f1]">
            No matching projects
          </h3>
          <p className="mt-1 max-w-sm text-xs text-[#8e969e]">
            Try clearing your search filter or add a brand new project to your
            portfolio.
          </p>
          <button
            type="button"
            onClick={openCreate}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#c5f36a] px-4 py-2 text-xs font-bold text-[#10140b]"
          >
            <Plus size={15} />
            Add Project
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => {
            const globalIndex = projects.findIndex(
              (p) => p.slug === project.slug
            );
            const isBusy = busySlug === project.slug;

            return (
              <article
                key={project.slug}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#11151a] transition ${
                  project.hidden
                    ? "border-amber-500/30 opacity-80"
                    : "border-white/10 hover:border-[#59634d]"
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#191e22]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image || "/images/screenshot-home.webp"}
                    alt={project.name}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-103"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60" />

                  <span className="absolute left-3 top-3 rounded-md border border-white/20 bg-[#0b0d10]/85 px-2 py-1 font-mono text-[10px] text-[#f4f4f1]">
                    #{String(globalIndex + 1).padStart(2, "0")}
                  </span>

                  <div className="absolute right-3 top-3 flex items-center gap-1.5">
                    {project.hidden && (
                      <span className="rounded-md bg-amber-500/90 px-2 py-0.5 text-[10px] font-bold text-black">
                        HIDDEN
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={globalIndex === 0 || isBusy}
                      onClick={() => moveProject(project.slug, -1)}
                      title="Move earlier"
                      className="grid h-7 w-7 place-items-center rounded-md border border-white/20 bg-[#0b0d10]/85 text-white transition hover:border-[#c5f36a] hover:text-[#c5f36a] disabled:opacity-35"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      type="button"
                      disabled={
                        globalIndex === projects.length - 1 || isBusy
                      }
                      onClick={() => moveProject(project.slug, 1)}
                      title="Move later"
                      className="grid h-7 w-7 place-items-center rounded-md border border-white/20 bg-[#0b0d10]/85 text-white transition hover:border-[#c5f36a] hover:text-[#c5f36a] disabled:opacity-35"
                    >
                      <ArrowDown size={13} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-wider text-[#7f8990]">
                    <span className="truncate">{project.category}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[#c5f36a]">
                      <Sparkles size={11} />
                      {project.featured}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-bold text-[#f4f4f1]">
                    {project.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#9ca5ac]">
                    {project.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#30373d] bg-[#191e23] px-2 py-0.5 text-[10px] text-[#c2c8cc]"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="rounded border border-[#30373d] bg-[#191e23] px-2 py-0.5 text-[10px] text-[#8e969e]">
                        +{project.stack.length - 5}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/10 pt-3.5 mt-4">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#c5f36a]/15 px-3 py-1.5 text-xs font-semibold text-[#c5f36a] transition hover:bg-[#c5f36a] hover:text-[#10140b]"
                      >
                        <Pencil size={13} />
                        Edit
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => toggleVisibility(project)}
                        title={
                          project.hidden
                            ? "Show on portfolio"
                            : "Hide from portfolio"
                        }
                        className="grid h-8 w-8 place-items-center rounded-lg border border-[#30373d] bg-[#161b20] text-[#c3c9cd] transition hover:border-[#c5f36a] hover:text-[#c5f36a]"
                      >
                        {project.hidden ? (
                          <Eye size={14} />
                        ) : (
                          <EyeOff size={14} />
                        )}
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => deleteProject(project)}
                        title="Delete project"
                        className="grid h-8 w-8 place-items-center rounded-lg border border-[#30373d] bg-[#161b20] text-[#c3c9cd] transition hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="GitHub Repository"
                          className="grid h-8 w-8 place-items-center rounded-lg border border-[#30373d] text-[#9da5ad] hover:text-white"
                        >
                          <Github size={14} />
                        </a>
                      )}
                      {!project.hidden && (
                        <a
                          href={`/projects/${project.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Open portfolio details page"
                          className="grid h-8 w-8 place-items-center rounded-lg border border-[#30373d] text-[#9da5ad] hover:border-[#c5f36a] hover:text-[#c5f36a]"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
