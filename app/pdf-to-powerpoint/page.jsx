import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from "@/components/how-to";
import { Features } from "@/components/Features-home";
import { FAQS, FAQ_pdf_to_powerpoint } from "@/components/faq/Faqpdf-to-powerpoint";
import { ToolsGrid } from "@/components/tools-grid";
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from "@/context/theme-context";

export const metadata = {
  title: "PDF to PowerPoint Converter – Free PDF to PPT",
  description:
    "Convert PDF to PowerPoint online for free. Turn PDF pages into editable PPTX slides while preserving layouts, text, images, and formatting.",
  alternates: {
    canonical: "/pdf-to-powerpoint",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "PDF to PowerPoint Converter – Free PDF to PPT",
    description:
      "Convert PDF files to editable PowerPoint PPTX slides online. Fast, free, and easy to use.",
    type: "website",
    url: "/pdf-to-powerpoint",
  },
};

const THEME = {
  primary: "#D24726",
  light: "#FDF0EC",
};

const FORMATS = [ "pdf"];

const HOW_TO = [
  "Upload your PDF file using the converter above.",
  "Choose your PDF to PowerPoint conversion options and click Convert to PowerPoint.",
  "Download your converted PPTX presentation and open it in Microsoft PowerPoint.",
];

const FEATURES = [
  "Convert PDF to editable PowerPoint slides",
  "Preserve page layouts and slide dimensions",
  "Convert PDF text, images, and graphics",
  "Support for PPTX PowerPoint presentations",
  "Fast online PDF to PPT conversion",
  "Free PDF to PowerPoint conversion",
];



const RELATED = [
  "powerpoint-to-pdf",
  "pdf-to-word",
  "pdf-to-jpg",
  "images-to-ppt",
];

const FAQ_SCHEMA = FAQS.map((item) => ({
  "@type": "Question",
  name: item.q,
  acceptedAnswer: {
    "@type": "Answer",
    text: item.a,
  },
}));

