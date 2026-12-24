import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AllChallengesView } from "@/components/interactive/AllChallengesView";
import { getActiveChallenges } from "@/lib/interactive/server/queries";
import { getSessionUser } from "@/lib/interactive/server/session";

export const metadata: Metadata = {
  title: "All Challenges | Interactive | Jacobite Syriac Orthodox Church",
};

async function AllChallengesLoader() {
  await connection();
  const user = await getSessionUser("user");
  const challenges = await getActiveChallenges({ userId: user?.id ?? null });
  return (
    <AllChallengesView
      challenges={challenges}
      initialGroup={user?.ageGroup ?? "all"}
    />
  );
}

export default function AllChallengesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-[#f8f6f2]">
        <Suspense
          fallback={
            <div className="jsc-container py-24 text-center text-[15px] text-[#6a655e]">
              Loading challenges...
            </div>
          }
        >
          <AllChallengesLoader />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
