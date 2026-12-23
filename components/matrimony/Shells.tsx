import "server-only";
import React from "react";
import { redirect } from "next/navigation";
import { nextStep } from "@/lib/matrimony/server/accounts";
import { countByStatus } from "@/lib/matrimony/server/admin";
import { getTabCounts } from "@/lib/matrimony/server/connections";
import { getAccount, type Account, type Member } from "@/lib/matrimony/server/session";
import type { Role } from "@/lib/matrimony/types";
import { Frame } from "./Frame";
import { ActionLink, Message } from "./ui";

const PUBLIC_TABS = [
  { label: "How It Works", href: "/matrimony" },
  { label: "Register", href: "/matrimony/register" },
  { label: "Log In", href: "/matrimony/login" },
];

export function MatrimonyShell({ children }: { children: React.ReactNode }) {
  return <Frame title="Matrimony" tabs={PUBLIC_TABS}>{children}</Frame>;
}

/** For logging in and registering: no bar, so nothing leads away from the form. */
export function AuthShell({ children }: { children: React.ReactNode }) {
  return <Frame>{children}</Frame>;
}

const HOME: Record<Role, [string, string]> = {
  individual: ["/matrimony/matches", "Go to Your Matches"],
  parent: ["/matrimony/parent", "Go to Your Overview"],
  admin: ["/admin", "Go to the Dashboard"],
};

/** Shown instead of a page that belongs to a different kind of account. */
function NoAccess({ account, allow, tests = false }: { account: Account | null; allow: Role; tests?: boolean }) {
  if (!account) {
    return (
      <Message page title="Log in to continue" action={<ActionLink href={allow === "admin" ? "/admin/login" : "/matrimony/login"}>Log In</ActionLink>}>
        You need to be logged in to see this page.
      </Message>
    );
  }
  const child = account.profile?.firstName || "your son or daughter";
  const [href, label] = HOME[account.role];
  const parentOutside = account.role === "parent" && allow === "individual";
  return (
    <Message
      page
      title={parentOutside ? (tests ? `Only ${child} can take the tests` : `This page is private to ${child}`) : "This page is for a different account"}
      action={<ActionLink href={href}>{label}</ActionLink>}
    >
      {parentOutside
        ? tests
          ? "Matches come from these answers, so they must be given by the person who will marry. You can see the matches once both tests are done."
          : "Connection requests, chats and test answers stay with the person who will marry. You can view matches, search and shortlist."
        : "Your account does not have access to this area."}
    </Message>
  );
}

/** The page is only built, and its data only read, once the account has been checked. */
type Content = (me: Member) => React.ReactNode | Promise<React.ReactNode>;

async function memberWith(role: "individual" | "parent") {
  const account = await getAccount();
  if (account?.role !== role || !account.profile) return { account, me: null };
  // Someone who left halfway through registering goes back to where they were.
  if (!account.membershipEnds || !account.profile.detailsAt) redirect(nextStep(account));
  return { account, me: account as Member };
}

export async function IndividualShell({ tests = false, children }: { tests?: boolean; children: Content }) {
  const { account, me } = await memberWith("individual");
  const [counts, content] = me
    ? await Promise.all([getTabCounts(me), children(me)])
    : [{ requests: 0, messages: 0 }, <NoAccess key="none" account={account} allow="individual" tests={tests} />];
  const tabs = tests ? undefined : [
    { label: "Matches", href: "/matrimony/matches" },
    { label: "Requests", href: "/matrimony/requests", count: counts.requests },
    { label: "Messages", href: "/matrimony/messages", count: counts.messages },
    { label: "Shortlist", href: "/matrimony/shortlist" },
    { label: "My Profile", href: "/matrimony/profile", also: ["/matrimony/verification", "/matrimony/parents", "/matrimony/membership"] },
  ];
  return (
    <Frame title="Matrimony" tabs={tabs} who={me?.profile.firstName} after="/matrimony">
      {content}
    </Frame>
  );
}

const PARENT_TABS = [
  { label: "Overview", href: "/matrimony/parent" },
  { label: "Matches", href: "/matrimony/parent/matches" },
  { label: "Shortlist", href: "/matrimony/parent/shortlist" },
  { label: "Membership", href: "/matrimony/parent/membership" },
];

export async function ParentShell({ children }: { children: Content }) {
  const { account, me } = await memberWith("parent");
  const content = me ? await children(me) : <NoAccess account={account} allow="parent" />;
  return (
    <Frame title="Matrimony" home="/matrimony/parent" tabs={PARENT_TABS} who={me ? `${me.name}, for ${me.profile.firstName}` : undefined} after="/matrimony">
      {content}
    </Frame>
  );
}

export async function AdminShell({ children }: { children: (me: Account) => React.ReactNode | Promise<React.ReactNode> }) {
  const account = await getAccount();
  const me = account?.role === "admin" ? account : null;
  const [waiting, content] = me ? await Promise.all([countByStatus().then((c) => c.pending), children(me)]) : [0, <NoAccess key="none" account={account} allow="admin" />];
  const tabs = [
    { label: "Dashboard", href: "/admin" },
    { label: "Verifications", href: "/admin/verifications", count: waiting },
    { label: "All Profiles", href: "/admin/profiles" },
  ];
  return (
    <Frame title="Matrimony Admin" home="/admin" tabs={me ? tabs : undefined} who={me?.name} after="/admin/login">
      {content}
    </Frame>
  );
}
