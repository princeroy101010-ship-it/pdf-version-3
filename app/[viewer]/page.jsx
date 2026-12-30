import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

import XlsxViewerClient from "@/components/viewers/xlsx-viewer-client";
import PdfViewerClient from "@/components/viewers/pdf-viewer-client";
import DocxViewerClient from "@/components/viewers/docx-viewer-client";
import PptxViewerClient from "@/components/viewers/pptx-viewer-client";
import { PageThemeSync } from "@/context/theme-context";

const SITE_URL = "https://freepdfconvert.io";
const SITE_NAME = "FreePDFConvert";

const VIEWERS = {
  "pdf-viewer": {
    extension: "PDF",
    type: "pdf",

    eyebrow: "Online PDF Tool",

    title: "Free Online PDF Viewer",
    metaTitle: "Free Online PDF Viewer – View PDF Files Online",
    description:
      "View PDF files online for free without downloading software. Upload a PDF and read it directly in your browser.",

    intro:
      "View PDF files online for free with our browser-based PDF viewer. Upload a PDF and read your document directly in your browser without installing additional software.",

    keywords: [
      "free online PDF viewer",
      "PDF viewer online",
      "view PDF online",
      "online PDF reader",
    ],

    faq: [
      {
        question: "How can I view a PDF online?",
        answer:
          "Upload your PDF file to the FreePDFConvert online PDF viewer. Your document can then be viewed directly in your browser without installing a PDF reader.",
      },
      {
        question: "Can I view a PDF online for free?",
        answer:
          "Yes. You can use the FreePDFConvert PDF viewer to view PDF files online for free.",
      },
      {
        question: "Do I need to install a PDF viewer?",
        answer:
          "No. The online PDF viewer works directly in your web browser, so you do not need to install separate PDF viewer software.",
      },
    ],
  },

  "docx-viewer": {
    extension: "DOCX",
    type: "docx",

    eyebrow: "Online Word Document Tool",

    title: "Free Online DOCX Viewer",
    metaTitle: "Free Online DOCX Viewer – View Word Documents Online",
    description:
      "View DOCX files online for free without installing Microsoft Word. Upload a Word document and view it directly in your browser.",

    intro:
      "View DOCX Word documents online for free with a simple browser-based viewer. Upload a DOCX file and access your document without installing Microsoft Word or other desktop software.",

    keywords: [
      "free online DOCX viewer",
      "DOCX viewer online",
      "view DOCX online",
      "Word document viewer",
    ],

    faq: [
      {
        question: "How can I view a DOCX file online?",
        answer:
          "Upload your DOCX file to the FreePDFConvert DOCX viewer. The document can be viewed directly in your browser without opening Microsoft Word.",
      },
      {
        question: "Can I view DOCX files for free?",
        answer:
          "Yes. FreePDFConvert provides an online DOCX viewer that lets you view Word documents in your browser for free.",
      },
      {
        question: "Do I need Microsoft Word to view a DOCX file?",
        answer:
          "No. You can use the online DOCX viewer to view a Word document directly in your browser without installing Microsoft Word.",
      },
    ],
  },

  "pptx-viewer": {
    extension: "PPTX",
    type: "pptx",

    eyebrow: "Online PowerPoint Tool",

    title: "Free Online PPTX Viewer",
    metaTitle: "Free Online PPTX Viewer – View PowerPoint Online",
    description:
      "View PPTX PowerPoint presentations online for free. Upload a presentation and view your slides directly in your browser.",

    intro:
      "View PowerPoint PPTX presentations online for free with our browser-based PPTX viewer. Upload your presentation and view its slides without installing Microsoft PowerPoint.",

    keywords: [
      "free online PPTX viewer",
      "PPTX viewer online",
      "PowerPoint viewer online",
      "view PPTX online",
    ],

    faq: [
      {
        question: "How can I view a PPTX file online?",
        answer:
          "Upload your PPTX presentation to the FreePDFConvert PPTX viewer. You can then view the presentation directly in your browser.",
      },
      {
        question: "Can I view PowerPoint presentations online for free?",
        answer:
          "Yes. You can use the FreePDFConvert PPTX viewer to view PowerPoint presentations online for free.",
      },
      {
        question: "Do I need PowerPoint to view a PPTX file?",
        answer:
          "No. The online PPTX viewer lets you view supported PowerPoint presentations in your browser without requiring Microsoft PowerPoint.",
      },
    ],
  },

  "xlsx-viewer": {
    extension: "XLSX",
    type: "xlsx",

    eyebrow: "Online Excel Tool",

    title: "Free Online XLSX Viewer",
    metaTitle: "Free Online XLSX Viewer – View Excel Files Online",
    description:
      "View XLSX Excel spreadsheets online for free. Upload an Excel file and view worksheets directly in your browser.",

    intro:
      "View XLSX Excel spreadsheets online for free with our browser-based XLSX viewer. Upload an Excel file and view its worksheets directly without installing Microsoft Excel.",

    keywords: [
      "free online XLSX viewer",
      "XLSX viewer online",
      "Excel viewer online",
      "view XLSX online",
    ],

    faq: [
      {
        question: "How can I view an XLSX file online?",
        answer:
          "Upload your XLSX spreadsheet to the FreePDFConvert XLSX viewer. You can view the workbook and its supported worksheets directly in your browser.",
      },
      {
        question: "Can I view Excel files online for free?",
        answer:
          "Yes. FreePDFConvert provides an online XLSX viewer for viewing Excel spreadsheets in your browser for free.",
      },
      {
        question: "Do I need Microsoft Excel to view an XLSX file?",
        answer:
          "No. You can use the online XLSX viewer to view supported Excel spreadsheets without installing Microsoft Excel.",
      },
    ],
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(VIEWERS).map((viewer) => ({
    viewer,
  }));
}

export async function generateMetadata({ params }) {
  const { viewer } = await params;
  const config = VIEWERS[viewer];

  if (!config) return {};

  const pageUrl = `${SITE_URL}/${viewer}/`;

  return {
    title: config.metaTitle,

    description: config.description,

    keywords: config.keywords,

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
      title: config.metaTitle,
      description: config.description,
      url: pageUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
    },

    twitter: {
      card: "summary",
      title: config.metaTitle,
      description: config.description,
    },
  };
}

