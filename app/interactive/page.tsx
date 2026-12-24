import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InteractiveHubView } from "@/components/interactive/InteractiveHubView";
import {
  getActiveActivities,
  getActiveChallenges,
  getActiveHeroSlides,
  getUserPointsSummary,
} from "@/lib/interactive/server/queries";
import { getSessionUser } from "@/lib/interactive/server/session";

export const metadata: Metadata = {
  title: "Interactive | Jacobite Syriac Orthodox Church",
  description:
    "Parish activities, field trips, pilgrimages, and Kids & Youth challenges including quizzes, location check-ins, step counters, and photo missions.",
};

async function InteractiveHubLoader() {
  await connection();
  const user = await getSessionUser("user");
  const [slides, activities, challenges, summary] = await Promise.all([
    getActiveHeroSlides(),
    getActiveActivities(),
    getActiveChallenges({ userId: user?.id ?? null }),
    user
      ? getUserPointsSummary(user.id)
      : Promise.resolve({
          totalPoints: 0,
          completedCount: 0,
          registrationsCount: 0,
        }),
  ]);

  return (
    <InteractiveHubView
      slides={slides}
      activities={activities}
      challenges={challenges}
      user={user}
      summary={summary}
    />
  );
}

export default function InteractivePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-[#f8f6f2]">
        <Suspense
          fallback={
            <div className="jsc-container py-24 text-center text-[15px] text-[#6a655e]">
              Loading Interactive...
            </div>
          }
        >
          <InteractiveHubLoader />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
