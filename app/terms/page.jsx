import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  ShieldCheck,
  UserCheck,
  AlertCircle,
  Server,
  Scale,
  Ban,
  RefreshCw,
  Mail,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Terms of Service — Free PDF Convert",
  description:
    "Read the Free PDF Convert Terms of Service covering PDF tools, file uploads, acceptable use, service availability, user responsibilities, and limitations.",
  keywords: [
    "Free PDF Convert terms",
    "Free PDF Convert terms of service",
    "PDF converter terms of service",
    "online PDF converter terms",
    "PDF tool terms",
    "file conversion terms",
    "PDF upload terms",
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
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service — Free PDF Convert",
    description:
      "Terms and conditions for using Free PDF Convert online PDF and file conversion tools.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />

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

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D24726]/10">
              <FileText className="size-7 text-[#D24726]" />
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl">
              Terms of Service
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-[#667085]">
              These Terms of Service explain the rules and conditions that
              apply when you use Free PDF Convert and its online PDF and file
              processing tools.
            </p>

            <p className="mt-4 text-sm text-[#98A2B3]">
              Last updated: August 24, 2026
            </p>
          </div>
        </section>

        {/* Content */}
        <article className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
          <div className="space-y-12">
            {/* 1 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                1. Acceptance of These Terms
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                By accessing or using Free PDF Convert, you agree to be bound
                by these Terms of Service and our Privacy Policy. If you do not
                agree with these terms, please do not use the website or its
                services.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                These Terms apply to the website, online PDF tools, file
                processing features, and related services provided through Free
                PDF Convert.
              </p>
            </section>

            {/* 2 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                2. Using Free PDF Convert
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Free PDF Convert provides online tools for converting,
                processing, editing, and working with PDF documents and other
                supported file formats.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                You may use the service only for lawful purposes and in
                accordance with these Terms. You are responsible for your use
                of the website and for ensuring that your use of the service
                complies with applicable laws and regulations.
              </p>
            </section>

            {/* 3 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                3. File Uploads and Processing
              </h2>

              <div className="mt-5 rounded-2xl border border-[#eee] bg-[#fafafa] p-6">
                <div className="flex gap-4">
                  <Server className="size-6 shrink-0 text-[#D24726]" />

                  <div>
                    <h3 className="font-semibold text-[#111827]">
                      Your responsibility for uploaded files
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#667085]">
                      You are responsible for files that you upload to Free PDF
                      Convert. You must have the necessary rights, permissions,
                      or lawful authority to upload, process, convert, edit,
                      or otherwise use the files.
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[#667085]">
                      You should not upload files containing unlawful,
                      malicious, fraudulent, or unauthorized content, or files
                      that you are not permitted to process.
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[#667085]">
                      File processing may depend on the availability, file
                      format, size, structure, and technical limitations of the
                      selected tool.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 4 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                4. User Content and Ownership
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                You retain your rights to files and content that you upload to
                Free PDF Convert, subject to any rights or permissions that
                apply to that content.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                You grant Free PDF Convert only the limited rights necessary to
                receive, process, convert, transmit, temporarily store, and
                return your files as required to provide the requested tool or
                service.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                We do not claim ownership of your uploaded documents merely
                because you use our PDF tools.
              </p>
            </section>

            {/* 5 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                5. Acceptable Use
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                To help protect the service and other users, you agree not to:
              </p>

              <div className="mt-5 space-y-3">
                {[
                  "Use the service for unlawful, fraudulent, or abusive activities.",
                  "Upload malicious files, malware, or content intended to harm our systems or other users.",
                  "Attempt to gain unauthorized access to our website, servers, infrastructure, APIs, or other systems.",
                  "Interfere with, disrupt, overload, or attempt to disable the service.",
                  "Use automated methods to abuse, scrape, attack, or excessively consume website resources.",
                  "Attempt to bypass security controls, usage restrictions, rate limits, or other technical protections.",
                  "Use the service to infringe the intellectual property, privacy, or other rights of another person or organization.",
                  "Use the service in a way that violates applicable laws or regulations.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-xl border border-[#eee] bg-[#fafafa] p-4"
                  >
                    <Ban className="mt-0.5 size-5 shrink-0 text-[#D24726]" />
                    <p className="text-sm leading-6 text-[#667085]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 6 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                6. Service Availability
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                We aim to keep Free PDF Convert available, secure, and
                reliable. However, we do not guarantee that the website or
                every individual tool will always be available,
                uninterrupted, secure, or error-free.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Services may occasionally be changed, updated, limited,
                suspended, or temporarily unavailable because of maintenance,
                upgrades, technical problems, security events, infrastructure
                issues, or circumstances outside our reasonable control.
              </p>
            </section>

            {/* 7 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                7. Conversion Results and Accuracy
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                PDF conversion and document-processing results may vary
                depending on the original file, format, structure, fonts,
                images, embedded content, encryption, software compatibility,
                and other technical factors.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                You are responsible for reviewing converted, edited, or
                processed files before relying on them for legal, financial,
                business, academic, professional, or other important purposes.
              </p>
            </section>

            {/* 8 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                8. Intellectual Property
              </h2>

              <div className="mt-5 flex gap-4 rounded-2xl border border-[#eee] p-6">
                <ShieldCheck className="size-6 shrink-0 text-[#D24726]" />

                <div>
                  <p className="text-[15px] leading-7 text-[#667085]">
                    The Free PDF Convert website, branding, visual design,
                    interface, software, original text, graphics, logos, and
                    other original materials are protected by applicable
                    intellectual property laws.
                  </p>

                  <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                    Except where permitted by law or expressly authorized by
                    us, you may not copy, reproduce, modify, distribute,
                    republish, reverse engineer, or commercially exploit our
                    proprietary website materials or software.
                  </p>
                </div>
              </div>
            </section>

            {/* 9 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                9. Third-Party Services and Links
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Free PDF Convert may use third-party infrastructure, hosting,
                analytics, advertising, file-processing, security, or other
                technical services to operate parts of the website.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                The website may also contain links to third-party websites or
                services. Third-party services operate under their own terms
                and privacy policies, and we do not control their content,
                availability, security, or practices.
              </p>
            </section>

            {/* 10 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                10. Privacy
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Our collection and use of information is described in our{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#D24726] hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                By using Free PDF Convert, you acknowledge that information may
                be processed as described in the Privacy Policy.
              </p>
            </section>

            {/* 11 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                11. Advertising
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Free PDF Convert may display advertisements provided by
                third-party advertising partners. Advertising content may be
                selected, delivered, measured, or personalized by third-party
                providers according to their own policies and applicable
                privacy and consent requirements.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Our use of advertising technologies and related information
                processing is described in our Privacy Policy.
              </p>
            </section>

            {/* 12 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                12. Disclaimer of Warranties
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                To the maximum extent permitted by applicable law, Free PDF
                Convert is provided on an "as is" and "as available" basis.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                We do not guarantee that the website, tools, conversions,
                results, or related services will meet every user's
                requirements, operate without interruption, or produce
                completely accurate or error-free results.
              </p>
            </section>

            {/* 13 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                13. Limitation of Liability
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                To the maximum extent permitted by applicable law, Free PDF
                Convert and its operators, service providers, and affiliates
                will not be liable for indirect, incidental, special,
                consequential, or similar damages arising from or related to
                your use of the website or its services.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                This includes, where permitted by law, loss of data, business
                interruption, loss of profits, or loss resulting from reliance
                on a converted, processed, uploaded, or downloaded file.
              </p>
            </section>

            {/* 14 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                14. Indemnification
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                To the extent permitted by applicable law, you agree to be
                responsible for claims, losses, liabilities, damages, and
                reasonable expenses arising from your unlawful use of the
                service, violation of these Terms, or infringement of another
                person's rights through content or files you submit to the
                service.
              </p>
            </section>

            {/* 15 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                15. Suspension or Termination
              </h2>

              <div className="mt-5 flex gap-4 rounded-2xl border border-[#eee] bg-[#fafafa] p-6">
                <AlertCircle className="size-6 shrink-0 text-[#D24726]" />

                <div>
                  <p className="text-[15px] leading-7 text-[#667085]">
                    We may limit, suspend, or terminate access to Free PDF
                    Convert where reasonably necessary to protect the service,
                    users, infrastructure, or third parties, including in
                    response to abuse, security threats, unlawful activity, or
                    violations of these Terms.
                  </p>

                  <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                    We may also modify or discontinue individual tools or
                    features as the website develops.
                  </p>
                </div>
              </div>
            </section>

            {/* 16 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                16. Changes to These Terms
              </h2>

              <div className="mt-5 flex gap-4">
                <RefreshCw className="size-6 shrink-0 text-[#D24726]" />

                <div>
                  <p className="text-[15px] leading-7 text-[#667085]">
                    We may update these Terms of Service when our website,
                    services, features, legal requirements, or business
                    practices change.
                  </p>

                  <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                    The updated version will be published on this page with a
                    revised "Last updated" date. Your continued use of the
                    website after an update may constitute acceptance of the
                    revised Terms to the extent permitted by applicable law.
                  </p>
                </div>
              </div>
            </section>

            {/* 17 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                17. General Terms
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                If any provision of these Terms is determined to be
                unenforceable or invalid under applicable law, the remaining
                provisions will continue to apply to the extent permitted by
                law.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                These Terms do not create an employment, partnership, agency,
                or joint-venture relationship between you and Free PDF Convert.
              </p>
            </section>

            {/* 18 */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                18. Contact Us
              </h2>

              <div className="mt-5 flex gap-4 rounded-2xl border border-[#eee] bg-[#fafafa] p-6">
                <Mail className="size-6 shrink-0 text-[#D24726]" />

                <div>
                  <p className="text-[15px] leading-7 text-[#667085]">
                    If you have questions about these Terms of Service, your
                    use of Free PDF Convert, or our services, please contact us
                    through our Contact page.
                  </p>

                  <Link
                    href="/contact"
                    className="mt-4 inline-flex font-semibold text-[#D24726] hover:underline"
                  >
                    Contact Free PDF Convert
                  </Link>
                </div>
              </div>
            </section>

            {/* Legal notice */}
            <section className="rounded-2xl border border-[#eadbd6] bg-[#fffaf8] p-6">
              <div className="flex gap-4">
                <Scale className="size-6 shrink-0 text-[#D24726]" />

                <div>
                  <h2 className="font-semibold text-[#111827]">
                    Important legal information
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#667085]">
                    These Terms should accurately reflect the services,
                    features, business practices, and applicable legal
                    requirements of Free PDF Convert. If your business
                    structure, jurisdiction, payment features, or services
                    change, review and update these Terms accordingly.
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
                  Have questions about our terms?
                </h2>

                <p className="mt-1 text-sm text-[#667085]">
                  Visit our contact page to get in touch with Free PDF Convert.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#D24726] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
