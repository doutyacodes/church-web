import React from "react";
import { StepPage } from "./Layouts";
import { ActionLink } from "./ui";

export function InviteProblem({ used }: { used: boolean }) {
  return used ? (
    <StepPage title="This link has been used" intro="A login has already been created with it.">
      <p className="mb-6 text-[16px] leading-[1.6]">Log in with that email and password.</p>
      <ActionLink href="/matrimony/login">Log In</ActionLink>
    </StepPage>
  ) : (
    <StepPage title="This link does not work" intro="It may have been replaced by a newer one, or part of it may be missing.">
      <p className="mb-6 text-[16px] leading-[1.6]">Ask the person who sent it to share it again.</p>
      <ActionLink outline href="/matrimony">Go to Matrimony</ActionLink>
    </StepPage>
  );
}
