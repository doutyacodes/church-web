import type { Metadata } from "next";
import { getAllCampusDetails, getCampusBySlug } from "@/lib/locations";
import { CampusDetailView } from "@/components/locations/CampusDetailView";

export function generateStaticParams() {
  return getAllCampusDetails().map((item) => ({ slug: item.campus.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const info = getCampusBySlug(slug);
  return {
    title: `Life.Church ${info.campus.name}, ${info.abbr} | Life.Church`,
  };
}

export default async function CampusDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const info = getCampusBySlug(slug);
  return <CampusDetailView info={info} />;
}
