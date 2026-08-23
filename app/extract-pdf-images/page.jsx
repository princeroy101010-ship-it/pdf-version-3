import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolsGrid } from "@/components/tools-grid";
import { HowTo } from "@/components/how-to";
import { Features } from "@/components/Features-home";
import { FAQS,FAQ_extract_pdf_images } from "@/components/faq/Faqextract-pdf-image";
import { ToolConverter } from "@/components/tool-converter/client";
import { PageThemeSync } from "@/context/theme-context";

const THEME = {
  primary: "#7B3FA0",
  light: "#F3EDFA",
};

const FORMATS = ["PDF", "JPG", "PNG", "WEBP"];

const HOW_TO = [
  "Upload the PDF file you want to extract images from.",
  "Start the extraction process and let the tool find images in the PDF.",
  "Preview or download the extracted images.",
];

const FEATURES = [
  "Extract images from PDF online",
  "Keep extracted images in their available source quality",
  "Works with PDF files containing multiple images",
  "No desktop software installation required",
  "Simple browser-based extraction",
  "Free online PDF image extraction",
];

const FAQ_SCHEMA = FAQS.map((item) => ({
  "@type": "Question",
  name: item.q,
  acceptedAnswer: {
    "@type": "Answer",
    text: item.a,
  },
}));

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id":
        "https://freepdfconvert.io/extract-pdf-images#webapplication",
      name: "Extract Images from PDF",
      url: "https://freepdfconvert.io/extract-pdf-images",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires a modern web browser",
      description:
        "Online tool for extracting images from PDF files.",
    },

    {
      "@type": "BreadcrumbList",
      "@id":
        "https://freepdfconvert.io/extract-pdf-images#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://freepdfconvert.io/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Extract Images from PDF",
          item:
            "https://freepdfconvert.io/extract-pdf-images",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id":
        "https://freepdfconvert.io/extract-pdf-images#faq",
      mainEntity: FAQ_SCHEMA,
    },
  ],
};

export const metadata = {
  title: "Extract Images from PDF Online Free | FreePDFConvert",

  description:
    "Extract images from PDF files online for free. Easily extract images from PDF documents and download the available JPG, PNG, or other embedded images.",

  alternates: {
    canonical:
      "https://freepdfconvert.io/extract-pdf-images",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Extract Images from PDF Online Free | FreePDFConvert",
    description:
      "Extract images from PDF files online for free. Upload a PDF and download the available embedded images.",
    url:
      "https://freepdfconvert.io/extract-pdf-images",
    siteName: "FreePDFConvert",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Extract Images from PDF Online Free | FreePDFConvert",
    description:
      "Extract images from PDF files online and download the available images.",
  },
};

