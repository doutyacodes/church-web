import type { Metadata } from "next";
import { MediaSubpageView } from "@/components/media/MediaSubpageView";

export const metadata: Metadata = {
  title: "Crosstown | Life.Church",
};

export default function MediaCrosstownPage() {
  return (
    <MediaSubpageView
      config={{
        category: "crosstown",
        pageTitle: "Crosstown",
        showSearchBar: false,
        heroStyle: "split-gray",
      }}
    />
  );
}
