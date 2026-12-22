"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Share2,
} from "lucide-react";
import { CoupledShell } from "@/components/coupled/CoupledShell";
import { useAuth } from "@/components/AuthContext";
import type { MatrimonyInterest, MatrimonyMessage } from "@/lib/coupled-types";

export default function CoupledMessagesPage() {
  const { user, loading: authLoading, refreshAuth } = useAuth();
  const [connections, setConnections] = useState<MatrimonyInterest[]>([]);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [messages, setMessages] = useState<MatrimonyMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const loadThreads = useCallback(
    async (selectedId?: number) => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const q = selectedId ? `?interestId=${selectedId}` : "";
        const res = await fetch(`/api/coupled/messages${q}`, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          const list: MatrimonyInterest[] = data.connections || [];
          setConnections(list);
          const resolvedId = selectedId || list[0]?.id || null;
          setActiveId(resolvedId);
          setMessages(data.messages || []);
        }
      } finally {
        setLoading(false);
      }
    },
    [user]
  );

  useEffect(() => {
    if (authLoading) return;
    const t = setTimeout(() => {
      void loadThreads();
    }, 0);
    return () => clearTimeout(t);
  }, [authLoading, loadThreads]);

  async function selectConnection(id: number) {
    setActiveId(id);
    const res = await fetch(`/api/coupled/messages?interestId=${id}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      setMessages(data.messages || []);
    }
  }

  async function handleSendMessage(e?: React.FormEvent) {
    e?.preventDefault();
    if (!activeId || !draft.trim() || sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/coupled/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ interestId: activeId, body: draft }),
      });
      if (res.ok) {
        setDraft("");
        await Promise.all([selectConnection(activeId), refreshAuth()]);
      }
    } finally {
      setSending(false);
    }
  }

  async function handleToggleShareContact() {
    if (!activeId) return;
    const res = await fetch(`/api/coupled/interests/${activeId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle_share_contact" }),
    });
    if (res.ok) {
      await loadThreads(activeId);
    }
  }

  if (!authLoading && !user) {
    return (
      <CoupledShell>
        <div className="lc-container py-16 text-center">
          <div className="max-w-md mx-auto bg-white rounded-2xl border border-[#ececec] p-8 shadow-sm">
            <MessageCircle className="w-10 h-10 text-[#b91c1c] mx-auto mb-3" />
            <h1 className="text-[24px] font-black text-[#191a18]">
              Sign in to Message Connections
            </h1>
            <p className="text-[14px] text-[#666667] mt-2 mb-5">
              Private messaging unlocks once both members accept an interest request.
            </p>
            <Link
              href="/login?redirect=/coupled/messages"
              className="px-6 py-3 rounded-full bg-[#b91c1c] text-white text-[14px] font-bold"
            >
              Sign In
            </Link>
          </div>
        </div>
      </CoupledShell>
    );
  }

  const activeConn = connections.find((c) => c.id === activeId) || null;

  return (
    <CoupledShell>
      <div className="lc-container py-8">
        <div className="mb-6">
          <p className="text-[12px] font-bold uppercase tracking-wider text-[#b91c1c]">
            Accepted Connections
          </p>
          <h1 className="text-[28px] sm:text-[34px] font-black text-[#191a18]">
            Matrimony Messages &amp; Contact Sharing
          </h1>
        </div>

        {loading ? (
          <div className="h-[460px] bg-white rounded-2xl border border-[#ececec] animate-pulse" />
        ) : connections.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#ececec] p-12 text-center shadow-sm">
            <h2 className="text-[20px] font-bold text-[#191a18]">
              No accepted connections yet
            </h2>
            <p className="text-[15px] text-[#666667] mt-1 mb-6">
              Browse verified profiles and send an interest—or accept an incoming interest on your dashboard—to start conversing here.
            </p>
            <div className="flex justify-center gap-3">
              <Link
                href="/coupled/browse"
                className="px-6 py-2.5 rounded-full bg-[#b91c1c] text-white text-[14px] font-bold"
              >
                Browse Matches
              </Link>
              <Link
                href="/coupled/dashboard?tab=interests"
                className="px-6 py-2.5 rounded-full border border-[#c6c6c6] text-[#191a18] text-[14px] font-bold"
              >
                Check Interests
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 items-start">
            {/* Connections List */}
            <aside className="bg-white rounded-2xl border border-[#ececec] overflow-hidden shadow-sm">
              <div className="px-4 py-3 border-b border-[#ececec] bg-[#fafafa]">
                <h2 className="text-[14px] font-extrabold text-[#191a18] uppercase tracking-wider">
                  Connected Matches ({connections.length})
                </h2>
              </div>
              <ul className="divide-y divide-[#f0f0f0]">
                {connections.map((conn) => {
                  const selected = conn.id === activeId;
                  return (
                    <li key={conn.id}>
                      <button
                        type="button"
                        onClick={() => selectConnection(conn.id)}
                        className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors cursor-pointer ${
                          selected ? "bg-[#fef2f2]" : "hover:bg-[#f7f7f7]"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={
                            conn.otherProfile?.profilePhoto ||
                            "/images/coupled/profile-1.jpg"
                          }
                          alt=""
                          className="w-12 h-12 rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[15px] font-bold text-[#191a18] truncate">
                            {conn.otherProfile?.fullName || "Connected Member"}
                          </p>
                          <p className="text-[12px] text-[#777779] truncate">
                            {conn.otherProfile?.denominationName}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </aside>

            {/* Active Chat & Contact Privacy Controls */}
            {activeConn && (
              <div className="bg-white rounded-2xl border border-[#ececec] shadow-sm overflow-hidden flex flex-col min-h-[520px]">
                {/* Thread Header */}
                <div className="p-4 sm:p-5 border-b border-[#ececec] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#fafafa]">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        activeConn.otherProfile?.profilePhoto ||
                        "/images/coupled/profile-1.jpg"
                      }
                      alt=""
                      className="w-11 h-11 rounded-full object-cover"
                    />
                    <div>
                      <Link
                        href={`/coupled/profile/${activeConn.otherProfile?.id}`}
                        className="text-[17px] font-extrabold text-[#191a18] hover:text-[#b91c1c]"
                      >
                        {activeConn.otherProfile?.fullName}
                      </Link>
                      <p className="text-[12px] text-[#09c1a1] font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Connected Match
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleShareContact}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-bold border transition-colors cursor-pointer ${
                      activeConn.mySharesContact
                        ? "bg-[#065f46] text-white border-[#065f46]"
                        : "bg-white text-[#191a18] border-[#c6c6c6] hover:border-[#b91c1c]"
                    }`}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    {activeConn.mySharesContact
                      ? "Sharing My Contact Details"
                      : "Share My Contact Details"}
                  </button>
                </div>

                {/* Contact Reveal Bar */}
                <div className="px-5 py-3 bg-[#f7f7f7] border-b border-[#ececec] text-[13px]">
                  {activeConn.canViewOtherContact ? (
                    <div className="flex flex-wrap items-center gap-4 text-[#065f46] font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="w-4 h-4" />
                        {activeConn.otherProfile?.contactPhone}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Mail className="w-4 h-4" />
                        {activeConn.otherProfile?.contactEmail}
                      </span>
                    </div>
                  ) : (
                    <p className="text-[#666667] flex items-center gap-2">
                      <Lock className="w-4 h-4 shrink-0" />
                      {activeConn.otherProfile?.fullName.split(" ")[0]}&apos;s phone and email remain private until they choose to share contact details.
                    </p>
                  )}
                </div>

                {/* Messages Stream */}
                <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[380px]">
                  {messages.length === 0 ? (
                    <p className="text-center text-[14px] text-[#777779] py-12">
                      Start the conversation! Say hello and introduce your families.
                    </p>
                  ) : (
                    messages.map((msg) => {
                      const isMine = msg.senderUserId === user?.id;
                      return (
                        <div
                          key={msg.id}
                          className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-[14.5px] leading-relaxed ${
                              isMine
                                ? "bg-[#b91c1c] text-white rounded-br-sm"
                                : "bg-[#f6f6f6] text-[#191a18] rounded-bl-sm"
                            }`}
                          >
                            <p>{msg.body}</p>
                            <span
                              className={`block text-[10px] mt-1 ${
                                isMine ? "text-white/75" : "text-[#777779]"
                              }`}
                            >
                              {new Date(msg.createdAt).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Composer */}
                <form
                  onSubmit={handleSendMessage}
                  className="p-4 border-t border-[#ececec] flex items-center gap-2 bg-white"
                >
                  <label htmlFor="chat-input" className="sr-only">
                    Write a message
                  </label>
                  <input
                    id="chat-input"
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                        e.preventDefault();
                        void handleSendMessage();
                      }
                    }}
                    placeholder="Write a warm, respectful message..."
                    className="flex-1 min-h-[46px] px-4 rounded-full border border-[#c6c6c6] text-[15px]"
                  />
                  <button
                    type="submit"
                    disabled={sending || !draft.trim()}
                    aria-label="Send message"
                    className="min-h-[46px] px-5 rounded-full bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[14px] font-bold inline-flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">Send</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </CoupledShell>
  );
}
