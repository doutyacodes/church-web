import type { Metadata } from "next";
import { MediaSubpageView } from "@/components/media/MediaSubpageView";

export const metadata: Metadata = {
  title: "Early Childhood | Life.Church",
};

export default function MediaEarlyChildhoodPage() {
  return (
    <MediaSubpageView
      config={{
        category: "early-childhood",
        pageTitle: "Early Childhood",
        showSearchBar: true,
        heroStyle: "theater",
      }}
    />
  );
}
