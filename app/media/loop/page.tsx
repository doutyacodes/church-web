import type { Metadata } from "next";
import { MediaSubpageView } from "@/components/media/MediaSubpageView";

export const metadata: Metadata = {
  title: "Loop Videos | Life.Church",
};

export default function MediaLoopPage() {
  return (
    <MediaSubpageView
      config={{
        category: "loop",
        pageTitle: "Loop Videos",
        showSearchBar: true,
        heroStyle: "split-white",
      }}
    />
  );
}
