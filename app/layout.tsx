import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import { PreviewToastProvider } from "@/components/PreviewToastContext";
import { AuthProvider } from "@/components/AuthContext";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "900"],
  variable: "--font-proxima-like",
  display: "swap",
});

export const metadata: Metadata = {
  title: "You’re Welcome Here | Life.Church",
  description:
    "God created you on purpose for a purpose. At Life.Church, we want to help you become the person He created you to be.",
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
          <AuthProvider>{children}</AuthProvider>
        </PreviewToastProvider>
      </body>
    </html>
  );
}
