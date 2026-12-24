import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { KeekuActivityCard } from "@/components/interactive/KeekuActivityCard";
import { getActiveActivities } from "@/lib/interactive/server/queries";

export const metadata: Metadata = {
  title: "All Activities | Interactive | Jacobite Syriac Orthodox Church",
};

async function AllActivitiesLoader() {
  await connection();
  const activities = await getActiveActivities();
  return (
    <div className="bg-[#f8f6f2] py-10 sm:py-14">
      <div className="jsc-container">
        <Link
          href="/interactive"
          className="text-[14px] font-semibold text-[#7d1422] hover:underline"
        >
          Back to Interactive
        </Link>
        <h1 className="mt-4 text-[30px] font-bold tracking-[-0.02em] text-[#181716] sm:text-[40px]">
          All Activities
        </h1>
        <p className="mt-2 max-w-[580px] text-[15.5px] text-[#55524d]">
          Explore all upcoming church field trips, pilgrimages, leadership
          retreats, and heritage events open to everyone.
        </p>

        {activities.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#e3dcd0] bg-white p-8 text-[15px] text-[#55524d]">
            No activities are currently scheduled.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((a) => (
              <KeekuActivityCard key={a.id} activity={a} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AllActivitiesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-[#f8f6f2]">
        <Suspense
          fallback={
            <div className="jsc-container py-24 text-center text-[15px] text-[#6a655e]">
              Loading activities...
            </div>
          }
        >
          <AllActivitiesLoader />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
