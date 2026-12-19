import type { Metadata } from "next";
import { MediaSubpageView } from "@/components/media/MediaSubpageView";

export const metadata: Metadata = {
  title: "Switch Videos | Life.Church",
};

export default function MediaSwitchPage() {
  return (
    <MediaSubpageView
      config={{
        category: "switch",
        pageTitle: "Switch Videos",
        showSearchBar: false,
        heroStyle: "split-white",
        showInThisSeries: true,
      }}
    />
  );
}
