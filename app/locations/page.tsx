import type { Metadata } from "next";
import React, { Suspense } from "react";
import { ChurchesDirectoryView } from "@/components/churches/ChurchesDirectoryView";

export const metadata: Metadata = {
  title: "Churches & Parish Directory | Jacobite Syriac Orthodox Church",
  description:
    "Explore parishes and church locations on the interactive directory map, filter by region or city, and view local congregation details.",
};

export default function LocationsPage() {
  return (
    <Suspense fallback={null}>
      <ChurchesDirectoryView />
    </Suspense>
  );
}
