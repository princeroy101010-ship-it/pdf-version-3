import Script from "next/script";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolConverter } from "@/components/tool-converter/client";

import { ToolsGrid } from "@/components/tools-grid";
import { FAQ_duplicate_pdf_pages,FAQS } from "@/components/faq/Faqduplicate-pdf-pages";
import { PageThemeSync } from "@/context/theme-context";


// ============================================================
// SEO / SITE CONFIG
// ============================================================

// IMPORTANT:
// Set NEXT_PUBLIC_SITE_URL in your production environment.
// Example:
// NEXT_PUBLIC_SITE_URL=https://freepdfconvert.io

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

const PAGE_PATH = "/duplicate-pdf-pages";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const SITE_NAME = "https://freepdfconvert.io";


// ============================================================
// METADATA
// ============================================================

export const metadata = {
  title: "Duplicate PDF Pages Online — Copy PDF Pages Free",

  description:
    "Duplicate PDF pages online for free. Copy a PDF page, make extra copies, and place duplicated pages anywhere in your document.",

  alternates: {
    canonical: PAGE_URL,
  },

  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },

  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Duplicate PDF Pages Online — Copy PDF Pages Free",
    description:
      "Duplicate PDF pages online for free. Copy a PDF page, make extra copies, and place duplicated pages anywhere in your document.",
    siteName: SITE_NAME,
  },

  twitter: {
    card: "summary_large_image",
    title: "Duplicate PDF Pages Online — Copy PDF Pages Free",
    description:
      "Duplicate PDF pages online for free. Copy a PDF page, make extra copies, and place duplicated pages anywhere in your document.",
  },
};


// ============================================================
// THEME
// ============================================================

const THEME = {
  primary: "#1E3A8A",
  light: "#EBF0FA",
};


// ============================================================
// TOOL DATA
// ============================================================

const FORMATS = ["PDF"];


// ============================================================
// HOW TO
// ============================================================

const HOW_TO = [
  "Upload your PDF document.",
  "Select the page or pages you want to duplicate.",
  "Choose how many copies you want to create.",
  "Arrange the duplicated pages in the desired position.",
  "Download your updated PDF.",
];


// ============================================================
// FEATURES
// ============================================================

const FEATURES = [
  "Duplicate specific PDF pages",
  "Copy one or multiple pages",
  "Choose multiple copies",
  "Visual page thumbnail selection",
  "Keep duplicated pages in your chosen order",
  "Fast online PDF processing",
  "No registration required",
];


// ============================================================
// FAQ
// ============================================================



// ============================================================
// RELATED TOOLS
// ============================================================

const RELATED = [
  "reorder-pdf-pages",
  "delete-pdf-pages",
  "merge-pdf",
  "edit-pdf",
];


// ============================================================
// STRUCTURED DATA
// ============================================================

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Duplicate PDF Pages Online — Copy PDF Pages Free",
      description:
        "Duplicate PDF pages online for free. Copy a PDF page, make extra copies, and place duplicated pages anywhere in your document.",
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        url: SITE_URL,
        name: SITE_NAME,
      },
      mainEntity: {
        "@id": `${PAGE_URL}#application`,
      },
    },

    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}#application`,
      name: "Duplicate PDF Pages",
      url: PAGE_URL,
      description:
        "Online tool to duplicate, copy, and create additional copies of selected pages inside a PDF document.",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      browserRequirements: "Requires a modern web browser with JavaScript enabled.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "Duplicate PDF pages",
        "Copy a PDF page",
        "Duplicate multiple PDF pages",
        "Create multiple page copies",
        "Rearrange duplicated pages",
        "Download the updated PDF",
      ],
    },

    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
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
          name: "PDF Tools",
          item: `${SITE_URL}/pdf-tools`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Duplicate PDF Pages",
          item: PAGE_URL,
        },
      ],
    },
  ],
};