export default async function ViewerPage({ params }) {
  const { viewer } = await params;

  const config = VIEWERS[viewer];

  if (!config) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/${viewer}/`;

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
        name: `${config.extension} Viewer`,
        item: pageUrl,
      },
    ],
  };

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    name: config.title,
    headline: config.title,
    description: config.description,
    url: pageUrl,
    inLanguage: "en-US",

    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },

    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: config.title,
    url: pageUrl,
    description: config.description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires a modern web browser",
    isAccessibleForFree: true,

    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },

    featureList: [
      `View ${config.extension} files online`,
      "Browser-based file viewer",
      "No software installation required",
      "Free online document viewing",
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#faf7f4] text-[#102d47]">
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />

      {/* WebPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageJsonLd),
        }}
      />

      {/* Web Application Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareJsonLd),
        }}
      />

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd),
        }}
      />

      <SiteHeader />
      <main className="mx-auto max-w-[1180px] px-5 pb-20 pt-8 sm:px-8 lg:px-10">
        {/* Breadcrumb */}
        <nav
          className="mb-8 flex items-center gap-1.5 text-sm text-[#6d8398]"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="transition hover:text-[#df573f]"
          >
            Home
          </Link>

          <ChevronRight className="h-4 w-4" />

          <span className="font-medium text-[#102d47]">
            {config.extension} Viewer
          </span>
        </nav>

        {/* Hero */}
        <section className="mb-9">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#df573f]">
            {config.eyebrow}
          </p>

          <h1 className="text-3xl font-bold tracking-[-0.04em] text-[#102d47] sm:text-4xl lg:text-[42px]">
            {config.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-7 text-[#4d6c8b] sm:text-lg">
            {config.intro}
          </p>
        </section>

        {/* Viewer */}
        {config.type === "pdf" && <PdfViewerClient />}

        {config.type === "docx" && <DocxViewerClient />}

        {config.type === "pptx" && <PptxViewerClient />}

        {config.type === "xlsx" && <XlsxViewerClient />}

        {/* SEO Supporting Content */}
        <section className="mx-auto mt-16 max-w-[960px]">
          <div className="border-t border-[#e8dfd8] pt-10">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#102d47] sm:text-3xl">
              {config.title} Online
            </h2>

            <p className="mt-4 text-base leading-7 text-[#4d6c8b]">
              FreePDFConvert makes it easy to view {config.extension} files
              online without installing desktop software. Upload a supported
              file and use the viewer directly in your web browser.
            </p>

            <h2 className="mt-10 text-2xl font-bold tracking-[-0.025em] text-[#102d47]">
              View {config.extension} Files in Your Browser
            </h2>

            <p className="mt-4 text-base leading-7 text-[#4d6c8b]">
              Our online {config.extension} viewer is designed for quick,
              convenient document viewing. You can open a supported file from
              your device and view its contents directly in a modern browser.
              No separate viewer application is required.
            </p>

            <h2 className="mt-10 text-2xl font-bold tracking-[-0.025em] text-[#102d47]">
              Why Use an Online {config.extension} Viewer?
            </h2>

            <ul className="mt-5 space-y-3 text-base leading-7 text-[#4d6c8b]">
              <li>
                <strong className="text-[#102d47]">
                  No installation:
                </strong>{" "}
                View supported files directly in your browser.
              </li>

              <li>
                <strong className="text-[#102d47]">
                  Easy to use:
                </strong>{" "}
                Upload your file and start viewing it online.
              </li>

              <li>
                <strong className="text-[#102d47]">
                  Free online access:
                </strong>{" "}
                Use the viewer without purchasing desktop viewing software.
              </li>

              <li>
                <strong className="text-[#102d47]">
                  Browser based:
                </strong>{" "}
                Access the viewer from modern desktop and mobile browsers.
              </li>
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto mt-16 max-w-[960px]" aria-labelledby="faq-heading">
          <div className="border-t border-[#e8dfd8] pt-10">
            <h2
              id="faq-heading"
              className="text-2xl font-bold tracking-[-0.025em] text-[#102d47] sm:text-3xl"
            >
              Frequently Asked Questions
            </h2>

            <div className="mt-7 space-y-7">
              {config.faq.map((item) => (
                <div key={item.question}>
                  <h3 className="text-lg font-semibold text-[#102d47]">
                    {item.question}
                  </h3>

                  <p className="mt-2 text-base leading-7 text-[#4d6c8b]">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Viewers */}
        <section className="mx-auto mt-16 max-w-[960px]">
          <div className="border-t border-[#e8dfd8] pt-10">
            <h2 className="text-2xl font-bold text-[#102d47]">
              More Free File Viewers
            </h2>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {Object.entries(VIEWERS)
                .filter(([slug]) => slug !== viewer)
                .map(([slug, item]) => (
                  <Link
                    key={slug}
                    href={`/${slug}/`}
                    className="rounded-xl border border-[#e8dfd8] bg-white px-5 py-4 transition hover:-translate-y-0.5 hover:border-[#df573f]"
                  >
                    <span className="font-semibold text-[#102d47]">
                      {item.title}
                    </span>

                    <span className="mt-1 block text-sm text-[#6d8398]">
                      View {item.extension} files online
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}