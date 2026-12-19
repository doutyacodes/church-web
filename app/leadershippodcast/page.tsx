import type { Metadata } from "next";
import { LeadershipPodcastView } from "@/components/media/LeadershipPodcastView";

export const metadata: Metadata = {
  title: "Craig Groeschel Leadership Podcast | Life.Church",
};

export default function LeadershipPodcastPage() {
  return <LeadershipPodcastView />;
}
