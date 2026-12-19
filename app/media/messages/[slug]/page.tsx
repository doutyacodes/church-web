import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  MEDIA_SERIES_CATALOG,
  getSeriesBySlug,
} from "@/lib/media-catalog";
import { SeriesPlayerView } from "@/components/media/SeriesPlayerView";

export function generateStaticParams() {
  return MEDIA_SERIES_CATALOG.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);
  return {
    title: `${series.title} | Media | Life.Church`,
  };
}

export default async function MediaSeriesDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);

  return (
    <Suspense fallback={null}>
      <SeriesPlayerView series={series} />
    </Suspense>
  );
}
