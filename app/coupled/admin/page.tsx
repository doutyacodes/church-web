"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Ban,
  Check,
  Church,
  Flag,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { CoupledShell } from "@/components/coupled/CoupledShell";
import { useAuth } from "@/components/AuthContext";
import type {
  DenominationItem,
  MatrimonyProfile,
  MatrimonyReport,
  ParishItem,
} from "@/lib/coupled-types";

type AdminTab = "profiles" | "reports" | "churches";

export default function CoupledAdminPage() {
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>("profiles");
  const [statusFilter, setStatusFilter] = useState("all");
  const [profiles, setProfiles] = useState<MatrimonyProfile[]>([]);
  const [reports, setReports] = useState<MatrimonyReport[]>([]);
  const [denominations, setDenominations] = useState<DenominationItem[]>([]);
  const [parishes, setParishes] = useState<ParishItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  // Add Denomination / Parish forms
  const [newDenomName, setNewDenomName] = useState("");
  const [newDenomDesc, setNewDenomDesc] = useState("");
  const [newParishName, setNewParishName] = useState("");
  const [newParishCity, setNewParishCity] = useState("");
  const [newParishState, setNewParishState] = useState("");
  const [newParishDenomId, setNewParishDenomId] = useState("1");

  const loadAdmin = useCallback(async () => {
    if (!user || user.role !== "admin") {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/coupled/admin", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setProfiles(data.profiles || []);
        setReports(data.reports || []);
        setDenominations(data.denominations || []);
        setParishes(data.parishes || []);
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (authLoading) return;
    const t = setTimeout(() => {
      void loadAdmin();
    }, 0);
    return () => clearTimeout(t);
  }, [authLoading, loadAdmin]);

  async function moderateProfile(
    profileId: number,
    decision: "approve" | "reject" | "suspend" | "remove",
    reason?: string
  ) {
    const res = await fetch("/api/coupled/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "moderate_profile",
        profileId,
        decision,
        reason,
      }),
    });
    if (res.ok) {
      setToast(`Profile #${profileId} updated (${decision}).`);
      await loadAdmin();
    }
  }

  async function resolveReport(
    reportId: number,
    status: "reviewed" | "dismissed" | "action_taken"
  ) {
    const res = await fetch("/api/coupled/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "resolve_report", reportId, status }),
    });
    if (res.ok) {
      setToast(`Report #${reportId} marked as ${status}.`);
      await loadAdmin();
    }
  }

  async function addDenomination(e: React.FormEvent) {
    e.preventDefault();
    if (!newDenomName.trim()) return;
    const res = await fetch("/api/coupled/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "add_denomination",
        name: newDenomName,
        description: newDenomDesc,
      }),
    });
    if (res.ok) {
      setNewDenomName("");
      setNewDenomDesc("");
      setToast("Denomination added.");
      await loadAdmin();
    }
  }

  async function deleteDenomination(id: number) {
    const res = await fetch("/api/coupled/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete_denomination", id }),
    });
    if (res.ok) {
      setToast("Denomination deleted.");
      await loadAdmin();
    }
  }

  async function addParish(e: React.FormEvent) {
    e.preventDefault();
    if (!newParishName.trim() || !newParishCity.trim()) return;
    const res = await fetch("/api/coupled/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "add_parish",
        denominationId: Number(newParishDenomId),
        name: newParishName,
        city: newParishCity,
        state: newParishState,
        country: "India",
      }),
    });
    if (res.ok) {
      setNewParishName("");
      setNewParishCity("");
      setNewParishState("");
      setToast("Church / Parish added.");
      await loadAdmin();
    }
  }

  async function deleteParish(id: number) {
    const res = await fetch("/api/coupled/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete_parish", id }),
    });
    if (res.ok) {
      setToast("Church / Parish removed.");
      await loadAdmin();
    }
  }

  if (!authLoading && (!user || user.role !== "admin")) {
    return (
      <CoupledShell>
        <div className="lc-container py-16">
          <div className="max-w-lg mx-auto bg-white rounded-2xl border border-[#ececec] p-8 text-center shadow-sm">
            <ShieldCheck className="w-12 h-12 text-[#b91c1c] mx-auto mb-3" />
            <h1 className="text-[26px] font-black text-[#191a18]">
              Matrimony Admin Access Required
            </h1>
            <p className="text-[15px] text-[#666667] mt-2 mb-6">
              Please sign in with an administrator account (such as{" "}
              <code className="font-mono text-[13px] bg-[#f6f6f6] px-1.5 py-0.5 rounded">
                admin@lifechurch.test
              </code>
              ) to approve profiles, review reports, and manage denominations.
            </p>
            <Link
              href="/login?redirect=/coupled/admin"
              className="px-6 py-3 rounded-full bg-[#b91c1c] text-white text-[14px] font-bold"
            >
              Go to Sign In
            </Link>
          </div>
        </div>
      </CoupledShell>
    );
  }

  const filteredProfiles = profiles.filter(
    (p) => statusFilter === "all" || p.verificationStatus === statusFilter
  );
  const pendingCount = profiles.filter(
    (p) => p.verificationStatus === "pending"
  ).length;
  const openReportsCount = reports.filter((r) => r.status === "open").length;

  return (
    <CoupledShell>
      <div className="lc-container py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wider text-[#b91c1c]">
              Moderation &amp; Governance
            </p>
            <h1 className="text-[30px] sm:text-[36px] font-black text-[#191a18]">
              Qoupled Admin Panel
            </h1>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-[#ececec] p-5 shadow-sm">
            <p className="text-[12px] font-bold uppercase text-[#777779]">
              Total Profiles
            </p>
            <p className="text-[28px] font-black text-[#191a18] mt-1">
              {profiles.length}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[#ececec] p-5 shadow-sm">
            <p className="text-[12px] font-bold uppercase text-[#92400e]">
              Pending Verification
            </p>
            <p className="text-[28px] font-black text-[#b91c1c] mt-1">
              {pendingCount}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[#ececec] p-5 shadow-sm">
            <p className="text-[12px] font-bold uppercase text-[#777779]">
              Open Reports
            </p>
            <p className="text-[28px] font-black text-[#191a18] mt-1">
              {openReportsCount}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[#ececec] p-5 shadow-sm">
            <p className="text-[12px] font-bold uppercase text-[#777779]">
              Churches / Denominations
            </p>
            <p className="text-[28px] font-black text-[#191a18] mt-1">
              {parishes.length} / {denominations.length}
            </p>
          </div>
        </div>

        {toast && (
          <div
            role="status"
            className="p-4 rounded-xl bg-[#ecfdf5] border border-[#a7f3d0] text-[#065f46] text-[14px] font-semibold flex justify-between"
          >
            <span>{toast}</span>
            <button
              type="button"
              onClick={() => setToast("")}
              className="text-xs underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Admin Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("profiles")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] font-bold cursor-pointer ${
              activeTab === "profiles"
                ? "bg-[#b91c1c] text-white"
                : "bg-white border border-[#e5e5e5] text-[#404041]"
            }`}
          >
            <Users className="w-4 h-4" />
            Manage Profiles ({profiles.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("reports")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] font-bold cursor-pointer ${
              activeTab === "reports"
                ? "bg-[#b91c1c] text-white"
                : "bg-white border border-[#e5e5e5] text-[#404041]"
            }`}
          >
            <Flag className="w-4 h-4" />
            Reported Profiles ({reports.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("churches")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] font-bold cursor-pointer ${
              activeTab === "churches"
                ? "bg-[#b91c1c] text-white"
                : "bg-white border border-[#e5e5e5] text-[#404041]"
            }`}
          >
            <Church className="w-4 h-4" />
            Denominations &amp; Churches
          </button>
        </div>

        {loading ? (
          <div className="h-80 bg-white rounded-2xl border border-[#ececec] animate-pulse" />
        ) : (
          <>
            {/* PROFILES MANAGEMENT */}
            {activeTab === "profiles" && (
              <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-[19px] font-extrabold text-[#191a18]">
                    Matrimonial Profiles Queue &amp; Directory
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {["all", "pending", "approved", "rejected", "suspended"].map(
                      (st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatusFilter(st)}
                          className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold capitalize cursor-pointer ${
                            statusFilter === st
                              ? "bg-[#191a18] text-white"
                              : "bg-[#f6f6f6] text-[#404041]"
                          }`}
                        >
                          {st}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  {filteredProfiles.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 rounded-xl border border-[#ececec] bg-[#fafafa] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.profilePhoto}
                          alt=""
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              href={`/coupled/profile/${p.id}`}
                              className="text-[16px] font-extrabold text-[#191a18] hover:text-[#b91c1c]"
                            >
                              {p.fullName}, {p.age}
                            </Link>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                                p.verificationStatus === "approved"
                                  ? "bg-[#ecfdf5] text-[#065f46]"
                                  : p.verificationStatus === "pending"
                                    ? "bg-[#fffbeb] text-[#92400e]"
                                    : "bg-[#fef2f2] text-[#b91c1c]"
                              }`}
                            >
                              {p.verificationStatus}
                            </span>
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white border border-[#e5e5e5] capitalize">
                              {p.visibilityStatus}
                            </span>
                          </div>
                          <p className="text-[13px] text-[#666667] mt-0.5">
                            {p.denominationName} &bull; {p.churchParishName} &bull;{" "}
                            {p.city}, {p.state}
                          </p>
                          <p className="text-[13px] text-[#404041] mt-1 line-clamp-1">
                            {p.education} &bull; {p.occupation}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {p.verificationStatus !== "approved" && (
                          <button
                            type="button"
                            onClick={() => moderateProfile(p.id, "approve")}
                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#09c1a1] text-white text-[12px] font-bold cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Approve
                          </button>
                        )}
                        {p.verificationStatus !== "rejected" && (
                          <button
                            type="button"
                            onClick={() =>
                              moderateProfile(
                                p.id,
                                "reject",
                                "Church parish verification details needed."
                              )
                            }
                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-[#c6c6c6] bg-white text-[#404041] text-[12px] font-bold cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            Reject
                          </button>
                        )}
                        {p.verificationStatus !== "suspended" && (
                          <button
                            type="button"
                            onClick={() =>
                              moderateProfile(
                                p.id,
                                "suspend",
                                "Suspended by moderation team."
                              )
                            }
                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#fef2f2] text-[#b91c1c] border border-[#fecaca] text-[12px] font-bold cursor-pointer"
                          >
                            <Ban className="w-3.5 h-3.5" />
                            Suspend
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => moderateProfile(p.id, "remove")}
                          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#191a18] text-white text-[12px] font-bold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* REPORTED PROFILES */}
            {activeTab === "reports" && (
              <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm space-y-4">
                <h2 className="text-[19px] font-extrabold text-[#191a18]">
                  Reported Profiles &amp; Safety Queue
                </h2>
                {reports.length === 0 ? (
                  <p className="text-[14px] text-[#777779]">
                    No profile reports submitted.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {reports.map((rep) => (
                      <div
                        key={rep.id}
                        className="p-4 rounded-xl border border-[#fecaca] bg-[#fef2f2]/40 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[15px] font-extrabold text-[#191a18]">
                              {rep.reportedProfileName}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#fecaca] text-[#b91c1c] text-[11px] font-bold uppercase">
                              {rep.status}
                            </span>
                          </div>
                          <p className="text-[13px] font-semibold text-[#b91c1c] mt-1">
                            Reason: {rep.reason}
                          </p>
                          <p className="text-[13.5px] text-[#404041] mt-1">
                            {rep.details}
                          </p>
                          <p className="text-[12px] text-[#777779] mt-1">
                            Reported by {rep.reporterName}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <Link
                            href={`/coupled/profile/${rep.reportedProfileId}`}
                            className="px-3.5 py-2 rounded-full bg-white border border-[#c6c6c6] text-[12px] font-bold text-[#191a18]"
                          >
                            Inspect Profile
                          </Link>
                          <button
                            type="button"
                            onClick={() => resolveReport(rep.id, "reviewed")}
                            className="px-3.5 py-2 rounded-full bg-[#09c1a1] text-white text-[12px] font-bold cursor-pointer"
                          >
                            Mark Reviewed
                          </button>
                          <button
                            type="button"
                            onClick={() => resolveReport(rep.id, "dismissed")}
                            className="px-3.5 py-2 rounded-full bg-white border border-[#c6c6c6] text-[12px] font-bold cursor-pointer"
                          >
                            Dismiss
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await moderateProfile(
                                rep.reportedProfileId,
                                "suspend",
                                `Suspended following report: ${rep.reason}`
                              );
                              await resolveReport(rep.id, "action_taken");
                            }}
                            className="px-3.5 py-2 rounded-full bg-[#b91c1c] text-white text-[12px] font-bold cursor-pointer"
                          >
                            Suspend Profile
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* DENOMINATIONS & CHURCH PARISH LISTINGS */}
            {activeTab === "churches" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Denominations */}
                <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm space-y-5">
                  <h2 className="text-[19px] font-extrabold text-[#191a18]">
                    Christian Denominations
                  </h2>
                  <form onSubmit={addDenomination} className="space-y-3">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="new-denom" className="text-[12px] font-bold">
                        Denomination Name *
                      </label>
                      <input
                        id="new-denom"
                        type="text"
                        required
                        value={newDenomName}
                        onChange={(e) => setNewDenomName(e.target.value)}
                        placeholder="e.g., Baptist Union Fellowship"
                        className="min-h-[42px] px-3 rounded-lg border border-[#c6c6c6] text-[14px]"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="new-denom-desc" className="text-[12px] font-bold">
                        Description
                      </label>
                      <input
                        id="new-denom-desc"
                        type="text"
                        value={newDenomDesc}
                        onChange={(e) => setNewDenomDesc(e.target.value)}
                        placeholder="Brief background note..."
                        className="min-h-[42px] px-3 rounded-lg border border-[#c6c6c6] text-[14px]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#b91c1c] text-white text-[13px] font-bold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Add Denomination
                    </button>
                  </form>

                  <ul className="divide-y divide-[#f0f0f0]">
                    {denominations.map((d) => (
                      <li
                        key={d.id}
                        className="py-3 flex items-start justify-between gap-3"
                      >
                        <div>
                          <p className="text-[14.5px] font-bold text-[#191a18]">
                            {d.name}
                          </p>
                          {d.description && (
                            <p className="text-[12.5px] text-[#777779]">
                              {d.description}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteDenomination(d.id)}
                          aria-label={`Delete ${d.name}`}
                          className="p-1.5 text-[#777779] hover:text-[#b91c1c] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Churches / Parishes */}
                <div className="bg-white rounded-2xl border border-[#ececec] p-6 shadow-sm space-y-5">
                  <h2 className="text-[19px] font-extrabold text-[#191a18]">
                    Church &amp; Parish Listings
                  </h2>
                  <form onSubmit={addParish} className="space-y-3">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="p-denom-id" className="text-[12px] font-bold">
                        Denomination
                      </label>
                      <select
                        id="p-denom-id"
                        value={newParishDenomId}
                        onChange={(e) => setNewParishDenomId(e.target.value)}
                        className="min-h-[42px] px-3 rounded-lg border border-[#c6c6c6] text-[14px] bg-white"
                      >
                        {denominations.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="new-parish" className="text-[12px] font-bold">
                        Church / Parish Name *
                      </label>
                      <input
                        id="new-parish"
                        type="text"
                        required
                        value={newParishName}
                        onChange={(e) => setNewParishName(e.target.value)}
                        placeholder="e.g., Grace Fellowship Parish"
                        className="min-h-[42px] px-3 rounded-lg border border-[#c6c6c6] text-[14px]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <label htmlFor="new-p-city" className="text-[12px] font-bold">
                          City *
                        </label>
                        <input
                          id="new-p-city"
                          type="text"
                          required
                          value={newParishCity}
                          onChange={(e) => setNewParishCity(e.target.value)}
                          placeholder="City"
                          className="min-h-[42px] px-3 rounded-lg border border-[#c6c6c6] text-[14px]"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="new-p-state" className="text-[12px] font-bold">
                          State
                        </label>
                        <input
                          id="new-p-state"
                          type="text"
                          value={newParishState}
                          onChange={(e) => setNewParishState(e.target.value)}
                          placeholder="State"
                          className="min-h-[42px] px-3 rounded-lg border border-[#c6c6c6] text-[14px]"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#b91c1c] text-white text-[13px] font-bold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Add Church / Parish
                    </button>
                  </form>

                  <ul className="divide-y divide-[#f0f0f0]">
                    {parishes.map((parish) => (
                      <li
                        key={parish.id}
                        className="py-3 flex items-start justify-between gap-3"
                      >
                        <div>
                          <p className="text-[14.5px] font-bold text-[#191a18]">
                            {parish.name}
                          </p>
                          <p className="text-[12.5px] text-[#777779]">
                            {parish.city}
                            {parish.state ? `, ${parish.state}` : ""}, {parish.country}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteParish(parish.id)}
                          aria-label={`Remove ${parish.name}`}
                          className="p-1.5 text-[#777779] hover:text-[#b91c1c] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </CoupledShell>
  );
}
