import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_split_pdf } from '@/components/faq/Faqsplit-pdf';
import { ToolsGrid } from "@/components/tools-grid";
import { PageThemeSync } from "@/context/theme-context";

const SITE_URL = "https://freepdfconvert.io";
const PAGE_URL = `${SITE_URL}/split-pdf`;

export const metadata = {
  title: "Split PDF Online Free — Split Pages & Files | FreePDFConvert",
  description:
    "Split PDF online for free. Separate PDF pages, extract page ranges, or split one PDF into multiple files. Fast, secure, and easy to use.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Split PDF Online Free — Split Pages & Files | FreePDFConvert",
    description:
      "Split PDF pages, extract specific page ranges, or divide one PDF into multiple files online for free.",
    url: PAGE_URL,
    siteName: "FreePDFConvert",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Split PDF Online Free — Split Pages & Files",
    description:
      "Split PDF pages, extract page ranges, or split one PDF into multiple files online.",
  },
};

const THEME = {
  primary: "#1E3A8A",
  light: "#EBF0FA",
};

const FORMATS = ["PDF"];

const HOW_TO = [
  "Upload the PDF file you want to split.",
  "Choose specific pages, a page range, or split the PDF into separate files.",
  "Preview your selection and start splitting the PDF.",
  "Download your split PDF files.",
];

const FEATURES = [
  "Extract Specific PDF Pages",
  "Split PDF into Separate Files",
  "Split Every Page into a New PDF",
  "Custom Page Range Selection",
  "Fast Online PDF Splitting",
  "Easy PDF Page Extraction",
];



const RELATED_LINKS = [
  {
    href: "/merge-pdf",
    label: "Merge PDF",
    description: "Combine multiple PDF files into one document.",
  },
  {
    href: "/extract-pdf-pages",
    label: "Extract PDF Pages",
    description: "Extract selected pages from a PDF document.",
  },
  {
    href: "/delete-pdf-pages",
    label: "Delete PDF Pages",
    description: "Remove unwanted pages from a PDF.",
  },
  {
    href: "/reorder-pdf-pages",
    label: "Reorder PDF Pages",
    description: "Change the order of pages in a PDF.",
  },
  {
    href: "/compress-pdf",
    label: "Compress PDF",
    description: "Reduce PDF file size for easier sharing.",
  },
  {
    href: "/rotate-pdf",
    label: "Rotate PDF",
    description: "Rotate PDF pages to the correct orientation.",
  },
];

/*
 * ============================================================
 * GOOGLE / SCHEMA.ORG STRUCTURED DATA
 * ============================================================
 *
 * IMPORTANT:
 * - Do NOT add fake ratings.
 * - Do NOT add fake reviews.
 * - Do NOT claim features that the actual converter does not have.
 * - Keep this information consistent with visible page content.
 */

