import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  ShieldCheck,
  UserCheck,
  AlertCircle,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageThemeSync } from "@/context/theme-context";

export const metadata = {
  title: "Terms of Service — Free PDF Convert",
  description:
    "Read the Free PDF Convert Terms of Service covering PDF conversion tools, file uploads, acceptable use, service availability, and user responsibilities.",
  keywords: [
    "Free PDF Convert terms",
    "PDF converter terms of service",
    "online PDF converter terms",
    "file conversion terms",
  ],
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Service — Free PDF Convert",
    description:
      "Terms and conditions for using Free PDF Convert online PDF and file conversion tools.",
    url: "/terms",
    type: "website",
  },
};

export default function TermsPage() {
  return (
   <>
   <SiteHeader/>

    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b border-[#eee]">
        <div className="mx-auto max-w-4xl px-6 py-14 sm:py-16">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#667085] transition hover:text-[#D24726]"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
                    <PageThemeSync theme={THEME} />

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D24726]/10">
            <FileText className="size-7 text-[#D24726]" />
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl">
            Terms of Service
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#667085]">
            These Terms of Service explain the rules and conditions that apply
            when you use Free PDF Convert and its online file conversion tools.
          </p>

          <p className="mt-4 text-sm text-[#98A2B3]">
            Last updated: August 16, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <article className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
        <div className="space-y-12">

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              1. Using Free PDF Convert
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#667085]">
              Free PDF Convert provides online tools for converting,
              processing, and working with PDF documents and other supported
              file formats. By accessing or using the website, you agree to
              use the service responsibly and in accordance with these terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              2. File Uploads and Processing
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#667085]">
              You are responsible for the files you upload and for ensuring
              that you have the necessary rights or permission to process
              them. You should not upload files that contain unlawful,
              malicious, or unauthorized content.
            </p>

            <p className="mt-4 text-[15px] leading-7 text-[#667085]">
              File processing may depend on the availability and technical
              limitations of the selected conversion tool.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              3. Acceptable Use
            </h2>

            <div className="mt-5 space-y-3">
              {[
                "Do not use the service for unlawful activities.",
                "Do not attempt to interfere with or disrupt the website.",
                "Do not upload malicious files or content intended to harm our systems or other users.",
                "Do not attempt to gain unauthorized access to our services or infrastructure.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-xl border border-[#eee] bg-[#fafafa] p-4"
                >
                  <UserCheck className="mt-0.5 size-5 shrink-0 text-[#D24726]" />
                  <p className="text-sm leading-6 text-[#667085]">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              4. Service Availability
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#667085]">
              We aim to keep Free PDF Convert available and reliable, but we
              do not guarantee that every tool will always be available,
              uninterrupted, or error-free. Services may occasionally be
              changed, updated, suspended, or unavailable because of
              maintenance or technical issues.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              5. Results and Conversion Accuracy
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#667085]">
              File conversion results can vary depending on the original file,
              format, structure, fonts, images, and other technical factors.
              You should review converted files before relying on them for
              important purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              6. Intellectual Property
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#667085]">
              The Free PDF Convert website, branding, interface, software,
              and original content are protected by applicable intellectual
              property laws. You may not copy, reproduce, modify, or
              redistribute our proprietary materials without appropriate
              permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              7. Changes to These Terms
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#667085]">
              We may update these Terms of Service as the website and its
              features change. The updated version will be published on this
              page with a revised update date.
            </p>
          </section>

          <section className="rounded-2xl border border-[#eadbd6] bg-[#fffaf8] p-6">
            <div className="flex gap-4">
              <AlertCircle className="size-6 shrink-0 text-[#D24726]" />

              <div>
                <h2 className="font-semibold text-[#111827]">
                  Important
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#667085]">
                  This page provides general website terms and should be
                  reviewed and adapted to your actual business, jurisdiction,
                  data practices, and legal requirements before being treated
                  as a final legal agreement.
                </p>
              </div>
            </div>
          </section>

        </div>
      </article>

      {/* Footer CTA */}
      <section className="border-t border-[#eee] bg-[#fafafa]">
        <div className="mx-auto max-w-4xl px-6 py-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-[#111827]">
                Have questions?
              </h2>
              <p className="mt-1 text-sm text-[#667085]">
                Visit our contact page to get in touch.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#D24726] px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter/>
   
   </>
  );
}