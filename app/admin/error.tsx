"use client";

import { ErrorPage } from "@/components/matrimony/ErrorPage";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return <ErrorPage title="Matrimony Admin" retry={retry} />;
}
