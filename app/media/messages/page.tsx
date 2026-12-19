import type { Metadata } from "next";
import { MediaSubpageView } from "@/components/media/MediaSubpageView";

export const metadata: Metadata = {
  title: "Life.Church Messages | Life.Church",
};

export default function MediaMessagesPage() {
  return (
    <MediaSubpageView
      config={{
        category: "messages",
        pageTitle: "Message Series",
        showSearchBar: true,
        heroStyle: "split-white",
        showInThisSeries: true,
      }}
    />
  );
}
