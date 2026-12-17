"use client";

import React from "react";
import { SearchIcon } from "../section/Icons";

/** Pill search field used above the Watch LifeKids page (preview only; does not search yet) */
export function SearchBar({ label = "Search Life.Church Messages" }: { label?: string }) {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="mx-auto flex max-w-[720px] items-center rounded-full bg-white px-5 py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.12)]"
    >
      <SearchIcon className="mr-3 h-5 w-5 text-[#777779]" />
      <label htmlFor="section-search" className="sr-only">
        {label}
      </label>
      <input
        id="section-search"
        type="search"
        placeholder={label}
        className="flex-1 bg-transparent text-[16px] outline-none"
      />
      <button
        type="submit"
        className="ml-3 cursor-pointer border-l border-[#ddd] pl-4 text-[14px] font-semibold"
      >
        Search
      </button>
    </form>
  );
}
