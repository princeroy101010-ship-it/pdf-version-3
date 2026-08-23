"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LayoutGrid, Menu, X } from "lucide-react";
import { navTools } from "@/lib/tools";
import Image from "next/image";

export function SiteHeader({ theme = { primary: "#D24726" } }) {
  const primaryColor = theme?.primary || "#D24726";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu when screen becomes desktop size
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

  // Prevent background scrolling when mobile menu is open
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

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-[99999] w-full border-b border-[#eee] bg-white">
      
      {/* =========================
          HEADER BAR
      ========================== */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">

        {/* =========================
            LOGO
        ========================== */}
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="relative z-[100001] flex shrink-0 items-center gap-3"
        >
          <span
            className="inline-flex items-center justify-center rounded-[10px] text-white shadow-sm"
            style={{
              backgroundColor: primaryColor,
              width: 44,
              height: 44,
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

        {/* =========================
            DESKTOP NAVIGATION
        ========================== */}
        <nav className="hidden flex-1 items-center lg:flex">

          {/* All Tools */}
          <Link
            href="/tools"
            className="flex items-center gap-3 px-3 py-2 text-[14px] font-semibold text-[#333] transition-colors hover:text-[#D24726]"
          >
            <LayoutGrid className="size-4" />
            <span>All Tools</span>
          </Link>

          {/* Divider */}
          <span className="mx-1 h-5 w-px bg-[#ddd]" />

          {/* Tools */}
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

        {/* =========================
            MOBILE MENU BUTTON
        ========================== */}
        <button
          type="button"
          aria-label={
            mobileMenuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={mobileMenuOpen}
          onClick={() => {
            setMobileMenuOpen((current) => !current);
          }}
          className="relative z-[100001] flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent p-0 text-[#222] outline-none transition-colors hover:bg-[#f5f5f5] focus:bg-[#f5f5f5] lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="pointer-events-none size-6" />
          ) : (
            <Menu className="pointer-events-none size-6" />
          )}
        </button>
      </div>

      {/* =========================
          MOBILE MENU
      ========================== */}
      {mobileMenuOpen && (
        <>
          {/* Background overlay */}
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMobileMenu}
            className="fixed inset-0 top-16 z-[99990] cursor-default border-0 bg-black/10 lg:hidden"
          />

          {/* Menu panel */}
          <div className="absolute left-0 right-0 top-full z-[100000] border-t border-[#eee] bg-white shadow-xl lg:hidden">
            <nav className="mx-auto max-h-[calc(100vh-64px)] max-w-7xl overflow-y-auto px-4 py-3">

              {/* All Tools */}
              <Link
                href="/tools"
                onClick={closeMobileMenu}
                className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-[15px] font-semibold text-[#333] transition-colors hover:bg-[#f7f7f7] active:bg-[#eee]"
              >
                <LayoutGrid className="size-5 shrink-0" />
                <span>All Tools</span>
              </Link>

              {/* Divider */}
              <div className="my-2 h-px bg-[#eee]" />

              {/* Tool Links */}
              {navTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/${tool.slug}`}
                  onClick={closeMobileMenu}
                  className="block w-full cursor-pointer rounded-lg px-4 py-3 text-[15px] text-[#333] transition-colors hover:bg-[#f7f7f7] active:bg-[#eee]"
                >
                  {tool.label}
                </Link>
              ))}
            </nav>
          </div>
        </>
      )}
    </header>
  );
}