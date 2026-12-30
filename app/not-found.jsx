import Link from "next/link";
import { ArrowLeft, Home, Search } from "lucide-react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import ToolsGrid from "@/components/tools-grid";

export default function NotFound() {
  return (
    <>
      <SiteHeader />

      <main className="bg-white">

        {/* 404 Hero */}
        <section className="px-5 pb-14 pt-16 sm:px-6 sm:pb-16 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">

            {/* 404 Number */}
            <div className="relative inline-block">
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-2 text-[76px] font-extrabold leading-none text-[#D24726]/10 blur-[1px] sm:text-[100px] md:text-[120px]"
              >
                404
              </span>

              <h1 className="relative text-[76px] font-extrabold leading-none tracking-[-0.05em] text-[#D24726] sm:text-[100px] md:text-[120px]">
                404
              </h1>
            </div>

            {/* Heading */}
            <h2 className="mt-7 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              Page not found
            </h2>

            {/* Description */}
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#667085] sm:text-[15px]">
              Sorry, the page you&apos;re looking for doesn&apos;t exist or may
              have been moved. Try one of our popular PDF tools below.
            </p>

            {/* Actions */}
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">

              <Link
                href="/"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#D24726] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#bd3d20] sm:w-auto"
              >
                <Home className="size-4" />
                Go to Homepage
              </Link>

              <Link
                href="/tools"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#ddd] bg-white px-5 text-sm font-semibold text-[#333] transition hover:border-[#D24726] hover:text-[#D24726] sm:w-auto"
              >
                <Search className="size-4" />
                Browse All Tools
              </Link>

            </div>

          </div>
        </section>

        {/* Popular Tools */}
        <section className="border-t border-[#eee] bg-[#fafafa]">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14">

            <div className="mb-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D24726]">
                Explore our tools
              </p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                Free PDF Tools
              </h2>

              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#667085]">
                Convert, merge, split, compress, and manage your PDF files
                with our free online tools.
              </p>
            </div>

            <ToolsGrid heading="" />

          </div>
        </section>

        {/* Bottom CTA */}
        <section className="border-t border-[#eee] bg-white">
          <div className="mx-auto max-w-4xl px-5 py-10 text-center sm:px-6 sm:py-12">

            <p className="text-sm text-[#667085]">
              Looking for something else?
            </p>

            <Link
              href="/tools"
              className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#D24726] hover:underline"
            >
              View all PDF tools
              <ArrowLeft className="size-4 rotate-180" />
            </Link>

          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}