import type { Metadata } from "next";
import { MediaSubpageView } from "@/components/media/MediaSubpageView";

export const metadata: Metadata = {
  title: "Life.Church Stories | Life.Church",
};

export default function MediaStoriesPage() {
  return (
    <MediaSubpageView
      config={{
        category: "stories",
        pageTitle: "Stories",
        showSearchBar: true,
        heroStyle: "split-gray",
      }}
    />
  );
}
