import type { Metadata } from "next";
import { MediaSubpageView } from "@/components/media/MediaSubpageView";

export const metadata: Metadata = {
  title: "LifeGroups Videos | Life.Church",
};

export default function MediaLifeGroupsPage() {
  return (
    <MediaSubpageView
      config={{
        category: "lifegroups",
        pageTitle: "LifeGroups Videos",
        showSearchBar: false,
        heroStyle: "split-white",
        showInThisSeries: true,
      }}
    />
  );
}
