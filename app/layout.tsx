import type { Metadata } from "next";
import { Suspense } from "react";
import { Figtree } from "next/font/google";
import "./globals.css";
import { PreviewToastProvider } from "@/components/PreviewToastContext";
import { ScrollToTop } from "@/components/ScrollToTop";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "900"],
  variable: "--font-proxima-like",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jacobite Syriac Orthodox Church | Ancient Faith. Living Tradition.",
  description:
    "Under the Holy Apostolic See of Antioch and All the East. Rooted in the faith planted in India by St. Thomas the Apostle in AD 52.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white text-[#404041]">
        <PreviewToastProvider>
          <Suspense fallback={null}>
            <ScrollToTop />
          </Suspense>
          {children}
        </PreviewToastProvider>
      </body>
    </html>
  );
}
