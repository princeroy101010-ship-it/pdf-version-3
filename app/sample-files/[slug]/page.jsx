import { notFound } from "next/navigation";

import {
  ChevronRight,
  Download,
  FileSpreadsheet,
  FileText,
  Grid3X3,
  Image as ImageIcon,
  TableProperties,
} from "lucide-react";

import {
  getSampleFormat,
  SAMPLE_SLUGS,
} from "@/lib/sample-filesdata";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

import Link from "next/link";
import { PageThemeSync } from "@/context/theme-context";

const SITE_URL = "https://freepdfconvert.io";

export const dynamicParams = false;

export function generateStaticParams() {
  return SAMPLE_SLUGS.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const format = getSampleFormat(slug);

  if (!format) {
    return {};
  }

  const pageUrl =
    `${SITE_URL}/sample-files/${format.slug}/`;

  const isPdf = format.slug === "pdf";

  const title = isPdf
    ? "Free PDF Sample Download – Sample PDF Files | FreePDFConvert"
    : `Free Sample ${format.label} Files – Download ${format.shortLabel} | FreePDFConvert`;

  const description = isPdf
    ? "Download free PDF sample files for testing, development and file conversion. Get sample PDF files in different sizes for uploads, previews, PDF tools and document testing."
    : format.description;

  return {
    title,

    description,

    alternates: {
      canonical: pageUrl,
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
      title,

      description,

      url: pageUrl,

      siteName: "FreePDFConvert",

      type: "website",

      locale: "en_US",
    },

    twitter: {
      card: "summary_large_image",

      title,

      description,
    },
  };
}

function getFileIcon(slug) {
  if (
    [
      "xlsx",
      "xls",
      "xlsm",
      "xlsb",
      "numbers",
    ].includes(slug)
  ) {
    return FileSpreadsheet;
  }

  if (
    ["csv", "tsv"].includes(slug)
  ) {
    return TableProperties;
  }

  if (
    [
      "jpg",
      "jpeg",
      "png",
      "webp",
      "gif",
      "svg",
      "bmp",
      "tiff",
      "tif",
      "heic",
      "heif",
      "avif",
    ].includes(slug)
  ) {
    return ImageIcon;
  }

  if (
    [
      "pdf",
      "doc",
      "docx",
      "txt",
      "rtf",
      "odt",
      "pages",
      "epub",
      "html",
      "htm",
      "xml",
      "json",
      "md",
    ].includes(slug)
  ) {
    return FileText;
  }

  return Grid3X3;
}

function FileIcon({ file }) {
  const Icon = getFileIcon(file.slug);

  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff1ed] text-[#df573f]"
      aria-hidden="true"
    >
      <Icon
        className="h-6 w-6"
        strokeWidth={1.8}
      />
    </div>
  );
}

