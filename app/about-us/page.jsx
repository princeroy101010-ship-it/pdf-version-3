import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  ShieldCheck,
  Zap,
  Layers3,
  Users,
  HelpCircle,
  Mail,
  CheckCircle2,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const SITE_URL = "https://freepdfconvert.io";

export const metadata = {
  title: "About Us — FreePDFConvert",
  description:
    "Learn about FreePDFConvert, our free online PDF tools, document conversion services, privacy approach, and goal of making PDF tasks easier.",
  keywords: [
    "about FreePDFConvert",
    "FreePDFConvert",
    "free PDF tools",
    "online PDF converter",
    "PDF conversion tools",
    "free PDF converter",
  ],
  alternates: {
    canonical: "/about-us",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "About Us — FreePDFConvert",
    description:
      "Learn about FreePDFConvert, our free online PDF tools, document conversion services, and goal of making PDF tasks easier.",
    url: `${SITE_URL}/about-us`,
    siteName: "FreePDFConvert",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "About FreePDFConvert",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us — FreePDFConvert",
    description:
      "Learn about FreePDFConvert and our free online PDF conversion and document tools.",
    images: ["/og-image.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about-us#webpage`,
      url: `${SITE_URL}/about-us`,
      name: "About Us — FreePDFConvert",
      description:
        "Learn about FreePDFConvert, our free online PDF tools, document conversion services, privacy approach, and goal of making PDF tasks easier.",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en-US",
    },

    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "FreePDFConvert",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/og-image.png`,
      },
    },

    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "FreePDFConvert",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en-US",
    },
  ],
};

const highlights = [
  {
    icon: Zap,
    title: "Simple PDF Workflows",
    description:
      "Our tools are designed to make common PDF and document tasks straightforward, without requiring complicated desktop software.",
  },
  {
    icon: Layers3,
    title: "Multiple PDF Tools",
    description:
      "FreePDFConvert brings common conversion and PDF management tasks together in one online service.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-Minded Design",
    description:
      "We aim to handle uploaded files and information responsibly. Actual processing and retention depend on the specific tool and technical implementation.",
  },
  {
    icon: Users,
    title: "Built for Everyday Use",
    description:
      "The service is designed for people who need a convenient way to work with PDFs and supported document formats from a web browser.",
  },
];

const tools = [
  "PDF conversion",
  "PDF to Word conversion",
  "PDF to JPG conversion",
  "PDF to Excel conversion",
  "Document to PDF conversion",
  "Image to PDF conversion",
  "PDF merging",
  "PDF splitting",
  "PDF compression",
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <SiteHeader />

      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="border-b border-[#eee] bg-white">
          <div className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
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
              About FreePDFConvert
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-7 text-[#667085] sm:text-lg">
              FreePDFConvert is an online service that provides free tools for
              converting, creating, and managing PDF files and other supported
              document formats.
            </p>
          </div>
        </section>

        {/* Who we are */}
        <section className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <h2 className="text-2xl font-bold text-[#111827] sm:text-3xl">
                What is FreePDFConvert?
              </h2>

              <p className="mt-5 text-[15px] leading-7 text-[#667085]">
                FreePDFConvert provides browser-based PDF and document tools
                for people who need to complete everyday file tasks quickly
                and conveniently.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Instead of requiring users to install specialized desktop
                software for every task, FreePDFConvert brings common PDF
                operations together in an online service.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                Depending on the tool, users can convert PDF files to supported
                formats, create PDFs from documents or images, and perform
                common PDF management tasks such as merging, splitting, and
                compression.
              </p>
            </div>

            <div className="rounded-2xl border border-[#eee] bg-[#fafafa] p-7">
              <h2 className="text-xl font-bold text-[#111827]">
                Our focus
              </h2>

              <ul className="mt-5 space-y-4">
                {[
                  "Make common PDF tasks easier to understand.",
                  "Provide useful tools directly in the browser.",
                  "Support popular document and image formats.",
                  "Keep workflows simple and accessible.",
                  "Improve the service based on user needs and feedback.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-6 text-[#667085]"
                  >
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#D24726]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="border-y border-[#eadbd6] bg-[#FDF0EC]">
          <div className="mx-auto max-w-4xl px-6 py-14 text-center sm:py-16">
            <h2 className="text-2xl font-bold text-[#111827] sm:text-3xl">
              Our goal
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-[15px] leading-7 text-[#667085] sm:text-base">
              Our goal is to make everyday PDF and document processing more
              convenient by providing practical online tools that are easy to
              access and simple to use.
            </p>

            <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-7 text-[#667085] sm:text-base">
              We focus on useful PDF workflows rather than making users learn
              complicated software for simple file operations.
            </p>
          </div>
        </section>

        {/* Highlights */}
        <section className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-[#111827] sm:text-3xl">
              What we provide
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-7 text-[#667085]">
              FreePDFConvert focuses on practical online PDF functionality and
              a straightforward user experience.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#e8e8e8] p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D24726]/10">
                    <Icon className="size-5 text-[#D24726]" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-[#111827]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#667085]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Tools */}
        <section className="border-y border-[#eee] bg-[#fafafa]">
          <div className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold text-[#111827] sm:text-3xl">
                PDF tools and services
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085]">
                FreePDFConvert offers a growing collection of online tools for
                common PDF and document workflows. Available tools may change
                as the service is improved and new features are introduced.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool) => (
                <div
                  key={tool}
                  className="rounded-xl border border-[#e5e5e5] bg-white px-5 py-4 text-sm font-medium text-[#344054]"
                >
                  {tool}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/"
                className="inline-flex items-center rounded-lg bg-[#D24726] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Explore PDF Tools
              </Link>
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
          <div className="rounded-2xl border border-[#eadbd6] bg-[#fffaf8] p-7 sm:p-8">
            <div className="flex gap-4">
              <ShieldCheck className="mt-0.5 size-6 shrink-0 text-[#D24726]" />

              <div>
                <h2 className="text-xl font-bold text-[#111827]">
                  Privacy and file processing
                </h2>

                <p className="mt-3 text-[15px] leading-7 text-[#667085]">
                  Privacy is an important part of providing online file
                  processing tools. Depending on the specific service, files
                  may need to be temporarily processed by our systems to
                  complete a requested operation.
                </p>

                <p className="mt-3 text-[15px] leading-7 text-[#667085]">
                  File storage, processing, deletion periods, cookies,
                  analytics, and third-party services can vary according to the
                  technical implementation of the relevant service.
                </p>

                <Link
                  href="/privacy"
                  className="mt-4 inline-flex font-semibold text-[#D24726] hover:underline"
                >
                  Read our Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Trust links */}
        <section className="border-t border-[#eee]">
          <div className="mx-auto max-w-5xl px-6 py-14">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[#111827]">
                Learn more about FreePDFConvert
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-7 text-[#667085]">
                Find more information about our tools, policies, and how to
                contact us.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="rounded-lg border border-[#ddd] bg-white px-5 py-3 text-sm font-medium text-[#333] transition hover:border-[#D24726] hover:text-[#D24726]"
              >
                PDF Tools
              </Link>

              <Link
                href="/docs"
                className="rounded-lg border border-[#ddd] bg-white px-5 py-3 text-sm font-medium text-[#333] transition hover:border-[#D24726] hover:text-[#D24726]"
              >
                Documentation
              </Link>

              <Link
                href="/privacy"
                className="rounded-lg border border-[#ddd] bg-white px-5 py-3 text-sm font-medium text-[#333] transition hover:border-[#D24726] hover:text-[#D24726]"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms"
                className="rounded-lg border border-[#ddd] bg-white px-5 py-3 text-sm font-medium text-[#333] transition hover:border-[#D24726] hover:text-[#D24726]"
              >
                Terms of Service
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D24726] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                <Mail className="size-4" />
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-[#eee] bg-[#fafafa]">
          <div className="mx-auto max-w-4xl px-6 py-12 text-center">
            <HelpCircle className="mx-auto size-7 text-[#D24726]" />

            <h2 className="mt-4 text-2xl font-bold text-[#111827]">
              Need help?
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#667085]">
              If you have a question about FreePDFConvert or encounter a
              problem with one of our tools, contact our support team.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#D24726] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              <Mail className="size-4" />
              Contact FreePDFConvert
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}