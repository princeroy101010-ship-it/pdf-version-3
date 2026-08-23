import Link from "next/link";
import {
  ChevronRight,
  FileSpreadsheet,
  FileText,
  Grid3X3,
  Image as ImageIcon,
  TableProperties,
} from "lucide-react";

import { SAMPLE_FORMATS } from "@/lib/sample-filesdata";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageThemeSync } from "@/context/theme-context";

const SITE_URL = "https://freepdfconvert.io";
const PAGE_URL = `${SITE_URL}/sample-files/`;

export const metadata = {
  title: "Free Sample Files for Testing & Download | FreePDFConvert",

  description:
    "Download free sample files for testing, development and demos. Get PDF, Word, Excel, CSV, image and other sample files for file conversion and software testing.",

  keywords: [
    "sample files",
    "free sample files",
    "sample files download",
    "free sample files download",
    "sample files for testing",
    "test files download",
    "sample documents",
    "sample PDF files",
    "sample Word files",
    "sample Excel files",
    "sample DOCX files",
    "sample XLSX files",
    "sample CSV files",
    "file samples for testing",
  ],

  alternates: {
    canonical: PAGE_URL,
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
    title: "Free Sample Files for Testing & Download | FreePDFConvert",

    description:
      "Download free sample files for testing, development and demos, including PDF, Word, Excel, CSV, image and other file formats.",

    url: PAGE_URL,

    siteName: "FreePDFConvert",

    type: "website",

    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",

    title: "Free Sample Files for Testing & Download | FreePDFConvert",

    description:
      "Download free sample files for testing, development and demos in PDF, Word, Excel, CSV, image and other formats.",
  },
};

function getFileIcon(extension) {
  if (
    [
      "xlsx",
      "xls",
      "xlsm",
      "xlsb",
      "numbers",
    ].includes(extension)
  ) {
    return FileSpreadsheet;
  }

  if (
    ["csv", "tsv"].includes(extension)
  ) {
    return TableProperties;
  }

  if (
    [
      "jpg",
      "jpeg",
      "png",
      "gif",
      "webp",
      "svg",
      "bmp",
      "tiff",
      "tif",
      "heic",
      "heif",
      "avif",
    ].includes(extension)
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
    ].includes(extension)
  ) {
    return FileText;
  }

  return Grid3X3;
}

function FileIcon({ extension }) {
  const Icon = getFileIcon(extension);

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff1ed] text-[#df573f]">
      <Icon
        className="h-6 w-6"
        strokeWidth={1.8}
      />
    </div>
  );
}