export default function Page() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "PDF to PowerPoint Converter",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript and a modern web browser",
        description:
          "Online tool for converting PDF documents into PowerPoint PPTX presentations.",
        url: "/pdf-to-powerpoint",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "PDF to PowerPoint",
            item: "/pdf-to-powerpoint",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_SCHEMA,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <div className="min-h-screen bg-[#FDF0EC]">
        <SiteHeader theme={THEME} />

        <main>
          {/* =========================================================
              HERO + TOOL
          ========================================================== */}

          <section
            aria-labelledby="pdf-to-powerpoint-title"
            className="mx-auto max-w-[1100px] px-5 pt-10 pb-12"
          >
            <div className="mx-auto max-w-[900px] text-center">
              <h1
                id="pdf-to-powerpoint-title"
                className="text-2xl font-bold tracking-tight sm:text-2xl lg:text-3xl"style={{ color: THEME.primary }}
              >
                PDF to PowerPoint Converter
              </h1>

              <p className="mx-auto mt-4 max-w-760 text-base leading-7 text-muted-foreground sm:text-lg">
                Convert PDF to PowerPoint online and turn your PDF pages into
                editable PPTX slides. Upload your PDF, convert it to PPT, and
                download your PowerPoint presentation in seconds.
              </p>
            </div>

            <div className="mt-8">
              <ToolConverter
                slug="pdf-to-powerpoint"
                headline="Convert PDF to PowerPoint"
                description="Convert your PDF document into a PowerPoint PPTX presentation."
                icon="Presentation"
                accept=".pdf,application/pdf"
                formats={FORMATS}
                multiple={false}
                theme={THEME}
              />
            </div>

            <p className="mx-auto mt-5 max-w-3xl text-center text-sm text-muted-foreground">
              Free online PDF to PPT converter. No PowerPoint installation is
              required to start the conversion.
            </p>
          </section>

          {/* =========================================================
              SEO INTRODUCTION
          ========================================================== */}

       

   
          {/* =========================================================
              HOW TO
          ========================================================== */}

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
                              <PageThemeSync theme={THEME} />
          
    <ToolsGrid
            heading="More PDF & PowerPoint Tools"
            currentSlug="pdf-to-powerpoint"
             theme={THEME}
          />

   <Features
            features={FEATURES}
            theme={THEME}
          />
             <section className="border-y bg-muted/30">
            <div className="mx-auto max-w-[960px] px-5 py-12">
              <div className="prose prose-neutral mx-auto max-w-none">
                <h2 className="text-2xl font-bold sm:text-3xl" style={{ color: THEME.primary }}>
                  Convert PDF to PowerPoint Online
                </h2>

                <p className="mt-4 leading-7 text-muted-foreground">
                  Need to turn a PDF into a presentation? Our PDF to
                  PowerPoint converter lets you convert PDF files into
                  PowerPoint PPTX slides directly from your browser. Instead
                  of recreating each page manually, upload your PDF and let the
                  converter create a PowerPoint presentation from your
                  document.
                </p>

                <p className="mt-4 leading-7 text-muted-foreground">
                  Whether you need a{" "}
                  <strong>PDF to PPT converter</strong> for a business
                  presentation, report, lecture, proposal, or existing
                  document, the conversion process is simple: upload your PDF,
                  convert it, and download the resulting PowerPoint file.
                </p>

                <p className="mt-4 leading-7 text-muted-foreground">
                  The tool supports PDF to PPTX conversion and is designed to
                  preserve the original document's page proportions, text,
                  images, and visual layout as closely as possible.
                </p>
              </div>
            </div>
          </section>
          {/* =========================================================
              DETAILED SEO CONTENT
          ========================================================== */}

          <section className="mx-auto max-w-[960px] px-5 py-14">
            <div className="grid gap-10 md:grid-cols-2">
              <article>
                <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
                  How to Convert PDF to PowerPoint
                </h2>

                <div className="mt-5 space-y-5 text-muted-foreground">
                  <div>
                    <h3 className="font-semibold text-foreground" style={{ color: THEME.primary }}>
                      1. Upload your PDF
                    </h3>
                    <p className="mt-2 leading-7">
                      Select the PDF document you want to convert and upload it
                      to the PDF to PowerPoint converter.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground" style={{ color: THEME.primary }}>
                      2. Start the conversion
                    </h3>
                    <p className="mt-2 leading-7">
                      Start the conversion to transform your PDF pages into
                      PowerPoint slides.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground" style={{ color: THEME.primary }}>
                      3. Download your PPTX file
                    </h3>
                    <p className="mt-2 leading-7">
                      When processing is finished, download the generated
                      PowerPoint presentation and open it in Microsoft
                      PowerPoint or another compatible presentation application.
                    </p>
                  </div>
                </div>
              </article>

              <article>
                <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
                  Why Use a PDF to PPT Converter?
                </h2>

                <div className="mt-5 space-y-4 text-muted-foreground">
                  <p className="leading-7">
                    Converting PDF to PowerPoint can save time when you need to
                    reuse information from an existing PDF presentation,
                    document, report, or visual file.
                  </p>

                  <p className="leading-7">
                    Instead of manually copying content from every PDF page,
                    you can convert the document into a PowerPoint presentation
                    and continue working with the resulting slides.
                  </p>

                  <p className="leading-7">
                    This makes the tool useful for business presentations,
                    education, meetings, reports, proposals, training
                    materials, and other documents that need to be presented
                    as slides.
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* =========================================================
              FEATURES
          ========================================================== */}

       

          {/* =========================================================
              SUPPORTING KEYWORD CONTENT
          ========================================================== */}

          <section className="border-y bg-muted/30">
            <div className="mx-auto max-w-[960px] px-5 py-14">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold sm:text-3xl" style={{ color: THEME.primary }}>
                  PDF to PPTX Conversion
                </h2>

                <p className="mt-4 leading-7 text-muted-foreground">
                  PDF and PowerPoint are designed for different purposes. PDF
                  files are commonly used for sharing finished documents,
                  while PowerPoint is designed for presentations and slide
                  editing. A PDF to PPTX converter bridges that gap by turning
                  PDF pages into PowerPoint slides.
                </p>

                <p className="mt-4 leading-7 text-muted-foreground">
                  If you search for{" "}
                  <strong>PDF to PPT</strong>,{" "}
                  <strong>convert PDF to PPT</strong>, or{" "}
                  <strong>PDF to PowerPoint converter</strong>, the goal is
                  usually the same: transform a PDF into a PowerPoint
                  presentation that can be opened and edited in a presentation
                  application.
                </p>

                <p className="mt-4 leading-7 text-muted-foreground">
                  For the best compatibility with modern Microsoft PowerPoint
                  versions, PPTX is generally the preferred output format.
                </p>
              </div>
            </div>
          </section>

          {/* =========================================================
              FAQ
          ========================================================== */}
  <InternalResourceLinks
  currentSlug="pdf-to-powerpoint"
theme={THEME}
/>
          <section
            id="faq"
            className="scroll-mt-20"
          >
            <FAQ_pdf_to_powerpoint
              faqs={FAQS}
              theme={THEME}
            />
          </section>

          {/* =========================================================
              RELATED TOOLS
          ========================================================== */}

      

         
        </main>

        <SiteFooter theme={THEME} />
      </div>
    </>
  );
}