export default function Page() {
  return (
    <div className="bg-[#FDF0EC]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* =========================================================
            PRIMARY TOOL
        ========================================================== */}

        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-10"
          aria-labelledby="extract-images-from-pdf-heading"
        >
          <ToolConverter
            slug="extract-pdf-images"
            accept=".pdf,application/pdf"
            headline="Extract Images from PDF"
            description="Extract images from PDF files online and download the available images."
            icon="Images"
            formats={FORMATS}
            multiple={false}
            theme={THEME}
          />
        </section>

        {/* =========================================================
            INTRODUCTION
        ========================================================== */}

        

    

        {/* =========================================================
            FAQ
        ========================================================== */}

        <section
          className="mx-auto max-w-[900px] px-5 py-12"
          aria-labelledby="extract-pdf-images-faq"
        >
          

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>
        <section className="pb-8">
          <ToolsGrid
            heading="Related PDF Tools"
            currentSlug="extract-pdf-images"
            theme={THEME}
          />
        </section>
 <Features
          features={FEATURES}
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
       <section className="mx-auto max-w-[900px] px-5 pb-12">
  <div className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Why Extract Images from a PDF?
    </h2>

    <p className="mb-6 leading-7">
      PDF documents often contain images that are useful on their own.
      Extracting those images can save time when you need to reuse a
      photograph, illustration, chart, logo, or other visual element.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      Common reasons to extract PDF images
    </h3>

    <ul className="mb-6 list-disc space-y-2 pl-6">
      <li>Reuse photographs contained in a PDF</li>
      <li>Save diagrams or illustrations as image files</li>
      <li>Extract logos from PDF documents</li>
      <li>Reuse charts and visual content</li>
      <li>Get images from reports or presentations</li>
      <li>Move PDF images into another design or document</li>
      <li>Avoid taking screenshots of individual PDF pages</li>
    </ul>
  </div>
</section>

<section className="mx-auto max-w-[900px] px-5 pb-12">
  <div className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Extract Images from PDF Online
    </h2>

    <p className="mb-6 leading-7">
      Need to extract images from a PDF? FreePDFConvert lets you
      extract available images from PDF documents online without
      installing desktop software. Upload your PDF and use the
      extractor to find and download the images contained in the
      document.
    </p>

    <p className="mb-6 leading-7">
      This can be useful when a PDF contains photographs, diagrams,
      illustrations, screenshots, logos, charts, or other images that
      you want to use separately from the original document.
    </p>

    <p className="leading-7">
      Instead of manually taking screenshots of every page, an image
      extractor can identify images stored in the PDF and make them
      available as separate image files.
    </p>
  </div>
</section>

{/* =========================================================
    EXTRACT VS SCREENSHOT
========================================================== */}

<section className="mx-auto max-w-[900px] px-5 py-12">
  <div className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Extracting Images vs Taking Screenshots
    </h2>

    <p className="mb-6 leading-7">
      Taking a screenshot captures what is displayed on the screen,
      while extracting an embedded image attempts to retrieve the
      image data stored inside the PDF. For PDFs containing original
      embedded images, direct extraction can avoid the extra
      resizing or screen-capture step.
    </p>

    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr>
            <th className="border px-4 py-3 font-semibold">
              Method
            </th>

            <th className="border px-4 py-3 font-semibold">
              Best for
            </th>

            <th className="border px-4 py-3 font-semibold">
              Main limitation
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="border px-4 py-3">
              Image extraction
            </td>

            <td className="border px-4 py-3">
              Embedded images
            </td>

            <td className="border px-4 py-3">
              Images may not exist as separate embedded objects
            </td>
          </tr>

          <tr>
            <td className="border px-4 py-3">
              Screenshot
            </td>

            <td className="border px-4 py-3">
              Visible page content
            </td>

            <td className="border px-4 py-3">
              Quality depends on display resolution and capture
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

{/* =========================================================
    QUALITY / PDF TYPES
========================================================== */}

<section className="mx-auto max-w-[900px] px-5 pb-12">
  <div className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      What Happens When You Extract an Image from a PDF?
    </h2>

    <p className="mb-6 leading-7">
      A PDF can contain text, vector graphics, raster images, fonts,
      and other objects. When a PDF contains an embedded raster image,
      an extractor can retrieve that image separately rather than
      converting the entire PDF page into a screenshot.
    </p>

    <p className="mb-6 leading-7">
      The resulting image quality depends on the image stored in the
      original PDF. If the original document already contains a
      compressed or low-resolution image, extraction cannot recreate
      detail that was not stored in the source.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      PDFs with many images
    </h3>

    <p className="mb-6 leading-7">
      A document such as a brochure, presentation, catalog, or report
      may contain many separate images. Extracting them can be more
      convenient than saving each image manually.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      PDFs made from scanned pages
    </h3>

    <p className="leading-7">
      A scanned PDF may contain full-page scans rather than separate
      embedded photographs or illustrations. In that situation, the
      available image objects can differ from the visual content you
      see on each page.
    </p>
  </div>
</section>

{/* =========================================================
    WINDOWS / MAC / MOBILE
========================================================== */}

<section className="mx-auto max-w-[900px] px-5 pb-12">
  <div className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Extract Images from PDF on Windows, Mac, or iPhone
    </h2>

    <p className="mb-6 leading-7">
      You can use an online PDF image extractor from a supported
      browser instead of installing a dedicated PDF application.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      Extract images from PDF on Windows
    </h3>

    <p className="mb-6 leading-7">
      Open the extractor in your browser, upload the PDF, start the
      extraction, and download the available images.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      Extract images from PDF on Mac
    </h3>

    <p className="mb-6 leading-7">
      Mac users can follow the same browser-based process. Upload the
      document and download the images returned by the extractor.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      Extract images from PDF on iPhone
    </h3>

    <p className="leading-7">
      On supported mobile browsers, upload the PDF to the online
      extractor and download the resulting images after processing.
    </p>
  </div>
</section>

{/* =========================================================
    ONLINE / FREE
========================================================== */}

<section className="mx-auto max-w-[900px] px-5 pb-12">
  <div className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Free Online PDF Image Extractor
    </h2>

    <p className="mb-6 leading-7">
      FreePDFConvert provides a simple way to extract images from PDF
      files online. The browser-based workflow means you can work with
      supported PDF files without installing separate image extraction
      software.
    </p>

    <p className="leading-7">
      Upload the document above to get started.
    </p>
  </div>
</section>

        <section
          className="mx-auto max-w-[900px] px-5 pb-12"
          aria-labelledby="extract-images-faq"
        >
          <div className="prose prose-neutral max-w-none mb-8">
            <h2 id="extract-images-faq" style={{ color: THEME.primary }}>
              Extract Images from PDF FAQs
            </h2>

            <p>
              Answers to common questions about extracting images from PDF
              documents online.
            </p>
          </div>

          <FAQ_extract_pdf_images
            faqs={FAQS}
            theme={THEME}
          />
        </section>

        {/* =========================================================
            RELATED TOOLS
        ========================================================== */}

        
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}