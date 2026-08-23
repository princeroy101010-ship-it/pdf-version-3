"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  User,
  Settings,
  Files,
  History,
  CreditCard,
  Bell,
  Code,
  Loader2,
  LogOut,
  Repeat,
  BarChart3,
  Shield,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { SiteHeader } from "@/components/site-header";

const SIDEBAR_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/profile", label: "Profile", icon: User },
  { href: "/dashboard/files", label: "My Files", icon: Files },
  { href: "/dashboard/conversions", label: "Conversions", icon: Repeat },
  { href: "/dashboard/history", label: "History", icon: History },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/subscription", label: "Subscription", icon: CreditCard },
  { href: "/dashboard/payments", label: "Payments", icon: CreditCard },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/developer", label: "Developer API", icon: Code },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
  { href: "/dashboard/admin", label: "Admin", icon: Shield, adminOnly: true },
];

export default function DashboardLayout({ children }) {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f8f8]">
      <SiteHeader />
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 gap-6 px-5 py-6">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 md:block">
          <div className="sticky top-[76px] rounded-xl border border-[#e5e5e5] bg-white p-4">
            <div className="mb-4 flex items-center gap-3 border-b border-[#e5e5e5] pb-4">
              <span className="flex size-10 items-center justify-center rounded-full bg-[#D24726] text-[15px] font-bold text-white">
                {(user?.first_name?.[0] || user?.email?.[0] || "G").toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-[#1a1a1a]">
                  {user?.first_name
                    ? `${user.first_name} ${user.last_name || ""}`.trim()
                    : user?.email}
                </p>
                <p className="truncate text-[12px] text-[#888]">{user?.email}</p>
              </div>
            </div>
            <nav className="space-y-0.5">
              {SIDEBAR_ITEMS.filter(
                (item) =>
                  !item.adminOnly ||
                  user?.is_staff ||
                  user?.is_superuser ||
                  user?.role === "admin" ||
                  user?.role === "staff",
              ).map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors ${
                      active ? "bg-[#FDF0EC] text-[#D24726]" : "text-[#333] hover:bg-[#f5f5f5]"
                    }`}
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <Link
              href="/"
              className="mt-4 flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[14px] font-medium text-[#666] transition-colors hover:bg-[#f5f5f5]"
            >
              <LayoutDashboard className="size-4" />
              Back to Tools
            </Link>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
