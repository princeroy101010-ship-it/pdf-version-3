import Link from "next/link";
import { ArrowLeft, Activity } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageThemeSync } from "@/context/theme-context";

export const metadata = {
  title: "System Status — Free PDF Convert",
  description:
    "Check the current status of Free PDF Convert services and systems.",
};

export default function StatusPage() {
  return (
    <>
    <SiteHeader/>
                        <PageThemeSync theme={THEME} />
    
  <main className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-white px-6">
      <div className="w-full max-w-xl text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D24726]/10">
          <Activity className="size-7 text-[#D24726]" />
        </div>

        <h1 className="mt-7 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
          We&apos;re working on Status
        </h1>

        <p className="mx-auto mt-4 max-w-md text-[15px] leading-7 text-[#718096]">
          Our system status page is currently under development. We&apos;re
          working on real-time service monitoring and will have it available
          soon.
        </p>

        <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-[#eee] bg-[#fafafa] px-4 py-2 text-sm font-medium text-[#555]">
          <span className="h-2 w-2 rounded-full bg-[#D24726]" />
          Status page under development
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#D24726] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
        </div>

      </div>
    </main>
    <SiteFooter/>
    
    
    </>
  
  );
}