export default function SampleFilesPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Sample Files",
        item: PAGE_URL,
      },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Free Sample File Formats",
    description:
      "A collection of free sample files in different formats for testing, development, demonstrations and file conversion.",
    url: PAGE_URL,
    numberOfItems: SAMPLE_FORMATS.length,
    itemListElement: SAMPLE_FORMATS.map((format, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `Free Sample ${format.label} Files`,
      url: `${SITE_URL}/sample-files/${format.slug}/`,
    })),
  };

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Free Sample Files for Testing & Download",
    description:
      "Download free sample files in PDF, Word, Excel, CSV, image, text and many other formats for testing, development, demos and file conversion.",
    url: PAGE_URL,
    isPartOf: {
      "@type": "WebSite",
      name: "FreePDFConvert",
      url: SITE_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      name: "Free Sample File Formats",
      numberOfItems: SAMPLE_FORMATS.length,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What are sample files used for?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Sample files can be used for software testing, file conversion, upload testing, document processing, development, demonstrations and quality assurance.",
        },
      },
      {
        "@type": "Question",
        name: "Can I download sample files for free?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Yes. FreePDFConvert provides sample files in multiple formats for testing, development, demonstrations and file conversion.",
        },
      },
      {
        "@type": "Question",
        name: "What types of sample files are available?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Sample file formats include PDF, Word, Excel, CSV, images, text files and other commonly used file formats.",
        },
      },
      {
        "@type": "Question",
        name: "Can sample files be used for testing file converters?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Yes. Sample files are useful for testing file converters, upload systems, document processing workflows and applications that handle different file formats.",
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#faf7f4] text-[#102d47]">

      {/* Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />

      {/* Collection Page JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageJsonLd),
        }}
      />

      {/* ItemList JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListJsonLd),
        }}
      />

      {/* FAQ JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd),
        }}
      />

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

          <ChevronRight className="h-4 w-4" />

          <span
            className="font-medium text-[#102d47]"
            aria-current="page"
          >
            Sample Files
          </span>
        </nav>
                    <PageThemeSync theme={THEME} />

        {/* Hero */}
        <section className="mb-10 max-w-3xl">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#df573f]">
            Free sample files
          </p>

          <h1 className="text-3xl font-bold tracking-[-0.04em] text-[#102d47] sm:text-4xl">
            Free Sample Files for Testing & Download
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#4d6c8b] sm:text-lg">
            Download free sample files in PDF, Word, Excel, CSV,
            images, audio, video, archives, code and many other
            formats. Use these sample files for software testing,
            development, demos, document processing and file
            conversion.
          </p>

        </section>

        {/* Formats */}
        <section aria-labelledby="sample-formats-heading">

          <div className="mb-4 flex items-center justify-between gap-4">

            <h2
              id="sample-formats-heading"
              className="text-lg font-bold text-[#102d47]"
            >
              Browse Sample File Formats
            </h2>

            <span className="text-sm text-[#7890a5]">
              {SAMPLE_FORMATS.length} formats
            </span>

          </div>

          <div className="grid gap-3">

            {SAMPLE_FORMATS.map((format) => (

              <Link
                key={format.slug}
                href={`/sample-files/${format.slug}/`}
                aria-label={`View free sample ${format.label} files`}
                className="flex flex-col gap-4 rounded-2xl border border-[#e4e7e9] bg-white p-4 shadow-[0_4px_18px_rgba(16,45,71,0.04)] transition hover:border-[#f0b1a5] hover:shadow-[0_8px_24px_rgba(16,45,71,0.08)] sm:flex-row sm:items-center sm:p-5"
              >

                <FileIcon
                  extension={format.extension}
                />

                <div className="min-w-0 flex-1">

                  <h3 className="font-semibold text-[#102d47]">
                    Free Sample {format.label} Files
                  </h3>

                  <p className="mt-1 text-sm text-[#7890a5]">
                    {format.shortLabel}
                  </p>

                  <p className="mt-2 text-xs text-[#94a5b4]">
                    {format.description}
                  </p>

                </div>

                <span className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#e4e7e9] px-4 py-2.5 text-sm font-semibold text-[#4d6c8b] transition hover:border-[#df573f] hover:text-[#df573f]">
                  View Samples
                </span>

              </Link>

            ))}

          </div>

        </section>

        {/* SEO Content */}
        <section
          className="mt-14 max-w-3xl"
          aria-labelledby="about-sample-files"
        >

          <h2
            id="about-sample-files"
            className="text-2xl font-bold tracking-[-0.02em] text-[#102d47]"
          >
            Free Sample Files for Testing and Development
          </h2>

          <p className="mt-4 text-base leading-7 text-[#4d6c8b]">
            Sample files are useful when you need real files to test
            software, document converters, upload systems, file
            processors and other applications. FreePDFConvert provides
            sample files in common document, spreadsheet, image and
            data formats so you can quickly test how your application
            handles different file types.
          </p>

          <p className="mt-4 text-base leading-7 text-[#4d6c8b]">
            You can use these sample files for development, quality
            assurance, demonstrations, file conversion testing,
            document previews and upload validation. Choose a file
            format above to browse the available samples.
          </p>

          <h2
            className="mt-10 text-2xl font-bold tracking-[-0.02em] text-[#102d47]"
          >
            How to Use Sample Files
          </h2>

          <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-7 text-[#4d6c8b]">
            <li>Choose the file format you need.</li>
            <li>Browse the available sample files.</li>
            <li>Download a sample file for your testing or development task.</li>
            <li>Use the file to test conversion, upload, parsing or document workflows.</li>
          </ol>

          <h2
            className="mt-10 text-2xl font-bold tracking-[-0.02em] text-[#102d47]"
          >
            Frequently Asked Questions
          </h2>

          <div className="mt-5 space-y-6">

            <div>
              <h3 className="font-semibold text-[#102d47]">
                What are sample files used for?
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#4d6c8b]">
                Sample files can be used for software testing,
                file conversion, upload testing, document processing,
                development, demonstrations and quality assurance.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#102d47]">
                Can I download sample files for free?
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#4d6c8b]">
                Yes. FreePDFConvert provides sample files in multiple
                formats for testing, development, demonstrations and
                file conversion.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#102d47]">
                What types of sample files are available?
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#4d6c8b]">
                Available formats include PDF, Word, Excel, CSV,
                images, text files and other commonly used file formats.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#102d47]">
                Can sample files be used for testing file converters?
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#4d6c8b]">
                Yes. Sample files are useful for testing file
                converters, upload systems, document processing
                workflows and applications that handle different
                file formats.
              </p>
            </div>

          </div>

        </section>

      </main>

      <SiteFooter />

    </div>
  );
}