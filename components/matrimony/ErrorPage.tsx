"use client";

import React from "react";
import { Frame } from "./Frame";
import { Button, Message } from "./ui";

/** Shown when a page cannot be built, for example because the database does not answer. */
export function ErrorPage({ title, retry }: { title: string; retry: () => void }) {
  return (
    <Frame title={title}>
      <Message page title="We cannot show this page right now" action={<Button onClick={retry}>Try Again</Button>}>
        Something went wrong on our side. Nothing you saved has been lost. Please try again in a moment.
      </Message>
    </Frame>
  );
}
