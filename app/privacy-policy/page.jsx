import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  Lock,
  Database,
  Cookie,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageThemeSync } from "@/context/theme-context";

export const metadata = {
  title: "Privacy Policy — Free PDF Convert",
  description:
    "Learn how Free PDF Convert handles uploaded files, personal information, cookies, analytics, and privacy when you use our online PDF tools.",
  keywords: [
    "Free PDF Convert privacy policy",
    "PDF converter privacy policy",
    "online PDF converter privacy",
    "file upload privacy",
    "PDF tools privacy",
  ],
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy — Free PDF Convert",
    description:
      "Learn how Free PDF Convert handles files, information, cookies, and privacy.",
    url: "/privacy",
    type: "website",
  },
};

export default function PrivacyPage() {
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
            <ShieldCheck className="size-7 text-[#D24726]" />
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#667085]">
            This Privacy Policy explains how Free PDF Convert handles
            information when you use our online PDF conversion and file
            processing tools.
          </p>

          <p className="mt-4 text-sm text-[#98A2B3]">
            Last updated: August 16, 2026
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
        <div className="space-y-12">

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              1. Information We May Process
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#667085]">
              Depending on how you use Free PDF Convert, information may
              include technical information about your browser and device,
              information needed to operate the website, and files that you
              choose to upload for processing.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              2. Uploaded Files
            </h2>

            <div className="mt-5 rounded-2xl border border-[#eee] bg-[#fafafa] p-6">
              <div className="flex gap-4">
                <Database className="size-6 shrink-0 text-[#D24726]" />

                <div>
                  <h3 className="font-semibold text-[#111827]">
                    File processing
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#667085]">
                    Files you upload may need to be temporarily processed by
                    our systems to provide the requested conversion or PDF
                    operation. Actual storage and deletion periods depend on
                    the technical implementation of the relevant service.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              3. How We Use Information
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#667085]">
              Information may be used to operate and maintain Free PDF
              Convert, process requested files, improve reliability, prevent
              abuse, troubleshoot technical problems, and communicate with
              users when necessary.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              4. Cookies and Similar Technologies
            </h2>

            <div className="mt-5 flex gap-4 rounded-2xl border border-[#eee] p-6">
              <Cookie className="size-6 shrink-0 text-[#D24726]" />

              <p className="text-[15px] leading-7 text-[#667085]">
                Free PDF Convert may use cookies or similar technologies for
                essential website functionality, preferences, analytics, or
                other services that are actually enabled on the website.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              5. Analytics and Service Providers
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#667085]">
              We may use third-party infrastructure or service providers to
              operate parts of the website, process files, provide hosting,
              monitor performance, or understand website usage. Such services
              should only receive information necessary for their respective
              functions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              6. Data Security
            </h2>

            <div className="mt-5 flex gap-4 rounded-2xl border border-[#eee] bg-[#fafafa] p-6">
              <Lock className="size-6 shrink-0 text-[#D24726]" />

              <div>
                <h3 className="font-semibold text-[#111827]">
                  Protecting your information
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#667085]">
                  We take reasonable technical and organizational measures
                  appropriate to the service to protect information against
                  unauthorized access, misuse, alteration, or loss.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              7. Third-Party Links
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#667085]">
              Free PDF Convert may contain links to third-party websites or
              services. We are not responsible for the privacy practices or
              content of websites that we do not operate.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111827]">
              8. Changes to This Privacy Policy
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#667085]">
              We may update this Privacy Policy when our services, technology,
              or data practices change. Updates will be published on this page
              with a new revision date.
            </p>
          </section>

          <section className="rounded-2xl border border-[#eadbd6] bg-[#fffaf8] p-6">
            <h2 className="font-semibold text-[#111827]">
              Important privacy note
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#667085]">
              Before publishing this policy as your final legal privacy
              statement, make sure it accurately describes your actual
              hosting, storage, database, analytics, cookies, file deletion,
              payment, and third-party services.
            </p>
          </section>

        </div>
      </article>

      <section className="border-t border-[#eee] bg-[#fafafa]">
        <div className="mx-auto max-w-4xl px-6 py-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-[#111827]">
                Questions about privacy?
              </h2>
              <p className="mt-1 text-sm text-[#667085]">
                Contact us if you need help understanding our privacy practices.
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