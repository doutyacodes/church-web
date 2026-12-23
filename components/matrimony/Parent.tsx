"use client";

import React from "react";
import type { MatchSummary } from "@/lib/matrimony/types";
import { MatchList } from "./Matches";
import { ChildInvite } from "./Registration";
import { StepPage, type Step } from "./Layouts";
import { ActionLink, Facts, PageSection, emptyClass, h2Class, panelClass } from "./ui";

interface OverviewProps {
  name: string;
  joined: boolean;
  personalityDone: boolean;
  compatibilityDone: boolean;
  inviteCode: string | null;
  facts: [string, string][];
}

/** A parent sees whether each step is done, never the answers. */
export function ParentOverview({ name, joined, personalityDone, compatibilityDone, inviteCode, facts }: OverviewProps) {
  const done = personalityDone && compatibilityDone;
  const steps: Step[] = [
    { label: "Basic details", done: true },
    { label: "Own login", done: joined },
    { label: "Personality test", done: personalityDone },
    { label: "Compatibility test", done: compatibilityDone },
  ];
  return (
    <StepPage
      bare
      eyebrow={done ? "Everything is done" : `${steps.filter((x) => x.done).length} of ${steps.length} done`}
      title={done ? `${name}’s matches are ready` : `Waiting for ${name}`}
      intro={done ? `Shortlist the profiles you like and ${name} will see your picks.` : joined ? `${name} has a login and still has to finish the tests. Matches appear straight after.` : `${name} needs to open the link, create a login and take two tests.`}
      steps={steps}
      note={`Only ${name} can take the tests. Requests, chats and test answers are private to ${name}.`}
    >
      {done && (
        <div className={`${panelClass} flex flex-wrap items-center justify-between gap-4`}>
          <div><h2 className={h2Class}>Look through the matches</h2><p className="mt-1 text-[15.5px]">Search, use filters and shortlist.</p></div>
          <ActionLink href="/matrimony/parent/matches">View Matches</ActionLink>
        </div>
      )}
      {!joined && inviteCode && <div className={panelClass}><h2 className={`${h2Class} mb-5`}>Share this link with {name}</h2><ChildInvite name={name} code={inviteCode} /></div>}
      <div className={panelClass}>
        <h2 className={`${h2Class} mb-5`}>{name}’s details</h2>
        <Facts items={facts} />
        <div className="mt-6 border-t border-[#ece8e1] pt-5 text-[15.5px]">{joined ? <p>{name} now looks after these details.</p> : <ActionLink outline href="/matrimony/register/parent/details">Edit Details</ActionLink>}</div>
      </div>
    </StepPage>
  );
}

export function ParentShortlist({ name, matches }: { name: string; matches: MatchSummary[] }) {
  return (
    <PageSection title="Your Shortlist" intro={`${name} can see these. Whether to connect is up to ${name}.`}>
      {matches.length ? <MatchList matches={matches} viewer="parent" /> : <p className={emptyClass}>Nothing here yet. Choose Shortlist on any match to add it.</p>}
    </PageSection>
  );
}