export default function Page() {
  return (
    <div className="bg-[#FDF0EC]">
      {/* ======================================================
          STRUCTURED DATA
      ======================================================= */}

      <Script
        id="duplicate-pdf-pages-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />


      {/* ======================================================
          HEADER
      ======================================================= */}

      <SiteHeader theme={THEME} />


      {/* ======================================================
          MAIN TOOL
      ======================================================= */}

      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="duplicate-pdf-pages-heading"
        >
                    <PageThemeSync theme={THEME} />
          
          <ToolConverter
            slug="duplicate-pdf-pages"
            toolOptions={["pages"]}
            headline="Duplicate PDF Pages"
            description="Duplicate, copy, and create additional copies of selected pages in your PDF."
            icon="Layers"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>



   <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
   <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="duplicate-pdf-pages"
          theme={THEME}
        />

        {/* ====================================================
            FEATURES
        ===================================================== */}

        <Features
          features={FEATURES}
          theme={THEME}
        />


        {/* ====================================================
            FAQ
        ===================================================== */}

      {/* ====================================================
    SEO INTRODUCTION
===================================================== */}

<section className="mx-auto max-w-[900px] px-5 pb-12">
  <div className="prose prose-slate max-w-none">
    <h2 className="text-2xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      Duplicate PDF Pages Online
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      Need to <strong>duplicate PDF pages</strong> without recreating
      your document? Use this free online PDF page duplication tool to
      copy a single page or create multiple copies of selected pages.
      You can select the pages you need, choose how many copies to
      create, arrange them in your preferred order, and download the
      updated PDF.
    </p>

    <p className="mt-4 text-base leading-7 text-slate-700">
      This tool is useful when you need to{" "}
      <strong>duplicate a PDF page</strong>, make a copy of a page
      inside a PDF, create repeated forms or invoices, or add the same
      page more than once to an existing document.
    </p>
  </div>
</section>


{/* ====================================================
    HOW TO SECTION
===================================================== */}

<section className="mx-auto max-w-[900px] px-5 py-12">
  <div className="prose prose-slate max-w-none">
    <h2 className="text-2xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      How to Duplicate a Page in PDF
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      You can <strong>duplicate a page in PDF</strong> in a few
      simple steps. Select the page you want to copy and create as
      many additional copies as you need.
    </p>

    <ol className="mt-4 space-y-2 pl-6 text-base leading-7 text-slate-700">
      <li>Upload the PDF document you want to edit.</li>

      <li>Select the page or pages you want to duplicate.</li>

      <li>Choose the number of copies you want to create.</li>

      <li>Arrange the duplicated pages in the desired position.</li>

      <li>Download your updated PDF document.</li>
    </ol>

    <p className="mt-4 text-base leading-7 text-slate-700">
      This makes it easy to <strong>copy a page in PDF</strong>{" "}
      without duplicating the entire document.
    </p>
  </div>
</section>


{/* ====================================================
    USE CASES / CONTENT DEPTH
===================================================== */}

<section className="mx-auto max-w-[900px] px-5 py-12">
  <div className="prose prose-slate max-w-none">
    <h2 className="text-2xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      What Can You Use Duplicate PDF Pages For?
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      Duplicating pages can be useful for many common PDF editing
      tasks. For example, you can create extra copies of a form,
      repeat an invoice page, duplicate a flyer, create additional
      copies of a worksheet, or repeat a template page inside a
      document.
    </p>

    <h3 className="mt-8 text-xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      Duplicate One PDF Page
    </h3>

    <p className="mt-3 text-base leading-7 text-slate-700">
      If you only need another copy of one page, select that page and
      create a duplicate instead of rebuilding the document from
      scratch.
    </p>

    <h3 className="mt-8 text-xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      Duplicate Multiple PDF Pages
    </h3>

    <p className="mt-3 text-base leading-7 text-slate-700">
      When several pages need to be repeated, select the required
      pages and create additional copies in the same document.
    </p>

    <h3 className="mt-8 text-xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      Make a Copy of a PDF Page
    </h3>

    <p className="mt-3 text-base leading-7 text-slate-700">
      If your goal is simply to{" "}
      <strong>make a copy of a PDF page</strong>, the tool lets you
      select the page directly and create another copy.
    </p>
  </div>
</section>

        <FAQ_duplicate_pdf_pages
          faqs={FAQS}
          theme={THEME}
        />


        {/* ====================================================
            RELATED TOOLS
        ===================================================== */}

     

      </main>


      {/* ======================================================
          FOOTER
      ======================================================= */}

      <SiteFooter theme={THEME}/>
    </div>
  );
}