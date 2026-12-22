"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Filter, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { CoupledShell } from "@/components/coupled/CoupledShell";
import { ProfileCard } from "@/components/coupled/ProfileCard";
import { useAuth } from "@/components/AuthContext";
import type {
  DenominationItem,
  MatrimonyProfile,
  ParishItem,
} from "@/lib/coupled-types";

interface FilterState {
  q: string;
  gender: string;
  ageMin: string;
  ageMax: string;
  location: string;
  denomination: string;
  parish: string;
  education: string;
  occupation: string;
  maritalStatus: string;
}

const INITIAL_FILTERS: FilterState = {
  q: "",
  gender: "all",
  ageMin: "21",
  ageMax: "40",
  location: "",
  denomination: "all",
  parish: "",
  education: "",
  occupation: "",
  maritalStatus: "all",
};

export default function BrowseProfilesPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [profiles, setProfiles] = useState<MatrimonyProfile[]>([]);
  const [denominations, setDenominations] = useState<DenominationItem[]>([]);
  const [parishes, setParishes] = useState<ParishItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const fetchProfiles = useCallback(async (activeFilters: FilterState) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeFilters.q) params.set("q", activeFilters.q);
      if (activeFilters.gender !== "all") params.set("gender", activeFilters.gender);
      if (activeFilters.ageMin) params.set("ageMin", activeFilters.ageMin);
      if (activeFilters.ageMax) params.set("ageMax", activeFilters.ageMax);
      if (activeFilters.location) params.set("location", activeFilters.location);
      if (activeFilters.denomination !== "all") {
        params.set("denomination", activeFilters.denomination);
      }
      if (activeFilters.parish) params.set("parish", activeFilters.parish);
      if (activeFilters.education) params.set("education", activeFilters.education);
      if (activeFilters.occupation) params.set("occupation", activeFilters.occupation);
      if (activeFilters.maritalStatus !== "all") {
        params.set("maritalStatus", activeFilters.maritalStatus);
      }

      const res = await fetch(`/api/coupled/profiles?${params.toString()}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json();
        setProfiles(json.profiles || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    async function init() {
      const [metaRes] = await Promise.all([
        fetch("/api/coupled/meta", { cache: "no-store" }),
        fetchProfiles(INITIAL_FILTERS),
      ]);
      if (metaRes.ok) {
        const meta = await metaRes.json();
        setDenominations(meta.denominations || []);
        setParishes(meta.parishes || []);
      }
    }
    void init();
  }, [fetchProfiles]);

  function handleFilterSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMobileFiltersOpen(false);
    void fetchProfiles(filters);
  }

  function handleReset() {
    setFilters(INITIAL_FILTERS);
    void fetchProfiles(INITIAL_FILTERS);
  }

  async function handleSendInterest(profile: MatrimonyProfile) {
    if (!user) {
      router.push("/login?redirect=/coupled/browse");
      return;
    }
    setBusyId(profile.id);
    setToast(null);
    try {
      const res = await fetch("/api/coupled/interests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileId: profile.id,
          message: `Hello ${profile.fullName.split(" ")[0]}, I came across your Qoupled profile and would love to connect.`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setToast({ type: "err", text: data.error || "Unable to send interest." });
      } else {
        setToast({ type: "ok", text: `Interest sent to ${profile.fullName}!` });
        await fetchProfiles(filters);
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleToggleShortlist(profile: MatrimonyProfile) {
    if (!user) {
      router.push("/login?redirect=/coupled/browse");
      return;
    }
    setBusyId(profile.id);
    try {
      const res = await fetch("/api/coupled/shortlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId: profile.id }),
      });
      if (res.ok) {
        await fetchProfiles(filters);
      }
    } finally {
      setBusyId(null);
    }
  }

  const FilterFormBody = (
    <form onSubmit={handleFilterSubmit} method="GET" className="space-y-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="filter-q" className="text-[13px] font-bold text-[#191a18]">
          Keyword Search
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[#777779] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="filter-q"
            name="q"
            type="search"
            value={filters.q}
            onChange={(e) => setFilters({ ...filters, q: e.target.value })}
            placeholder="Name, ministry, profession..."
            className="w-full min-h-[44px] pl-9 pr-3 rounded-lg border border-[#c6c6c6] text-[14px] text-[#191a18] bg-white"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="filter-gender" className="text-[13px] font-bold text-[#191a18]">
          Looking For
        </label>
        <select
          id="filter-gender"
          name="gender"
          value={filters.gender}
          onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#c6c6c6] text-[14px] bg-white text-[#191a18]"
        >
          <option value="all">All Verified Profiles</option>
          <option value="female">Bride (Female)</option>
          <option value="male">Groom (Male)</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="filter-ageMin" className="text-[13px] font-bold text-[#191a18]">
            Min Age
          </label>
          <input
            id="filter-ageMin"
            name="ageMin"
            type="text"
            inputMode="numeric"
            value={filters.ageMin}
            onChange={(e) => setFilters({ ...filters, ageMin: e.target.value })}
            className="w-full min-h-[44px] px-3 rounded-lg border border-[#c6c6c6] text-[14px] bg-white"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="filter-ageMax" className="text-[13px] font-bold text-[#191a18]">
            Max Age
          </label>
          <input
            id="filter-ageMax"
            name="ageMax"
            type="text"
            inputMode="numeric"
            value={filters.ageMax}
            onChange={(e) => setFilters({ ...filters, ageMax: e.target.value })}
            className="w-full min-h-[44px] px-3 rounded-lg border border-[#c6c6c6] text-[14px] bg-white"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="filter-location" className="text-[13px] font-bold text-[#191a18]">
          Location (City / State / Country)
        </label>
        <input
          id="filter-location"
          name="location"
          type="text"
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          placeholder="e.g., Kochi, Bengaluru, Dallas"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#c6c6c6] text-[14px] bg-white"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="filter-denom" className="text-[13px] font-bold text-[#191a18]">
          Denomination
        </label>
        <select
          id="filter-denom"
          name="denomination"
          value={filters.denomination}
          onChange={(e) => setFilters({ ...filters, denomination: e.target.value })}
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#c6c6c6] text-[14px] bg-white"
        >
          <option value="all">All Denominations</option>
          {denominations.map((d) => (
            <option key={d.id} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="filter-parish" className="text-[13px] font-bold text-[#191a18]">
          Church / Parish
        </label>
        <input
          id="filter-parish"
          name="parish"
          list="parish-suggestions"
          type="text"
          value={filters.parish}
          onChange={(e) => setFilters({ ...filters, parish: e.target.value })}
          placeholder="e.g., Life.Church, St. Thomas"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#c6c6c6] text-[14px] bg-white"
        />
        <datalist id="parish-suggestions">
          {parishes.map((p) => (
            <option key={p.id} value={p.name} />
          ))}
        </datalist>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="filter-edu" className="text-[13px] font-bold text-[#191a18]">
          Education
        </label>
        <input
          id="filter-edu"
          name="education"
          type="text"
          value={filters.education}
          onChange={(e) => setFilters({ ...filters, education: e.target.value })}
          placeholder="e.g., MBA, MBBS, M.Tech, CA"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#c6c6c6] text-[14px] bg-white"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="filter-occ" className="text-[13px] font-bold text-[#191a18]">
          Occupation
        </label>
        <input
          id="filter-occ"
          name="occupation"
          type="text"
          value={filters.occupation}
          onChange={(e) => setFilters({ ...filters, occupation: e.target.value })}
          placeholder="e.g., Engineer, Doctor, Designer"
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#c6c6c6] text-[14px] bg-white"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="filter-marital" className="text-[13px] font-bold text-[#191a18]">
          Marital Status
        </label>
        <select
          id="filter-marital"
          name="maritalStatus"
          value={filters.maritalStatus}
          onChange={(e) => setFilters({ ...filters, maritalStatus: e.target.value })}
          className="w-full min-h-[44px] px-3 rounded-lg border border-[#c6c6c6] text-[14px] bg-white"
        >
          <option value="all">Any Marital Status</option>
          <option value="never_married">Never Married</option>
          <option value="divorced">Divorced</option>
          <option value="widowed">Widowed</option>
          <option value="annulled">Annulled</option>
        </select>
      </div>

      <div className="pt-2 flex items-center gap-2">
        <button
          type="submit"
          className="flex-1 min-h-[44px] rounded-full bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[14px] font-bold transition-colors cursor-pointer"
        >
          Apply Filters
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="min-h-[44px] px-4 rounded-full border border-[#c6c6c6] text-[#404041] hover:bg-[#f6f6f6] text-[13px] font-semibold inline-flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>
    </form>
  );

  return (
    <CoupledShell>
      <section className="bg-white border-b border-[#ececec]">
        <div className="lc-container py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wider text-[#b91c1c]">
              Verified Directory
            </p>
            <h1 className="text-[30px] sm:text-[38px] font-black text-[#191a18] leading-tight">
              Browse Matrimony Profiles
            </h1>
            <p className="text-[15px] text-[#666667] mt-1">
              Filter across age range, location, denomination, church parish, education, occupation, and marital status.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#191a18] text-white text-[14px] font-bold cursor-pointer self-start"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {mobileFiltersOpen ? "Hide Filters" : "Filter Matches"}
          </button>
        </div>
      </section>

      <section className="lc-container py-8">
        {toast && (
          <div
            role="status"
            className={`mb-6 p-4 rounded-xl border text-[14px] font-semibold flex items-center justify-between ${
              toast.type === "ok"
                ? "bg-[#ecfdf5] border-[#a7f3d0] text-[#065f46]"
                : "bg-[#fef2f2] border-[#fecaca] text-[#b91c1c]"
            }`}
          >
            <span>{toast.text}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-xs underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 items-start">
          {/* Desktop Sidebar / Mobile Collapsible Filter Panel */}
          <aside
            className={`bg-white rounded-2xl border border-[#ececec] p-5 shadow-sm ${
              mobileFiltersOpen ? "block" : "hidden lg:block"
            }`}
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#f0f0f0]">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#b91c1c]" />
                <h2 className="text-[16px] font-extrabold text-[#191a18]">
                  Search &amp; Filters
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="lg:hidden text-[#777779] p-1"
                aria-label="Close filters"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <search aria-label="Filter matrimony profiles">{FilterFormBody}</search>
          </aside>

          {/* Listings Grid */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <p className="text-[14px] font-semibold text-[#404041]">
                Showing <span className="font-extrabold text-[#191a18]">{profiles.length}</span>{" "}
                approved Christian matrimony profile{profiles.length === 1 ? "" : "s"}
              </p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="h-[420px] bg-white rounded-2xl border border-[#ececec] animate-pulse"
                  />
                ))}
              </div>
            ) : profiles.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#ececec] p-12 text-center">
                <h3 className="text-[20px] font-bold text-[#191a18]">
                  No profiles match those filters
                </h3>
                <p className="text-[15px] text-[#666667] mt-1 mb-5">
                  Try widening your age range or clearing denomination and location criteria.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-full bg-[#b91c1c] text-white text-[14px] font-bold cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {profiles.map((profile) => (
                  <ProfileCard
                    key={profile.id}
                    profile={profile}
                    onSendInterest={handleSendInterest}
                    onToggleShortlist={handleToggleShortlist}
                    busyProfileId={busyId}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </CoupledShell>
  );
}
