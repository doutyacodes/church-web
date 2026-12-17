"use client";

import React from "react";
import { SectionShell } from "../section/SectionShell";
import { PillLink as BasePill } from "../section/PillLink";
import { GiveHandIcon } from "./GivingIcons";

const TABS = [
  { label: "Why Give?", href: "/giving" },
  { label: "Ways to Give", href: "/giving/ways" },
  { label: "FAQ", href: "/giving/faq" },
];

export const GIVE_NOW_URL = "https://www.life.church/give";

export function GivingShell({ children }: { children: React.ReactNode }) {
  return (
    <SectionShell title="Giving" tabs={TABS} accent="#09c1a1" tint="#f2fbf9">
      {children}
    </SectionShell>
  );
}

/** Giving flavour of the shared pill button: `icon` true shows the give-hand icon. */
export function PillLink({
  icon,
  ...props
}: Omit<React.ComponentProps<typeof BasePill>, "icon"> & {
  icon?: React.ReactNode | boolean;
}) {
  return (
    <BasePill
      {...props}
      icon={icon === true ? <GiveHandIcon className="w-5 h-5 shrink-0" /> : icon || undefined}
    />
  );
}