export default async function SamplePage({ params }) {
  const { slug } = await params;

  const format = getSampleFormat(slug);

  if (!format) {
    notFound();
  }

  const pageUrl =
    `${SITE_URL}/sample-files/${format.slug}/`;

  const isPdf = format.slug === "pdf";

  const content = format.content || {};

  const faqs = Array.isArray(format.faqs)
    ? format.faqs
    : [];

  /*
   * ------------------------------------------------------------
   * BREADCRUMB JSON-LD
   * ------------------------------------------------------------
   */

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",

    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",

        position: 1,

        name: "Home",

        item: `${SITE_URL}/`,
      },

      {
        "@type": "ListItem",

        position: 2,

        name: "Sample Files",

        item: `${SITE_URL}/sample-files/`,
      },

      {
        "@type": "ListItem",

        position: 3,

        name: isPdf
          ? "PDF Sample Files"
          : `${format.label} Samples`,

        item: pageUrl,
      },
    ],
  };

  /*
   * ------------------------------------------------------------
   * COLLECTION PAGE JSON-LD
   * ------------------------------------------------------------
   */

  const webPageJsonLd = {
    "@context": "https://schema.org",

    "@type": "CollectionPage",

    name: isPdf
      ? "Free PDF Sample Download – Sample PDF Files"
      : `Free Sample ${format.label} Files – Download ${format.shortLabel}`,

    description: format.description,

    url: pageUrl,

    isPartOf: {
      "@type": "WebSite",

      name: "FreePDFConvert",

      url: `${SITE_URL}/`,
    },

    mainEntity: {
      "@type": "ItemList",

      name: isPdf
        ? "Free PDF Sample Files"
        : `Free ${format.label} Sample Files`,

      numberOfItems: format.files.length,

      itemListElement: format.files.map(
        (file, index) => ({
          "@type": "ListItem",

          position: index + 1,

          name: file.filename,

          description: file.description,

          url:
            `${SITE_URL}${file.downloadUrl}`,
        })
      ),
    },
  };

  /*
   * ------------------------------------------------------------
   * FAQ JSON-LD
   *
   * FAQ content comes from SAMPLE_FORMATS, so every format can
   * have completely different questions and answers.
   * ------------------------------------------------------------
   */

  const faqJsonLd =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",

          "@type": "FAQPage",

          mainEntity: faqs.map(
            (faq) => ({
              "@type": "Question",

              name: faq.question,

              acceptedAnswer: {
                "@type": "Answer",

                text: faq.answer,
              },
            })
          ),
        }
      : null;

  return (
    <div className="min-h-screen bg-[#faf7f4] text-[#102d47]">

      {/* Breadcrumb JSON-LD */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd
          ),
        }}
      />

      {/* CollectionPage JSON-LD */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd
          ),
        }}
      />

      {/* Dynamic FAQ JSON-LD */}

      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              faqJsonLd
            ),
          }}
        />
      )}

      <SiteHeader />

      <main className="mx-auto max-w-[1120px] px-5 pb-20 pt-8 sm:px-8 lg:px-10">

        {/* Breadcrumb */}

        <nav
          className="mb-8 flex items-center gap-1.5 text-sm text-[#6d8398]"
          aria-label="Breadcrumb"
        >
          <Link
            className="transition hover:text-[#df573f]"
            href="/"
          >
            Home
          </Link>

          <ChevronRight
            className="h-4 w-4"
            aria-hidden="true"
          />

          <Link
            className="transition hover:text-[#df573f]"
            href="/sample-files/"
          >
            Sample Files
          </Link>

          <ChevronRight
            className="h-4 w-4"
            aria-hidden="true"
          />
                    <PageThemeSync theme={THEME} />

          <span
            className="font-medium text-[#102d47]"
            aria-current="page"
          >
            {isPdf
              ? "PDF Sample Files"
              : format.label}
          </span>
        </nav>

        {/* Hero */}

        <section
          className="mb-9 max-w-3xl"
          aria-labelledby="page-title"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#df573f]">
            Free sample files
          </p>

          <h1
            id="page-title"
            className="text-3xl font-bold tracking-[-0.04em] text-[#102d47] sm:text-4xl"
          >
            {format.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#4d6c8b] sm:text-lg">
            {format.intro}
          </p>
        </section>

        {/* Downloadable files */}

        <section
          aria-labelledby="sample-files-heading"
        >
          <div className="mb-4 flex items-center justify-between gap-4">

            <h2
              id="sample-files-heading"
              className="text-lg font-bold text-[#102d47]"
            >
              {isPdf
                ? "Free PDF Sample Files for Download"
                : `Available ${format.label} Downloads`}
            </h2>

            <span className="text-sm text-[#7890a5]">
              {format.files.length} files
            </span>
          </div>

          <div className="grid gap-3">

            {format.files.map((file) => (
              <article
                key={file.filename}
                className="flex flex-col gap-4 rounded-2xl border border-[#e4e7e9] bg-white p-4 shadow-[0_4px_18px_rgba(16,45,71,0.04)] transition hover:border-[#f0b1a5] hover:shadow-[0_8px_24px_rgba(16,45,71,0.08)] sm:flex-row sm:items-center sm:p-5"
              >
                <FileIcon file={file} />

                <div className="min-w-0 flex-1">

                  <h3 className="truncate font-semibold text-[#102d47]">
                    {file.filename}
                  </h3>

                  <p className="mt-1 text-sm text-[#7890a5]">
                    {file.extension}

                    <span className="mx-1 text-[#c8d0d7]">
                      ·
                    </span>

                    {file.size}
                  </p>

                  <p className="mt-2 text-xs text-[#94a5b4]">
                    {file.description}
                  </p>

                </div>

                <a
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#df573f] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#ca4933] focus:outline-none focus:ring-2 focus:ring-[#df573f]/30 focus:ring-offset-2"
                  href={file.downloadUrl}
                  download={file.filename}
                  aria-label={`Download ${file.filename}`}
                >
                  <Download
                    className="h-4 w-4"
                    aria-hidden="true"
                  />

                  Download
                </a>
              </article>
            ))}

          </div>
        </section>

        {/* Dynamic SEO content */}

        {format.content && (
          <section
            className="mt-14 max-w-3xl"
            aria-labelledby="sample-content-heading"
          >
            <h2
              id="sample-content-heading"
              className="text-2xl font-bold tracking-[-0.02em] text-[#102d47]"
            >
              {content.heading}
            </h2>

            {Array.isArray(content.paragraphs) &&
              content.paragraphs.map(
                (paragraph, index) => (
                  <p
                    key={`paragraph-${index}`}
                    className="mt-4 text-base leading-7 text-[#4d6c8b]"
                  >
                    {paragraph}
                  </p>
                )
              )}

            {content.sizeHeading && (
              <>
                <h2
                  className="mt-10 text-2xl font-bold tracking-[-0.02em] text-[#102d47]"
                >
                  {content.sizeHeading}
                </h2>

                {content.sizeIntro && (
                  <p className="mt-4 text-base leading-7 text-[#4d6c8b]">
                    {content.sizeIntro}
                  </p>
                )}

                {isPdf && (
                  <ul className="mt-5 space-y-3 text-base leading-7 text-[#4d6c8b]">
                    {format.files.map(
                      (file) => (
                        <li
                          key={`size-${file.filename}`}
                        >
                          <strong className="text-[#102d47]">
                            {file.size} PDF:
                          </strong>{" "}
                          {file.description}
                        </li>
                      )
                    )}
                  </ul>
                )}
              </>
            )}

            {content.useCasesHeading && (
              <>
                <h2
                  className="mt-10 text-2xl font-bold tracking-[-0.02em] text-[#102d47]"
                >
                  {content.useCasesHeading}
                </h2>

                {content.useCasesIntro && (
                  <p className="mt-4 text-base leading-7 text-[#4d6c8b]">
                    {content.useCasesIntro}
                  </p>
                )}

                {Array.isArray(content.useCases) &&
                  content.useCases.length > 0 && (
                    <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-[#4d6c8b]">
                      {content.useCases.map(
                        (useCase, index) => (
                          <li key={`use-case-${index}`}>
                            {useCase}
                          </li>
                        )
                      )}
                    </ul>
                  )}
              </>
            )}

            {content.howToHeading && (
              <>
                <h2
                  className="mt-10 text-2xl font-bold tracking-[-0.02em] text-[#102d47]"
                >
                  {content.howToHeading}
                </h2>

                {Array.isArray(content.howToSteps) &&
                  content.howToSteps.length > 0 && (
                    <ol className="mt-5 list-decimal space-y-2 pl-5 text-base leading-7 text-[#4d6c8b]">
                      {content.howToSteps.map(
                        (step, index) => (
                          <li key={`step-${index}`}>
                            {step}
                          </li>
                        )
                      )}
                    </ol>
                  )}
              </>
            )}

            {/* FAQ */}

            {faqs.length > 0 && (
              <section
                className="mt-10"
                aria-labelledby="faq-heading"
              >
                <h2
                  id="faq-heading"
                  className="text-2xl font-bold tracking-[-0.02em] text-[#102d47]"
                >
                  Frequently Asked Questions
                </h2>

                <div className="mt-6 space-y-7">
                  {faqs.map(
                    (faq, index) => (
                      <div
                        key={`faq-${index}`}
                      >
                        <h3 className="font-semibold text-[#102d47]">
                          {faq.question}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-[#4d6c8b]">
                          {faq.answer}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </section>
            )}

            {/* Related formats */}

            <div className="mt-10">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#102d47]">
                Download Other Sample File Formats
              </h2>

              <p className="mt-3 text-base leading-7 text-[#4d6c8b]">
                Looking for another file format? Browse the
                FreePDFConvert sample file collection.
              </p>

              <Link
                href="/sample-files/"
                className="mt-4 inline-flex items-center font-semibold text-[#df573f] transition hover:text-[#ca4933]"
              >
                Browse all sample files

                <ChevronRight
                  className="ml-1 h-5 w-5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </section>
        )}

      </main>

      <SiteFooter />
    </div>
  );
}