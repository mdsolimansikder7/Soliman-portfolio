"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  CheckCheck,
  Copy,
  CornerUpLeft,
  ExternalLink,
  Inbox,
  Loader2,
  Mail,
  MailOpen,
  Search,
  Send,
  Star,
  Trash2,
} from "lucide-react";
import type { ContactMessage } from "@/lib/data";

export default function MessagesInbox({
  messages,
  onMessagesChange,
  notify,
}: {
  messages: ContactMessage[];
  onMessagesChange: (next: ContactMessage[]) => void;
  notify: (type: "success" | "error", text: string) => void;
}) {
  const [filter, setFilter] = useState<"all" | "unread" | "starred">("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(
    messages[0]?.id || null
  );

  // Direct email reply composer state
  const [replySubject, setReplySubject] = useState("");
  const [replyBody, setReplyBody] = useState("");
  const [sendingReply, setSendingReply] = useState(false);

  const filtered = useMemo(() => {
    return messages.filter((m) => {
      if (filter === "unread" && m.read) return false;
      if (filter === "starred" && !m.starred) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
      );
    });
  }, [messages, filter, query]);

  const activeMessage =
    messages.find((m) => m.id === selectedId) || filtered[0] || null;

  useEffect(() => {
    if (!activeMessage) return;
    setReplySubject(`Re: Your message on Soliman's Portfolio`);
    setReplyBody("");
  }, [activeMessage?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  async function patchMessage(
    id: string,
    patch: { read?: boolean; starred?: boolean }
  ) {
    const optimistic = messages.map((m) =>
      m.id === id ? { ...m, ...patch } : m
    );
    onMessagesChange(optimistic);

    try {
      const res = await fetch("/api/admin/messages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...patch }),
      });
      if (!res.ok) throw new Error("Failed to update message.");
    } catch {
      notify("error", "Could not update message status.");
    }
  }

  async function selectMessage(msg: ContactMessage) {
    setSelectedId(msg.id);
    if (!msg.read) {
      await patchMessage(msg.id, { read: true });
    }
  }

  async function removeMessage(id: string) {
    if (!window.confirm("Delete this message permanently?")) return;
    try {
      const res = await fetch(
        `/api/admin/messages?id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Delete failed.");
      const next = messages.filter((m) => m.id !== id);
      onMessagesChange(next);
      if (selectedId === id) {
        setSelectedId(next[0]?.id || null);
      }
      notify("success", "Message deleted.");
    } catch {
      notify("error", "Could not delete message.");
    }
  }

  async function sendDirectEmailReply(e?: FormEvent) {
    e?.preventDefault();
    if (!activeMessage || sendingReply) return;

    const trimmedBody = replyBody.trim();
    if (!trimmedBody) {
      notify("error", "Please write your reply message first.");
      return;
    }

    setSendingReply(true);
    try {
      const res = await fetch("/api/admin/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: activeMessage.id,
          subject:
            replySubject.trim() ||
            "Re: Your message on Soliman's Portfolio",
          replyMessage: trimmedBody,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not send email reply.");
      }

      if (data.message) {
        onMessagesChange(
          messages.map((m) =>
            m.id === activeMessage.id ? data.message : m
          )
        );
      }

      setReplyBody("");
      notify(
        "success",
        `Email sent directly to ${activeMessage.email}!`
      );
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Failed to send reply email."
      );
    } finally {
      setSendingReply(false);
    }
  }

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#11151a] p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-[10px] font-semibold tracking-[1.6px] text-[#c5f36a]">
            CONTACT ENQUIRIES ({messages.length})
          </p>
          <h2 className="mt-1 text-xl font-bold text-[#f4f4f1]">
            Messages Inbox
          </h2>
          <p className="mt-0.5 text-xs text-[#8e969e]">
            Read incoming enquiries and send formatted email replies directly
            from here — delivered straight to the sender&apos;s inbox.
          </p>
        </div>

        {unreadCount > 0 && (
          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#c5f36a]/40 bg-[#c5f36a]/15 px-3.5 py-1.5 text-xs font-bold text-[#c5f36a] sm:self-center">
            <Mail size={13} />
            {unreadCount} Unread
          </span>
        )}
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
            placeholder="Search by sender name, email, or message content..."
            className="w-full rounded-xl border border-white/10 bg-[#11151a] py-2.5 pl-10 pr-4 text-xs text-[#f4f4f1] placeholder-[#6e7780] outline-none focus:border-[#c5f36a]"
          />
        </div>

        <div className="inline-flex rounded-xl border border-white/10 bg-[#11151a] p-1">
          {(["all", "unread", "starred"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition ${
                filter === tab
                  ? "bg-[#c5f36a] font-bold text-[#10140b]"
                  : "text-[#9da5ad] hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#11151a] py-16 text-center">
          <Inbox size={38} className="text-[#c5f36a]/70" />
          <h3 className="mt-3 text-base font-bold text-[#f4f4f1]">
            Inbox is clear
          </h3>
          <p className="mt-1 max-w-sm text-xs text-[#8e969e]">
            When visitors send you a message via the Contact form, it will
            appear right here automatically.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="max-h-[720px] space-y-2 overflow-y-auto pr-1 lg:col-span-5">
            {filtered.map((msg) => {
              const isSelected = activeMessage?.id === msg.id;
              const replyCount = msg.replies?.length || 0;

              return (
                <div
                  key={msg.id}
                  onClick={() => selectMessage(msg)}
                  className={`cursor-pointer rounded-xl border p-4 transition ${
                    isSelected
                      ? "border-[#c5f36a] bg-[#161d15]"
                      : "border-white/10 bg-[#11151a] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      {!msg.read && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#c5f36a] shadow-[0_0_8px_#c5f36a]" />
                      )}
                      <strong className="truncate text-xs font-bold text-[#f4f4f1]">
                        {msg.name}
                      </strong>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        patchMessage(msg.id, { starred: !msg.starred });
                      }}
                      className={`shrink-0 transition ${
                        msg.starred
                          ? "text-[#c5f36a]"
                          : "text-[#626b73] hover:text-white"
                      }`}
                    >
                      <Star
                        size={14}
                        fill={msg.starred ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <p className="mt-0.5 truncate text-[11px] text-[#8e969e]">
                    {msg.email}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs text-[#c3c9cd]">
                    {msg.message}
                  </p>

                  <div className="mt-2.5 flex items-center justify-between gap-2 text-[10px] text-[#6e7780]">
                    <span>
                      {new Date(msg.createdAt).toLocaleString()}
                    </span>

                    <div className="flex items-center gap-2">
                      {replyCount > 0 && (
                        <span className="inline-flex items-center gap-1 rounded bg-[#c5f36a]/15 px-1.5 py-0.5 font-semibold text-[#c5f36a]">
                          <CornerUpLeft size={10} />
                          Replied{replyCount > 1 ? ` (${replyCount})` : ""}
                        </span>
                      )}
                      {msg.emailDelivered && (
                        <span className="inline-flex items-center gap-1 text-[#c5f36a]/80">
                          <CheckCheck size={12} /> Emailed
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            {activeMessage && (
              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11151a] p-6">
                <div>
                  {/* Sender Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#f4f4f1]">
                        {activeMessage.name}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#9da5ad]">
                        <span>{activeMessage.email}</span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(
                              activeMessage.email
                            );
                            notify("success", "Sender email copied!");
                          }}
                          className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#171c22] px-2 py-0.5 text-[10px] text-[#c5f36a] hover:border-[#c5f36a]"
                        >
                          <Copy size={10} /> Copy
                        </button>
                      </div>
                      <p className="mt-1.5 text-[11px] text-[#6e7780]">
                        Received{" "}
                        {new Date(
                          activeMessage.createdAt
                        ).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          patchMessage(activeMessage.id, {
                            read: !activeMessage.read,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#30373d] bg-[#161b21] px-3 py-1.5 text-xs text-[#d4d9dc] hover:border-[#c5f36a]"
                      >
                        {activeMessage.read ? (
                          <>
                            <Mail size={13} /> Mark Unread
                          </>
                        ) : (
                          <>
                            <MailOpen size={13} /> Mark Read
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => removeMessage(activeMessage.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/20"
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>

                  {/* Incoming Message Bubble */}
                  <div className="mt-5">
                    <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-[#8e969e]">
                      Incoming Message
                    </span>
                    <div className="whitespace-pre-wrap rounded-xl border border-white/10 bg-[#0d1013] p-4 text-xs leading-relaxed text-[#e5e9e8]">
                      {activeMessage.message}
                    </div>
                  </div>

                  {/* Sent Replies History */}
                  {activeMessage.replies &&
                    activeMessage.replies.length > 0 && (
                      <div className="mt-5 space-y-3">
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#c5f36a]">
                          Sent Email Replies ({activeMessage.replies.length})
                        </span>

                        {activeMessage.replies.map((rep) => (
                          <div
                            key={rep.id}
                            className="rounded-xl border border-[#c5f36a]/25 bg-[#141b12] p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2 text-[11px]">
                              <span className="inline-flex items-center gap-1.5 font-semibold text-[#c5f36a]">
                                <CheckCheck size={13} />
                                {rep.subject}
                              </span>
                              <span className="text-[#8e969e]">
                                Sent {new Date(rep.sentAt).toLocaleString()}
                              </span>
                            </div>
                            <p className="mt-2.5 whitespace-pre-wrap text-xs leading-relaxed text-[#e8efe4]">
                              {rep.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                </div>

                {/* Direct In-App Email Reply Composer */}
                <form
                  onSubmit={sendDirectEmailReply}
                  className="mt-6 space-y-3 rounded-xl border border-[#35412f] bg-[#0e130e] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c5f36a]">
                      <CornerUpLeft size={14} />
                      Direct Email Reply to {activeMessage.name}
                    </span>
                    <span className="text-[11px] text-[#7f8990]">
                      To: {activeMessage.email}
                    </span>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] text-[#9da5ad]">
                      Email Subject
                    </label>
                    <input
                      type="text"
                      value={replySubject}
                      onChange={(e) => setReplySubject(e.target.value)}
                      placeholder="Re: Your message on Soliman's Portfolio"
                      className="w-full rounded-lg border border-[#2c3529] bg-[#0b0d10] px-3 py-2 text-xs text-[#f4f4f1] outline-none transition focus:border-[#c5f36a]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] text-[#9da5ad]">
                      Your Reply Message
                    </label>
                    <textarea
                      rows={4}
                      value={replyBody}
                      onChange={(e) => setReplyBody(e.target.value)}
                      onKeyDown={(e) => {
                        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                          e.preventDefault();
                          sendDirectEmailReply();
                        }
                      }}
                      placeholder={`Hi ${activeMessage.name},\n\nThank you for reaching out...`}
                      className="w-full rounded-lg border border-[#2c3529] bg-[#0b0d10] px-3.5 py-2.5 text-xs leading-relaxed text-[#f4f4f1] placeholder-[#5e6870] outline-none transition focus:border-[#c5f36a]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="submit"
                        disabled={sendingReply || !replyBody.trim()}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#c5f36a] px-4 py-2.5 text-xs font-bold text-[#10140b] transition hover:bg-[#d5ff86] disabled:opacity-55"
                      >
                        {sendingReply ? (
                          <>
                            <Loader2 size={14} className="animate-spin" />
                            Sending Email...
                          </>
                        ) : (
                          <>
                            <Send size={14} />
                            Send Reply Email
                          </>
                        )}
                      </button>

                      <span className="hidden text-[10px] text-[#6e7780] sm:inline">
                        Ctrl + Enter to send
                      </span>
                    </div>

                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                        activeMessage.email
                      )}&su=${encodeURIComponent(
                        replySubject ||
                          "Re: Your message on Soliman's Portfolio"
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9da5ad] hover:text-[#c5f36a]"
                    >
                      Open in Gmail <ExternalLink size={12} />
                    </a>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
