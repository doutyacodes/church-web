import type { Metadata } from "next";
import { MediaSubpageView } from "@/components/media/MediaSubpageView";

export const metadata: Metadata = {
  title: "Konnect | Life.Church",
};

export default function MediaKonnectPage() {
  return (
    <MediaSubpageView
      config={{
        category: "konnect",
        pageTitle: "Konnect",
        showSearchBar: false,
        heroStyle: "split-gray",
      }}
    />
  );
}
