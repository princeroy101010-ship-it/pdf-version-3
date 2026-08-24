import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  FileText,
  Github,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { tools } from "@/lib/tools";

const columns = [
  {
    title: "Sample Files",
    links: [
      { label: "All Sample Files", to: "/sample-files" },
      { label: "Mobi Files", to: "/sample-files/mobi" },
      { label: "Iwork Files", to: "/sample-files/numbers" },
    ],
  },
  {
    title: "Popular tools",
    links: tools
      .slice(10, 13)
      .map((t) => ({
        label: t.name,
        to: `/${t.slug}`,
      })),
  },
  {
    title: "Developers",
    links: [
      { label: "API", to: "/api" },
      { label: "Documentation", to: "/docs" },
      { label: "System Status", to: "/status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms of Service", to: "/terms" },
      { label: "Contact Us", to: "/contact" },
      { label: "About Us", to: "/about-us" },
    ],
  },
];

export function SiteFooter({theme}) {
    const primaryColor = theme?.primary || "#D24726";

  return (
    <footer className="border-t border-[#eaeaea] bg-white">

      {/* Main footer */}
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-6 lg:py-16">

        <div className="grid gap-12 lg:grid-cols-[1.6fr_repeat(4,1fr)]">

          {/* Brand */}
          <div className="max-w-sm">

            <Link
              href="/"
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-[10px]  shadow-sm" style={{backgroundColor:primaryColor}}>
                <Image
                  src="/icon.png"
                  alt="Free PDF Convert"
                  width={34}
                  height={34}
                  className="h-8 w-8 rounded-lg object-contain"
                />
              </span>

              <span className="text-[18px] font-bold tracking-tight text-[#222]">
                Free PDF Convert
              </span>
            </Link>

            <p className="mt-5 text-[14px] leading-6 text-[#667085]">
              Simple and powerful online tools to convert, compress, merge,
              split, and process your PDF files and documents.
            </p>

            {/* Contact */}
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-[#333] transition-colors hover:text-[#D24726]"
            >
              <Mail className="size-4" />
              Contact Support
              <ArrowUpRight className="size-3.5" />
            </Link>

          </div>

          {/* Navigation columns */}
          {columns.map((column) => (
            <div key={column.title}>

              <h3 className="text-[14px] font-bold text-[#222]">
                {column.title}
              </h3>

              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>

                    <Link
                      href={link.to}
                      className="group inline-flex items-center text-[14px] text-[#667085] transition-colors hover:text-[#D24726]"
                    >
                      <span>{link.label}</span>

                      {column.title === "Developers" &&
                        link.label === "API" && (
                          <span className="ml-2 rounded-full bg-[#D24726]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#D24726]">
                            Soon
                          </span>
                        )}
                    </Link>

                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

        {/* Bottom feature row */}
        <div className="mt-14 grid gap-4 border-t  border-[#eee] pt-8 sm:grid-cols-3">

          {/* Files */}
          <div className="flex items-center gap-3 rounded-xl border border-[#eee] bg-[#fafafa] px-4 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D24726]/10">
              <FileText className="size-5 text-[#D24726]" />
            </div>

            <div>
              <p className="text-[13px] font-semibold text-[#222]">
                PDF & File Tools
              </p>

              <p className="mt-0.5 text-[12px] text-[#667085]">
                Convert and manage your files online
              </p>
            </div>
          </div>

          {/* Security */}
          <div className="flex items-center gap-3 rounded-xl border border-[#eee] bg-[#fafafa] px-4 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D24726]/10">
              <ShieldCheck className="size-5 text-[#D24726]" />
            </div>

            <div>
              <p className="text-[13px] font-semibold text-[#222]">
                Privacy Focused
              </p>

              <p className="mt-0.5 text-[12px] text-[#667085]">
                Built with secure file processing in mind
              </p>
            </div>
          </div>

          {/* Status */}
          <Link
            href="/status"
            className="group flex items-center gap-3 rounded-xl border border-[#eee] bg-[#fafafa] px-4 py-4 transition hover:border-[#D24726]/30"
          >
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D24726]/10">
              <span className="absolute h-2.5 w-2.5 rounded-full bg-[#D24726]" />
            </div>

            <div>
              <p className="text-[13px] font-semibold text-[#222]">
                System Status
              </p>

              <p className="mt-0.5 text-[12px] text-[#667085] group-hover:text-[#D24726]">
                Check service availability
              </p>
            </div>
          </Link>

        </div>

      </div>

      {/* Copyright bar */}
      <div className="border-t border-[#eee] bg-[#faf6f6]">

        <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-5 py-6 sm:px-6 md:flex-row md:items-center md:justify-between">

          <p className="text-[13px] text-[#98A2B3]">
            © {new Date().getFullYear()} Free PDF Convert. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">

            <Link
              href="/privacy-policy"
              className="text-[13px] text-[#667085] transition hover:text-[#D24726]"
            >
              Privacy
            </Link>

            <Link
              href="/terms"
              className="text-[13px] text-[#667085] transition hover:text-[#D24726]"
            >
              Terms
            </Link>

            <Link
              href="/contact"
              className="text-[13px] text-[#667085] transition hover:text-[#D24726]"
            >
              Contact
            </Link>

            <Link
              href="/docs"
              className="text-[13px] text-[#667085] transition hover:text-[#D24726]"
            >
              Docs
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}