const STRUCTURED_DATA = {
  "@context": "https://schema.org",

  "@graph": [
    /*
     * ----------------------------------------------------------
     * ORGANIZATION
     * ----------------------------------------------------------
     */
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "FreePDFConvert",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },

    /*
     * ----------------------------------------------------------
     * WEBSITE
     * ----------------------------------------------------------
     */
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "FreePDFConvert",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },

    /*
     * ----------------------------------------------------------
     * BREADCRUMB
     * ----------------------------------------------------------
     */
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "PDF Tools",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Split PDF",
          item: PAGE_URL,
        },
      ],
    },

    /*
     * ----------------------------------------------------------
     * WEB APPLICATION
     * ----------------------------------------------------------
     */
    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#webapplication`,
      name: "FreePDFConvert Split PDF",
      url: PAGE_URL,
      description:
        "Free online PDF splitter for separating PDF pages, extracting page ranges, and splitting PDF documents into multiple files.",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      browserRequirements: "Requires JavaScript and a modern web browser",
      inLanguage: "en",
      isAccessibleForFree: true,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },

      /*
       * Google SoftwareApplication requires an Offer.
       * This is appropriate only if the basic tool is genuinely free.
       */
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },

      featureList: [
        "Split PDF pages",
        "Extract specific PDF pages",
        "Split PDF into separate files",
        "Split PDF into multiple files",
        "Extract custom page ranges",
      ],
    },

    /*
     * ----------------------------------------------------------
     * SOFTWARE APPLICATION
     * ----------------------------------------------------------
     *
     * Google supports SoftwareApplication markup.
     *
     * IMPORTANT:
     * We intentionally DO NOT add aggregateRating/review
     * because you must not invent ratings or reviews.
     */
    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}#software`,
      name: "Split PDF Online",
      url: PAGE_URL,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      description:
        "Online PDF splitting tool for separating pages, extracting page ranges, and creating separate PDF files.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },

    /*
     * ----------------------------------------------------------
     * WEB PAGE
     * ----------------------------------------------------------
     */
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Split PDF Online Free — Split Pages & Files",
      headline: "Split PDF Online Free",
      description:
        "Split PDF online for free. Separate PDF pages, extract page ranges, or split one PDF into multiple files.",
      inLanguage: "en",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${PAGE_URL}#webapplication`,
      },
      mainEntity: {
        "@id": `${PAGE_URL}#webapplication`,
      },
      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },

    /*
     * ----------------------------------------------------------
     * FAQ
     * ----------------------------------------------------------
     *
     * Keep FAQ content visible on the page.
     * This markup does NOT guarantee FAQ rich results.
     */
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function Page() {
  return (
    <div className="bg-[#FDF0EC]">
      {/* =====================================================
          JSON-LD
          ===================================================== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* ===================================================
            HERO + TOOL
            =================================================== */}
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <ToolConverter
            slug="split-pdf"
            toolOptions={["split_mode", "page_ranges"]}
            headline="Split PDF Online Free"
            description="Split PDF pages, extract specific page ranges, or divide one PDF into multiple files in seconds."
            icon="Scissors"
            accept=".pdf"
            multiple={false}
            theme={THEME}
            format={FORMATS}
          />
        </section>

        {/* ===================================================
            SEO CONTENT
            =================================================== */}
   
                    <PageThemeSync theme={THEME} />

        {/* ===================================================
            TOOL SUPPORT SECTIONS
            =================================================== */}
       
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
<ToolsGrid
          heading="More PDF Tools"
          currentSlug="split-pdf"
          theme={THEME}
        />
        <Features
          features={FEATURES}
          theme={THEME}
        />
<section className="mx-auto max-w-[960px] px-5 pb-12">
  <article className="max-w-none">
    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Split PDF Pages or Extract Specific Pages
    </h2>

    <p className="mb-6 text-base leading-7 text-gray-600">
      Need to separate a large PDF into smaller documents?
      FreePDFConvert lets you split PDF files online and extract
      the pages you need. Select individual pages, choose a
      custom page range, or divide a PDF into multiple files.
    </p>

    <p className="mb-6 text-base leading-7 text-gray-600">
      A PDF splitter is useful when you only need part of a
      document, want to share selected pages, or need to divide
      a large PDF into smaller documents.
    </p>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      How to Split a PDF Online
    </h2>

    <ol className="mb-6 list-decimal space-y-2 pl-6 text-base leading-7 text-gray-600">
      <li>
        <strong>Upload your PDF.</strong> Select the PDF document
        you want to split.
      </li>

      <li>
        <strong>Select the pages.</strong> Choose individual
        pages or the page ranges you want to extract.
      </li>

      <li>
        <strong>Split the PDF.</strong> Start the PDF splitting
        process.
      </li>

      <li>
        <strong>Download your files.</strong> Download the
        resulting PDF documents.
      </li>
    </ol>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      How to Split a PDF into Multiple Files
    </h2>

    <p className="mb-6 text-base leading-7 text-gray-600">
      You can split one PDF into multiple files when a document
      contains several sections, chapters, forms, invoices,
      reports, or other pages that need to be handled separately.
      Select the pages or ranges you need and create separate
      PDF documents.
    </p>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      How to Split PDF Pages into Separate Files
    </h2>

    <p className="mb-6 text-base leading-7 text-gray-600">
      If you need individual pages from a PDF, use the split
      option to separate the document into individual PDF files.
      This is useful for extracting selected pages or separating
      a multi-page document into smaller files.
    </p>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Extract Specific Pages from a PDF
    </h2>

    <p className="mb-6 text-base leading-7 text-gray-600">
      Extract only the pages you need instead of working with
      the entire document. Select the required page numbers or
      ranges and create a new PDF containing those pages.
    </p>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Why Split a PDF?
    </h2>

    <ul className="mb-6 list-disc space-y-2 pl-6 text-base leading-7 text-gray-600">
      <li>Separate selected pages from a large PDF.</li>
      <li>Create smaller PDF documents.</li>
      <li>Extract specific page ranges.</li>
      <li>Split a document into multiple files.</li>
      <li>Prepare selected pages for sharing or uploading.</li>
    </ul>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Split PDF Online on Any Device
    </h2>

    <p className="mb-6 text-base leading-7 text-gray-600">
      FreePDFConvert works directly in your web browser, so you
      can split PDF documents without installing desktop PDF
      software. Upload your document, select the pages you need,
      and download the resulting PDF files.
    </p>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      More Free PDF Tools
    </h2>

    <p className="mb-6 text-base leading-7 text-gray-600">
      After splitting a PDF, you can use other FreePDFConvert
      tools to organize, edit, or optimize your document.
    </p>
  </article>

  {/* =================================================
      INTERNAL LINK CLUSTER
      ================================================= */}
  <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {RELATED_LINKS.map((tool) => (
      <Link
        key={tool.href}
        href={tool.href}
        className="rounded-xl border border-slate-200 p-5 transition hover:border-slate-300"
      >
        <h3
          className="font-semibold text-slate-900"
          style={{ color: THEME.primary }}
        >
          {tool.label}
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          {tool.description}
        </p>
      </Link>
    ))}
  </div>
</section>
      
        <FAQ_split_pdf
          faqs={FAQS}
          theme={THEME}
        />

        

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}