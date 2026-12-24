import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ActivityDetailView } from "@/components/interactive/ActivityDetailView";
import { getActivityById } from "@/lib/interactive/server/queries";
import { getSessionUser } from "@/lib/interactive/server/session";

export const metadata: Metadata = {
  title: "Activity Details | Interactive | Jacobite Syriac Orthodox Church",
};

async function ActivityLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const numericId = Number.parseInt(id, 10);
  if (!Number.isFinite(numericId) || numericId <= 0) notFound();

  const [activity, user] = await Promise.all([
    getActivityById(numericId),
    getSessionUser("user"),
  ]);

  if (!activity) notFound();

  return <ActivityDetailView activity={activity} user={user} />;
}

export default function ActivityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <>
      <Suspense fallback={<div className="h-[76px] w-full border-b border-[#e6e0d6] bg-white" />}>
        <Header />
      </Suspense>
      <main id="main-content" className="flex-1 bg-[#f8f6f2]">
        <Suspense
          fallback={
            <div className="jsc-container py-24 text-center text-[15px] text-[#6a655e]">
              Loading activity...
            </div>
          }
        >
          <ActivityLoader params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
