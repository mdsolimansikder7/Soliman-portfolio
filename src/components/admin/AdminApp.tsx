"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  Eye,
  EyeOff,
  FolderKanban,
  Globe,
  GraduationCap,
  Inbox,
  LayoutDashboard,
  Layers,
  Loader2,
  Lock,
  LogOut,
  Menu,
  RefreshCw,
  Settings,
  Sparkles,
  UserCircle2,
  X,
} from "lucide-react";
import type { ContactMessage, PortfolioContent } from "@/lib/data";
import type { MediaRecord } from "@/lib/store";
import ProjectsManager from "./ProjectsManager";
import {
  HeroAboutEditor,
  JourneyContactEditor,
  ProfileResumeEditor,
  SkillsEditor,
} from "./ContentEditors";
import MessagesInbox from "./MessagesInbox";
import SettingsPanel from "./SettingsPanel";

type AdminTab =
  | "overview"
  | "projects"
  | "profile"
  | "hero-about"
  | "skills"
  | "journey"
  | "messages"
  | "settings";

export default function AdminApp({
  initialAuthenticated,
  initialEmail,
  defaultEmail,
  initialStorageMode,
}: {
  initialAuthenticated: boolean;
  initialEmail: string | null;
  defaultEmail: string;
  initialStorageMode: "mongodb" | "local";
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [adminEmail, setAdminEmail] = useState(
    initialEmail || defaultEmail
  );
  const [storageMode, setStorageMode] = useState<"mongodb" | "local">(
    initialStorageMode
  );

  // Login form state
  const [loginEmail, setLoginEmail] = useState(defaultEmail);
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loadingData, setLoadingData] = useState(initialAuthenticated);
  const [savingContent, setSavingContent] = useState(false);
  const [content, setContent] = useState<PortfolioContent | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [media, setMedia] = useState<Array<MediaRecord & { url: string }>>(
    []
  );
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const notify = useCallback(
    (type: "success" | "error", text: string) => {
      setToast({ type, text });
    },
    []
  );

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const fetchDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetch("/api/admin/portfolio", {
        cache: "no-store",
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not load dashboard data.");
      }
      setContent(data.content);
      setMessages(data.messages || []);
      setMedia(data.media || []);
      if (data.storageMode) setStorageMode(data.storageMode);
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Failed to load admin data."
      );
    } finally {
      setLoadingData(false);
    }
  }, [notify]);

  useEffect(() => {
    if (authenticated) {
      fetchDashboardData();
    }
  }, [authenticated, fetchDashboardData]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail.trim(),
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Invalid login credentials.");
      }
      setAdminEmail(data.email);
      setLoginPassword("");
      setAuthenticated(true);
    } catch (err) {
      setLoginError(
        err instanceof Error ? err.message : "Login failed."
      );
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setContent(null);
  }

  async function handleSaveContent(patch: Partial<PortfolioContent>) {
    setSavingContent(true);
    try {
      const res = await fetch("/api/admin/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save changes.");
      }
      setContent(data.content);
      notify("success", "Changes saved & published to your portfolio!");
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Could not save changes."
      );
    } finally {
      setSavingContent(false);
    }
  }

  const refreshMediaList = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/upload");
      if (res.ok) {
        const data = await res.json();
        setMedia(data.files || []);
      }
    } catch {
      // ignore background refresh error
    }
  }, []);

  // ==================== LOGIN SCREEN ====================
  if (!authenticated) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b0d10] px-4 py-12 text-[#f4f4f1]">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#7d6aff]/15 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-[#c5f36a]/15 blur-[110px]" />

        <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#11151a] p-7 shadow-2xl">
          <div className="flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-[#3b4149] bg-[#171c21] text-[#c5f36a]">
                <Code2 size={18} />
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                soliman<span className="text-[#c5f36a]">.</span>
                <span className="ml-0.5 text-xs font-medium tracking-widest text-[#8e969e]">
                  ADMIN
                </span>
              </span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs text-[#9da5ad] hover:text-[#c5f36a]"
            >
              View site <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="mt-6">
            <p className="text-[10px] font-semibold tracking-[1.6px] text-[#c5f36a]">
              PORTFOLIO CONTROL CENTER
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">
              Sign in to Admin Panel
            </h1>
            <p className="mt-1 text-xs text-[#8e969e]">
              Manage your projects, resume, skills, education, and inbox
              messages from one place.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="mdsolimansikder62@gmail.com"
                className="w-full rounded-xl border border-[#343c42] bg-[#0d1013] px-3.5 py-3 text-xs text-[#f4f4f1] outline-none transition focus:border-[#c5f36a]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full rounded-xl border border-[#343c42] bg-[#0d1013] py-3 pl-3.5 pr-10 text-xs text-[#f4f4f1] outline-none transition focus:border-[#c5f36a]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7f8990] hover:text-white"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#c5f36a] py-3 text-xs font-bold text-[#10140b] transition hover:bg-[#d5ff86] disabled:opacity-60"
            >
              {loggingIn ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <Lock size={14} />
                  Access Dashboard
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const unreadMessagesCount = messages.filter((m) => !m.read).length;
  const visibleProjectsCount =
    content?.projects.filter((p) => !p.hidden).length || 0;
  const totalSkillsCount =
    content?.skillsSection.groups.reduce(
      (acc, g) => acc + g.skills.length,
      0
    ) || 0;

  const navLinks: Array<{
    id: AdminTab;
    label: string;
    Icon: typeof LayoutDashboard;
    badge?: number;
  }> = [
    { id: "overview", label: "Overview", Icon: LayoutDashboard },
    {
      id: "projects",
      label: "Projects",
      Icon: FolderKanban,
      badge: content?.projects.length,
    },
    { id: "profile", label: "Profile & Resume", Icon: UserCircle2 },
    { id: "hero-about", label: "Hero & About", Icon: Sparkles },
    { id: "skills", label: "Skills & Toolkit", Icon: Layers },
    {
      id: "journey",
      label: "Journey & Contact",
      Icon: GraduationCap,
    },
    {
      id: "messages",
      label: "Messages Inbox",
      Icon: Inbox,
      badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined,
    },
    { id: "settings", label: "Settings & Media", Icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#0b0d10] text-[#f4f4f1]">
      {/* Toast notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold shadow-2xl ${
            toast.type === "success"
              ? "border-[#c5f36a]/40 bg-[#151d11] text-[#c5f36a]"
              : "border-red-500/40 bg-[#211214] text-red-300"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-1 opacity-70 hover:opacity-100"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0d10]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-[#14181d] text-[#f4f4f1] lg:hidden"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <Link href="/admon" className="inline-flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-[#3b4149] bg-[#171c21] text-[#c5f36a]">
                <Code2 size={16} />
              </span>
              <span className="text-base font-extrabold tracking-tight">
                soliman<span className="text-[#c5f36a]">.</span>
                <span className="ml-1 rounded bg-[#c5f36a]/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#c5f36a]">
                  ADMIN
                </span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`hidden items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold sm:inline-flex ${
                storageMode === "mongodb"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : "border-amber-500/30 bg-amber-500/10 text-amber-300"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  storageMode === "mongodb"
                    ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                    : "bg-amber-400 shadow-[0_0_8px_#fbbf24]"
                }`}
              />
              <Database size={12} />
              {storageMode === "mongodb" ? "MongoDB" : "Local Storage"}
            </span>

            <button
              type="button"
              onClick={fetchDashboardData}
              title="Refresh data"
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-[#141920] text-[#aeb5bb] transition hover:border-[#c5f36a]/50 hover:bg-[#192028] hover:text-[#c5f36a]"
            >
              <RefreshCw
                size={14}
                className={loadingData ? "animate-spin" : ""}
              />
            </button>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-9 items-center gap-2 rounded-xl border border-[#c5f36a]/45 bg-gradient-to-b from-[#1d2715] to-[#131a0e] px-3.5 text-xs font-bold text-[#dcff96] shadow-[0_0_18px_rgba(197,243,106,0.14)] transition duration-200 hover:border-[#c5f36a] hover:from-[#c5f36a] hover:to-[#a9e74a] hover:text-[#0b0f07] hover:shadow-[0_0_22px_rgba(197,243,106,0.35)]"
            >
              <Globe
                size={13}
                className="text-[#c5f36a] transition group-hover:text-[#0b0f07]"
              />
              <span>Live Site</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-[#141920] px-3.5 text-xs font-semibold text-[#c3c9cd] transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px] gap-6 px-4 py-6 sm:px-6">
        {/* Sidebar Navigation */}
        <aside
          className={`${
            sidebarOpen
              ? "fixed inset-y-16 left-0 z-30 w-64 border-r border-white/10 bg-[#0e1115] p-4 lg:static lg:block"
              : "hidden lg:block"
          } w-60 shrink-0`}
        >
          <div className="sticky top-24 space-y-1.5">
            {navLinks.map(({ id, label, Icon, badge }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setActiveTab(id);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                    active
                      ? "bg-[#c5f36a] text-[#10140b]"
                      : "text-[#aeb5bb] hover:bg-[#151a20] hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon size={16} />
                    {label}
                  </span>

                  {typeof badge === "number" && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        active
                          ? "bg-[#10140b]/15 text-[#10140b]"
                          : id === "messages"
                            ? "bg-[#c5f36a] text-[#10140b]"
                            : "bg-white/10 text-[#d4d9dc]"
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="mt-6 rounded-xl border border-white/10 bg-[#11151a] p-3.5 text-[11px] text-[#8e969e]">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#c5f36a]">
                Signed in as
              </span>
              <span className="mt-1 block truncate text-xs font-medium text-[#f4f4f1]">
                {adminEmail}
              </span>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="min-w-0 flex-1">
          {loadingData || !content ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#11151a]">
              <Loader2 size={28} className="animate-spin text-[#c5f36a]" />
              <p className="mt-3 text-xs text-[#8e969e]">
                Loading portfolio control center...
              </p>
            </div>
          ) : (
            <>
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#343f31] bg-gradient-to-r from-[#141a12] to-[#101510] p-6">
                    <p className="text-[10px] font-semibold tracking-[1.6px] text-[#c5f36a]">
                      WELCOME BACK
                    </p>
                    <h1 className="mt-1 text-2xl font-bold text-[#f4f4f1]">
                      {content.profile.name} — Portfolio Studio
                    </h1>
                    <p className="mt-1 max-w-2xl text-xs text-[#a3abb2]">
                      Add new projects, update your resume, edit every section
                      of your website, and respond to incoming contact messages
                      — without touching code.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveTab("projects")}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#c5f36a] px-4 py-2.5 text-xs font-bold text-[#10140b] transition hover:bg-[#d5ff86]"
                      >
                        <FolderKanban size={15} />
                        Manage Projects
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("profile")}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[#f4f4f1] hover:border-[#c5f36a]"
                      >
                        <UserCircle2 size={15} />
                        Update Profile & Resume
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("messages")}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[#f4f4f1] hover:border-[#c5f36a]"
                      >
                        <Inbox size={15} />
                        Open Inbox ({unreadMessagesCount} unread)
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-2xl border border-white/10 bg-[#11151a] p-5">
                      <span className="text-[10px] font-semibold tracking-wider text-[#8e969e]">
                        TOTAL PROJECTS
                      </span>
                      <div className="mt-2 flex items-baseline justify-between">
                        <strong className="text-3xl font-extrabold text-[#f4f4f1]">
                          {content.projects.length}
                        </strong>
                        <span className="text-xs text-[#c5f36a]">
                          {visibleProjectsCount} live
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#11151a] p-5">
                      <span className="text-[10px] font-semibold tracking-wider text-[#8e969e]">
                        SKILLS & TOOLS
                      </span>
                      <div className="mt-2 flex items-baseline justify-between">
                        <strong className="text-3xl font-extrabold text-[#f4f4f1]">
                          {totalSkillsCount}
                        </strong>
                        <span className="text-xs text-[#9da5ad]">
                          {content.skillsSection.groups.length} groups
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#11151a] p-5">
                      <span className="text-[10px] font-semibold tracking-wider text-[#8e969e]">
                        INBOX ENQUIRIES
                      </span>
                      <div className="mt-2 flex items-baseline justify-between">
                        <strong className="text-3xl font-extrabold text-[#f4f4f1]">
                          {messages.length}
                        </strong>
                        <span className="text-xs text-[#c5f36a]">
                          {unreadMessagesCount} unread
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#11151a] p-5">
                      <span className="text-[10px] font-semibold tracking-wider text-[#8e969e]">
                        JOURNEY MILESTONES
                      </span>
                      <div className="mt-2 flex items-baseline justify-between">
                        <strong className="text-3xl font-extrabold text-[#f4f4f1]">
                          {content.journey.steps.length}
                        </strong>
                        <span className="text-xs text-[#9da5ad]">
                          {media.length} uploads
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-[#11151a] p-5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-[#f4f4f1]">
                          Featured Projects Order
                        </h3>
                        <button
                          type="button"
                          onClick={() => setActiveTab("projects")}
                          className="text-xs font-semibold text-[#c5f36a] hover:underline"
                        >
                          View all →
                        </button>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        {content.projects.slice(0, 5).map((proj, idx) => (
                          <div
                            key={proj.slug}
                            className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0d1013] px-3.5 py-2.5"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="font-mono text-xs text-[#c5f36a]">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-xs font-bold text-[#f4f4f1]">
                                  {proj.name}
                                </p>
                                <p className="truncate text-[11px] text-[#8e969e]">
                                  {proj.category} · {proj.featured}
                                </p>
                              </div>
                            </div>

                            <a
                              href={`/projects/${proj.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shrink-0 text-xs text-[#9da5ad] hover:text-[#c5f36a]"
                            >
                              <ArrowUpRight size={15} />
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#11151a] p-5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-[#f4f4f1]">
                          Recent Contact Messages
                        </h3>
                        <button
                          type="button"
                          onClick={() => setActiveTab("messages")}
                          className="text-xs font-semibold text-[#c5f36a] hover:underline"
                        >
                          Open inbox →
                        </button>
                      </div>

                      {messages.length === 0 ? (
                        <p className="py-10 text-center text-xs text-[#6e7780]">
                          No contact messages received yet.
                        </p>
                      ) : (
                        <div className="mt-4 space-y-2.5">
                          {messages.slice(0, 4).map((msg) => (
                            <div
                              key={msg.id}
                              onClick={() => setActiveTab("messages")}
                              className="cursor-pointer rounded-xl border border-white/10 bg-[#0d1013] px-3.5 py-2.5 transition hover:border-[#c5f36a]/50"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-[#f4f4f1]">
                                  {msg.name}
                                </span>
                                <span className="text-[10px] text-[#6e7780]">
                                  {new Date(
                                    msg.createdAt
                                  ).toLocaleDateString()}
                                </span>
                              </div>
                              <p className="mt-0.5 truncate text-xs text-[#9da5ad]">
                                {msg.message}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "projects" && (
                <ProjectsManager
                  projects={content.projects}
                  onProjectsChange={(nextProjects) =>
                    setContent({ ...content, projects: nextProjects })
                  }
                  notify={notify}
                  onMediaUploaded={refreshMediaList}
                />
              )}

              {activeTab === "profile" && (
                <ProfileResumeEditor
                  key={content.updatedAt || "profile"}
                  profile={content.profile}
                  onSave={handleSaveContent}
                  saving={savingContent}
                  onMediaUploaded={refreshMediaList}
                />
              )}

              {activeTab === "hero-about" && (
                <HeroAboutEditor
                  key={content.updatedAt || "hero-about"}
                  hero={content.hero}
                  about={content.about}
                  onSave={handleSaveContent}
                  saving={savingContent}
                />
              )}

              {activeTab === "skills" && (
                <SkillsEditor
                  key={content.updatedAt || "skills"}
                  skillsSection={content.skillsSection}
                  onSave={handleSaveContent}
                  saving={savingContent}
                />
              )}

              {activeTab === "journey" && (
                <JourneyContactEditor
                  key={content.updatedAt || "journey"}
                  journey={content.journey}
                  contact={content.contact}
                  onSave={handleSaveContent}
                  saving={savingContent}
                />
              )}

              {activeTab === "messages" && (
                <MessagesInbox
                  messages={messages}
                  onMessagesChange={setMessages}
                  notify={notify}
                />
              )}

              {activeTab === "settings" && (
                <SettingsPanel
                  adminEmail={adminEmail}
                  storageMode={storageMode}
                  content={content}
                  media={media}
                  onContentChange={setContent}
                  onMediaChange={setMedia}
                  onEmailChange={setAdminEmail}
                  notify={notify}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
