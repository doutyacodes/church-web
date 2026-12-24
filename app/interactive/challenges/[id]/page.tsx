import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChallengeRunnerView } from "@/components/interactive/ChallengeRunnerView";
import { getChallengeDetail } from "@/lib/interactive/server/queries";
import { getSessionUser } from "@/lib/interactive/server/session";

export const metadata: Metadata = {
  title: "Challenge | Interactive | Jacobite Syriac Orthodox Church",
};

async function ChallengeLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const numericId = Number.parseInt(id, 10);
  if (!Number.isFinite(numericId) || numericId <= 0) notFound();

  const user = await getSessionUser("user");
  const detail = await getChallengeDetail(numericId, user?.id ?? null);

  if (!detail) notFound();

  return (
    <ChallengeRunnerView
      challenge={detail.challenge}
      questions={detail.questions}
      initialProgress={detail.progress}
      user={user}
    />
  );
}

export default function ChallengeDetailPage({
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
              Loading challenge...
            </div>
          }
        >
          <ChallengeLoader params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
