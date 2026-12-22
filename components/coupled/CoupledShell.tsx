"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Heart,
  HeartHandshake,
  LayoutDashboard,
  MessageCircle,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/components/AuthContext";

interface CoupledShellProps {
  children: React.ReactNode;
}

export function CoupledShell({ children }: CoupledShellProps) {
  const pathname = usePathname();
  const { user, unreadNotifications } = useAuth();

  const navLinks = [
    { href: "/coupled", label: "Matrimony Home", icon: HeartHandshake, exact: true },
    { href: "/coupled/browse", label: "Browse Profiles", icon: Search, exact: false },
    {
      href: "/coupled/dashboard",
      label: "My Dashboard",
      icon: LayoutDashboard,
      exact: false,
      badge: unreadNotifications,
    },
    { href: "/coupled/messages", label: "Messages", icon: MessageCircle, exact: false },
    ...(user?.role === "admin"
      ? [{ href: "/coupled/admin", label: "Admin Panel", icon: ShieldCheck, exact: false }]
      : []),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f7f7]">
      <Header />

      {/* Qoupled Sub-Navigation Bar */}
      <div className="bg-white border-y border-[#e5e5e5] sticky top-0 z-40 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
        <div className="lc-container py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/coupled"
              className="inline-flex items-center gap-2.5 group"
            >
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#dc2626] to-[#991b1b] text-white flex items-center justify-center shadow-sm">
                <Heart className="w-4 h-4 fill-current" />
              </span>
              <div>
                <span className="text-[17px] font-black tracking-tight text-[#191a18] group-hover:text-[#b91c1c] transition-colors">
                  QOUPLED
                </span>
                <span className="hidden sm:inline-block ml-2 text-[12px] font-semibold uppercase tracking-wider text-[#b91c1c] bg-[#fef2f2] px-2 py-0.5 rounded-full">
                  Christian Matrimony
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-2 lg:hidden">
              {user ? (
                <Link
                  href="/coupled/dashboard?tab=notifications"
                  className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#f6f6f6] text-[#404041] hover:text-[#b91c1c]"
                  aria-label="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#b91c1c] text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadNotifications}
                    </span>
                  )}
                </Link>
              ) : (
                <Link
                  href="/login?redirect=/coupled"
                  className="px-3.5 py-1.5 rounded-full bg-[#b91c1c] text-white text-[12px] font-bold"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>

          <nav
            aria-label="Qoupled matrimony navigation"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
          >
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-[#b91c1c] text-white shadow-sm"
                      : "text-[#404041] hover:bg-[#fef2f2] hover:text-[#b91c1c]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                  {item.badge && item.badge > 0 ? (
                    <span
                      className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                        isActive
                          ? "bg-white text-[#b91c1c]"
                          : "bg-[#b91c1c] text-white"
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
}
