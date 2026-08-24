"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { LayoutGrid, Menu, X } from "lucide-react";
import { navTools } from "@/lib/tools";

export function SiteHeader({ theme = { primary: "#D24726" } }) {
  const primaryColor = theme?.primary || "#D24726";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Close menu when switching to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Prevent background scroll
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 w-full border-b border-[#eee] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          {/* ================= LOGO ================= */}
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="flex shrink-0 items-center gap-3"
          >
            <span
              className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] text-white shadow-sm"
              style={{
                backgroundColor: primaryColor,
              }}
            >
              <Image
                src="/icon.png"
                alt="Free PDF Convert"
                width={34}
                height={34}
                className="size-8 rounded-lg object-contain"
                priority
              />
            </span>

            <span className="text-[18px] font-bold text-[#222]">
              Free PDF Convert
            </span>
          </Link>

          {/* ================= DESKTOP NAV ================= */}
          <nav className="hidden flex-1 items-center lg:flex">
            <Link
              href="/tools"
              className="flex items-center gap-3 px-3 py-2 text-[14px] font-semibold text-[#333] transition-colors hover:text-[#D24726]"
            >
              <LayoutGrid className="size-4" />
              <span>All Tools</span>
            </Link>

            <span className="mx-1 h-5 w-px bg-[#ddd]" />

            {navTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="px-3 py-2 text-[14px] text-[#333] transition-colors hover:text-[#D24726]"
              >
                {tool.label}
              </Link>
            ))}
          </nav>

          {/* ================= MOBILE BUTTON ================= */}
          <button
            type="button"
            aria-label={
              mobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="relative z-[70] flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-transparent p-0 text-[#222] transition-colors hover:bg-[#f5f5f5] active:bg-[#eee] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="pointer-events-none size-6" />
            ) : (
              <Menu className="pointer-events-none size-6" />
            )}
          </button>
        </div>
      </header>

      {/* ================= MOBILE MENU ================= */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            className="absolute inset-0 top-16 cursor-default border-0 bg-black/20"
          />

          {/* Menu */}
          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-16 max-h-[calc(100dvh-64px)] overflow-y-auto border-b border-[#eee] bg-white shadow-xl"
          >
            <nav className="mx-auto max-w-7xl px-4 py-3">
              {/* All Tools */}
              <Link
                href="/tools"
                onClick={closeMobileMenu}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-[15px] font-semibold text-[#333] transition-colors hover:bg-[#f7f7f7] active:bg-[#eee]"
              >
                <LayoutGrid className="size-5 shrink-0" />
                <span>All Tools</span>
              </Link>

              <div className="my-2 h-px bg-[#eee]" />

              {/* Tool Links */}
              <div className="flex flex-col">
                {navTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/${tool.slug}`}
                    onClick={closeMobileMenu}
                    className="block w-full rounded-lg px-4 py-3 text-[15px] text-[#333] transition-colors hover:bg-[#f7f7f7] active:bg-[#eee]"
                  >
                    {tool.label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}