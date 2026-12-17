"use client";

import React, { useMemo, useState } from "react";

interface Group {
  name: string;
  where: "Online" | "In person";
  who: string;
  tags: string[];
  when: string;
}

const GROUPS: Group[] = [
  { name: "The Online Bible Recap", where: "Online", who: "Anyone", tags: ["Bible Study", "Discipleship"], when: "Weekly on Sat at 10:00am CT" },
  { name: "Scripture Journey", where: "Online", who: "Anyone", tags: ["Bible Study", "Message Discussion", "Prayer"], when: "Weekly on Sun at 4:00pm CT" },
  { name: "Bible Binge: Online Edition", where: "Online", who: "Anyone", tags: ["Bible Study"], when: "Monthly on Fri" },
  { name: "Healing University", where: "Online", who: "Anyone", tags: ["Recovery", "Prayer"], when: "Weekly on Fri at 4:00pm CT" },
  { name: "Moms in the Word", where: "In person", who: "Women", tags: ["Parenting", "Bible Study"], when: "Weekly on Tue at 9:30am CT" },
  { name: "Men’s Iron Group", where: "In person", who: "Men", tags: ["Discipleship", "Prayer"], when: "Weekly on Thu at 6:00am CT" },
  { name: "Young Couples Connect", where: "In person", who: "Couples", tags: ["Parenting", "Discipleship"], when: "Every other Sat at 6:30pm CT" },
];

const selectCls =
  "w-full rounded-[8px] border border-[#c6c6c6] bg-white px-4 py-3 text-[16px] text-[#404041] focus:border-[#009ecc] focus:outline-none";

export function GroupSearch() {
  const [where, setWhere] = useState("");
  const [who, setWho] = useState("");
  const [what, setWhat] = useState("");

  const results = useMemo(
    () =>
      GROUPS.filter(
        (g) =>
          (!where || g.where === where) &&
          (!who || g.who === who || g.who === "Anyone") &&
          (!what || g.tags.includes(what))
      ),
    [where, who, what]
  );

  return (
    <>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="grid grid-cols-1 gap-3 sm:grid-cols-3"
        aria-label="LifeGroup filters"
      >
        <label className="block text-[14px] font-semibold text-[#2d2d2e]">
          Where
          <select value={where} onChange={(e) => setWhere(e.target.value)} className={`${selectCls} mt-1`}>
            <option value="">Where you’ll be</option>
            <option>Online</option>
            <option>In person</option>
          </select>
        </label>
        <label className="block text-[14px] font-semibold text-[#2d2d2e]">
          Who
          <select value={who} onChange={(e) => setWho(e.target.value)} className={`${selectCls} mt-1`}>
            <option value="">Who’s coming</option>
            <option>Women</option>
            <option>Men</option>
            <option>Couples</option>
          </select>
        </label>
        <label className="block text-[14px] font-semibold text-[#2d2d2e]">
          What
          <select value={what} onChange={(e) => setWhat(e.target.value)} className={`${selectCls} mt-1`}>
            <option value="">What interests you</option>
            <option>Bible Study</option>
            <option>Prayer</option>
            <option>Discipleship</option>
            <option>Recovery</option>
            <option>Parenting</option>
          </select>
        </label>
      </form>

      <h2 className="mt-8 mb-4 text-[20px] font-bold text-[#191a18]">
        LifeGroups that meet {where ? where.toLowerCase() : "near you and online"}
        <span className="ml-2 text-[16px] font-normal text-[#777779]">
          {results.length} found
        </span>
      </h2>

      {results.length === 0 ? (
        <p className="rounded-lg bg-[#f6f6f6] p-6 text-[17px]">
          No groups match those filters yet. Try changing one of them.
        </p>
      ) : (
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
          {results.map((g) => (
            <li key={g.name} className="lc-action-card p-5">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#777779]">
                {g.where === "Online" ? "Meets Online" : "Meets In Person"} · {g.who}
              </p>
              <h3 className="my-1 text-[22px] font-bold text-[#191a18]">{g.name}</h3>
              <p className="mb-3 text-[15px] text-[#404041]">{g.when}</p>
              <ul className="m-0 mb-4 flex list-none flex-wrap gap-2 p-0">
                {g.tags.map((t) => (
                  <li key={t} className="rounded-full bg-[#ececec] px-3 py-1 text-[13px] font-semibold">
                    {t}
                  </li>
                ))}
              </ul>
              <a href="/contact" className="text-[16px] font-bold text-[#009ecc] hover:underline">
                Request to Join
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
