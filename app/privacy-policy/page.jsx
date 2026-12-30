import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  Lock,
  Database,
  Cookie,
  Megaphone,
  Server,
  UserCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Privacy Policy — Free PDF Convert",
  description:
    "Learn how Free PDF Convert handles uploaded files, personal information, cookies, analytics, advertising, and privacy when you use our online PDF tools.",
  keywords: [
    "Free PDF Convert privacy policy",
    "PDF converter privacy policy",
    "online PDF converter privacy",
    "file upload privacy",
    "PDF tools privacy",
    "PDF file security",
    "Google AdSense privacy",
  ],
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy — Free PDF Convert",
    description:
      "Learn how Free PDF Convert handles uploaded files, information, cookies, analytics, advertising, and privacy.",
    url: "/privacy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — Free PDF Convert",
    description:
      "Learn how Free PDF Convert handles files, cookies, analytics, advertising, and privacy.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPage() {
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
              Last updated: August 24, 2026
            </p>
          </div>
        </section>

        <article className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
          <div className="space-y-12">
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                1. Introduction
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Free PDF Convert provides online tools for converting,
                processing, editing, and working with PDF documents. This
                Privacy Policy explains what information may be processed when
                you visit or use our website and how that information may be
                used to operate, maintain, secure, and improve our services.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                By using Free PDF Convert, you acknowledge that information may
                be processed as described in this Privacy Policy.
              </p>
            </section>

            {/* Information */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                2. Information We May Process
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Depending on how you use Free PDF Convert, we may process
                information necessary to provide and operate the website and
                its tools.
              </p>

              <div className="mt-5 rounded-2xl border border-[#eee] bg-[#fafafa] p-6">
                <div className="flex gap-4">
                  <UserCheck className="size-6 shrink-0 text-[#D24726]" />

                  <div>
                    <h3 className="font-semibold text-[#111827]">
                      Examples of information
                    </h3>

                    <ul className="mt-3 space-y-2 text-sm leading-6 text-[#667085]">
                      <li>
                        • Information you voluntarily provide when contacting
                        us.
                      </li>
                      <li>
                        • PDF or other files that you choose to upload for
                        processing.
                      </li>
                      <li>
                        • Browser and device information required to operate
                        the website.
                      </li>
                      <li>
                        • IP address and other technical information that may
                        be automatically transmitted when you access the
                        website.
                      </li>
                      <li>
                        • Information about how the website and its tools are
                        used, where analytics or similar technologies are
                        enabled.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Uploaded files */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                3. Uploaded Files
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
                      our systems or service providers in order to provide the
                      PDF operation you requested.
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[#667085]">
                      The storage and deletion period for uploaded files may
                      depend on the specific tool, processing workflow, and
                      technical infrastructure used to provide that service.
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[#667085]">
                      Users should avoid uploading documents containing highly
                      sensitive or confidential information unless they are
                      comfortable with the processing required to provide the
                      requested service.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* How information is used */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                4. How We Use Information
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Information may be used for purposes such as:
              </p>

              <ul className="mt-4 space-y-3 text-[15px] leading-7 text-[#667085]">
                <li>
                  • Providing and operating Free PDF Convert and its PDF tools.
                </li>
                <li>
                  • Processing files and completing operations requested by
                  users.
                </li>
                <li>
                  • Maintaining website performance, reliability, and
                  functionality.
                </li>
                <li>
                  • Detecting, preventing, and addressing abuse, fraud, or
                  security issues.
                </li>
                <li>
                  • Diagnosing technical problems and improving our services.
                </li>
                <li>
                  • Responding to communications and support requests.
                </li>
                <li>
                  • Understanding website usage where analytics technologies
                  are enabled.
                </li>
                <li>
                  • Supporting advertising and measurement where advertising
                  services are enabled.
                </li>
              </ul>
            </section>

            {/* Cookies */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                5. Cookies and Similar Technologies
              </h2>

              <div className="mt-5 flex gap-4 rounded-2xl border border-[#eee] p-6">
                <Cookie className="size-6 shrink-0 text-[#D24726]" />

                <div>
                  <p className="text-[15px] leading-7 text-[#667085]">
                    Free PDF Convert may use cookies, local storage, pixels,
                    web beacons, and similar technologies for essential website
                    functionality, preferences, analytics, security, and
                    advertising where those services are enabled.
                  </p>

                  <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                    These technologies may allow us or third-party service
                    providers to recognize a browser or device, remember
                    preferences, understand website usage, measure
                    advertisements, or provide relevant services.
                  </p>
                </div>
              </div>
            </section>

            {/* Advertising / AdSense */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                6. Advertising and Google AdSense
              </h2>

              <div className="mt-5 rounded-2xl border border-[#eee] bg-[#fafafa] p-6">
                <div className="flex gap-4">
                  <Megaphone className="size-6 shrink-0 text-[#D24726]" />

                  <div>
                    <h3 className="font-semibold text-[#111827]">
                      Advertising services
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#667085]">
                      If advertising is displayed on Free PDF Convert, we may
                      use Google AdSense and other advertising partners to
                      provide, measure, and support advertisements.
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[#667085]">
                      Google and its advertising partners may use cookies, web
                      beacons, IP addresses, or similar technologies to collect
                      information about visits to this website and other
                      websites or services. These technologies may be used to
                      serve, measure, limit, or personalize advertisements
                      where permitted by applicable settings and laws.
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[#667085]">
                      Third-party vendors, including Google, may place and read
                      cookies on a user's browser or use web beacons or similar
                      technologies when advertising services are enabled on
                      this website.
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[#667085]">
                      Advertising preferences and personalization controls may
                      be available through the relevant advertising provider's
                      settings.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Analytics */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                7. Analytics and Service Providers
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                We may use third-party infrastructure and service providers to
                operate parts of the website, provide hosting, process files,
                monitor performance, maintain security, analyze website usage,
                or provide other technical services.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Third-party providers may process information on our behalf
                where necessary to provide their respective services. The
                specific providers and technologies used by Free PDF Convert
                may change as our website and services develop.
              </p>
            </section>

            {/* IP and technical data */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                8. Technical and Usage Information
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                When you access Free PDF Convert, certain technical information
                may be automatically provided by your browser or device. This
                may include information such as your IP address, browser type,
                device information, operating system, referral information,
                approximate location derived from an IP address, and website
                usage information.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                This information may be used for website functionality,
                security, troubleshooting, performance monitoring, analytics,
                and other legitimate operational purposes.
              </p>
            </section>

            {/* Data security */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                9. Data Security
              </h2>

              <div className="mt-5 flex gap-4 rounded-2xl border border-[#eee] bg-[#fafafa] p-6">
                <Lock className="size-6 shrink-0 text-[#D24726]" />

                <div>
                  <h3 className="font-semibold text-[#111827]">
                    Protecting information
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#667085]">
                    We take reasonable technical and organizational measures
                    appropriate to the service to help protect information
                    against unauthorized access, misuse, alteration, or loss.
                  </p>

                  <p className="mt-3 text-sm leading-6 text-[#667085]">
                    However, no internet transmission, website, or electronic
                    storage system can be guaranteed to be completely secure.
                  </p>
                </div>
              </div>
            </section>

            {/* Sharing */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                10. When Information May Be Shared
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Information may be shared with service providers when
                necessary to operate the website, process files, provide
                hosting, maintain security, analyze usage, provide
                advertising services, or perform other functions required to
                provide Free PDF Convert.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Information may also be disclosed when required to comply with
                applicable law, legal processes, enforce applicable terms, or
                protect the rights, security, and property of Free PDF Convert,
                our users, or others.
              </p>
            </section>

            {/* Third party links */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                11. Third-Party Links
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Free PDF Convert may contain links to third-party websites,
                services, or resources. We do not control third-party websites
                and are not responsible for their content, security, or privacy
                practices.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                We recommend reviewing the privacy policies of third-party
                websites before providing them with personal information.
              </p>
            </section>

            {/* User choices */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                12. Your Choices and Privacy Preferences
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Depending on your location and applicable law, you may have
                rights or choices concerning cookies, personalized
                advertising, analytics, and certain personal information.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                You can also control certain cookie and browser preferences
                through your browser settings. Where applicable, advertising
                and consent tools provided on the website may allow you to
                manage relevant privacy preferences.
              </p>
            </section>

            {/* Children */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                13. Children's Privacy
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Free PDF Convert is intended to provide general online PDF
                tools and is not designed to knowingly collect personal
                information from children. If you believe that a child has
                provided personal information through the website, please
                contact us so that the matter can be reviewed and addressed
                where appropriate.
              </p>
            </section>

            {/* Changes */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                14. Changes to This Privacy Policy
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                We may update this Privacy Policy when our services,
                technologies, legal requirements, or data practices change.
                Updates will be published on this page with a revised "Last
                updated" date.
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 className="text-2xl font-bold text-[#111827]">
                15. Contact Us
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                If you have questions about this Privacy Policy, our privacy
                practices, or how information is handled when using Free PDF
                Convert, please contact us through our Contact page.
              </p>
            </section>

            {/* Important note */}
            <section className="rounded-2xl border border-[#eadbd6] bg-[#fffaf8] p-6">
              <h2 className="font-semibold text-[#111827]">
                Important information
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#667085]">
                This Privacy Policy should accurately reflect the technologies,
                hosting providers, file-processing systems, analytics tools,
                advertising services, cookies, and other third-party services
                actually used by Free PDF Convert. Review and update this
                policy whenever your services or data practices change.
              </p>
            </section>
          </div>
        </article>

        {/* Contact CTA */}
        <section className="border-t border-[#eee] bg-[#fafafa]">
          <div className="mx-auto max-w-4xl px-6 py-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-[#111827]">
                  Questions about privacy?
                </h2>

                <p className="mt-1 text-sm text-[#667085]">
                  Contact us if you need help understanding our privacy
                  practices.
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