"use client";

import React from "react";
import { logOut } from "@/lib/matrimony/actions";
import { useRun } from "./ui";

export function LogOut({ after }: { after: string }) {
  const { run, leave, pending } = useRun();
  return (
    <button type="button" disabled={pending} className="cursor-pointer whitespace-nowrap font-bold text-white underline-offset-4 hover:underline disabled:opacity-50" onClick={() => run(logOut, () => leave(after))}>
      Log Out
    </button>
  );
}
