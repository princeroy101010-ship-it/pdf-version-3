import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from "@/components/how-to";
import { Features } from "@/components/Features-home";
import { ToolsGrid } from "@/components/tools-grid";
import { PageThemeSync } from "@/context/theme-context";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://freepdfconvert.io";

const PAGE_URL = `${SITE_URL}/batch-pdf-converter`;

export const metadata = {
  title: "Batch PDF Converter – Convert Multiple Files to PDF",
  description:
    "Convert multiple Word, Excel, PowerPoint, JPG, PNG and other files to PDF online at once. Free batch PDF converter with fast processing and ZIP download.",
  keywords: [
    "batch pdf converter",
    "convert multiple files to pdf",
    "convert multiple files to pdf online",
    "batch convert files to pdf",
    "bulk pdf converter",
    "convert multiple documents to pdf",
    "multiple files to pdf converter",
    "batch convert to pdf online",
    "free batch pdf converter",
    "convert Word Excel PowerPoint to PDF",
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
    title: "Batch PDF Converter – Convert Multiple Files to PDF",
    description:
      "Convert multiple Word, Excel, PowerPoint and image files to PDF at once. Free online batch PDF converter with ZIP download.",
    url: PAGE_URL,
    siteName: "FreePDFConvert",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Batch PDF Converter – Convert Multiple Files to PDF",
    description:
      "Convert multiple files to PDF online at once. Fast, free batch PDF conversion with ZIP download.",
  },
};

const THEME = {
  primary: "#1E3A8A",
  light: "#EBF0FA",
};

const FORMATS = [
  "DOC",
  "DOCX",
  "XLS",
  "XLSX",
  "PPT",
  "PPTX",
  "JPG",
  "JPEG",
  "PNG",
  "TXT",
  "PDF",
];

const HOW_TO = [
  "Upload multiple Word, Excel, PowerPoint, image, or document files",
  "Click Start Batch Conversion to convert all selected files",
  "Download your converted PDF files together in a single ZIP",
];

const FEATURES = [
  "Convert Multiple Files at Once",
  "Word, Excel, PowerPoint & Image Support",
  "Fast Parallel Processing",
  "Download All PDFs in One ZIP",
  "No Software Installation Required",
  "100% Free Online PDF Conversion",
];

const FAQS = [
  {
    q: "Can I convert multiple files to PDF at once?",
    a: "Yes. You can upload multiple supported files and convert them to PDF in one batch instead of converting each file separately.",
  },
  {
    q: "What file formats can I convert to PDF?",
    a: "You can convert common Word, Excel, PowerPoint, image, text, and other supported document formats to PDF. Supported formats include DOC, DOCX, XLS, XLSX, PPT, PPTX, JPG, JPEG, PNG, and TXT.",
  },
  {
    q: "Can I convert Word, Excel, PowerPoint and images together?",
    a: "Yes. The batch PDF converter supports mixed file types, so you can upload Word, Excel, PowerPoint, JPG, PNG and other supported files together.",
  },
  {
    q: "Is this batch PDF converter free?",
    a: "Yes. You can use the online batch PDF converter for free without installing desktop PDF conversion software.",
  },
  {
    q: "How many files can I convert at once?",
    a: "You can convert up to 50 supported documents in one batch for free.",
  },
  {
    q: "How do I download multiple converted PDFs?",
    a: "After batch conversion finishes, you can download the converted PDF files together as a ZIP file.",
  },
];

const RELATED = [
  "word-to-pdf",
  "excel-to-pdf",
  "powerpoint-to-pdf",
  "jpg-to-pdf",
  "png-to-pdf",
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${PAGE_URL}#webapp`,
    name: "Batch PDF Converter",
    url: PAGE_URL,
    description:
      "Free online batch PDF converter for converting multiple Word, Excel, PowerPoint, image and document files to PDF at once.",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires a modern web browser",
    isAccessibleForFree: true,
    featureList: [
      "Batch PDF conversion",
      "Multiple file upload",
      "Word to PDF conversion",
      "Excel to PDF conversion",
      "PowerPoint to PDF conversion",
      "JPG to PDF conversion",
      "PNG to PDF conversion",
      "ZIP download",
    ],
  },

  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${PAGE_URL}#howto`,
    name: "How to convert multiple files to PDF",
    description:
      "Learn how to convert multiple Word, Excel, PowerPoint and image files to PDF online using a batch PDF converter.",
    totalTime: "PT2M",
    tool: [
      {
        "@type": "HowToTool",
        name: "Web browser",
      },
    ],
    step: HOW_TO.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: `Step ${index + 1}`,
      text: step,
      url: `${PAGE_URL}#step-${index + 1}`,
    })),
  },

  {
    "@context": "https://schema.org",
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
        name: "Batch PDF Converter",
        item: PAGE_URL,
      },
    ],
  },

  {
    "@context": "https://schema.org",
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
];

export default function Page() {
  return (
    <div className="bg-[#FDF0EC]">
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Main Batch PDF Converter */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="batch-pdf-heading"
        >
          <PageThemeSync theme={THEME} />
          <ToolConverter
            slug="batch-pdf-converter"
            headline="Batch PDF Converter"
            description="Convert multiple Word, Excel, PowerPoint, JPG, PNG and other supported files to PDF simultaneously."
            icon="Layers"
            accept=".doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.txt"
            multiple={true}
            formats={FORMATS}
            theme={THEME}

          />
        </section>

        {/* How It Works */}
        <section
          id="how-to-convert"
          aria-labelledby="how-to-convert-heading"
        >
          <HowTo steps={HOW_TO} theme={THEME} />
        </section>
<ToolsGrid
            heading="Related PDF Conversion Tools"
            currentSlug="batch-pdf-converter"
            theme={THEME}
          />
        {/* Features */}
        <section aria-labelledby="features-heading">
          <Features features={FEATURES} theme={THEME} />
        </section>

        {/* SEO Content - keeps the design clean while giving Google useful context */}
        <section className="mx-auto max-w-[960px] px-5 py-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
              Convert Multiple Files to PDF Online
            </h2>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-slate-600">
              <p>
                Our batch PDF converter lets you convert multiple files to PDF
                online in one simple workflow. Instead of converting Word,
                Excel, PowerPoint, images, and other documents one at a time,
                upload multiple files and process them together.
              </p>

              <p>
                You can use the batch converter to convert multiple Word
                documents, Excel spreadsheets, PowerPoint presentations, JPG
                images, PNG images, and other supported files into PDF. This
                makes it useful when you have several documents that need to be
                converted quickly.
              </p>

              <p>
                After conversion, download your PDF files together in a ZIP
                file. The tool works directly online, so there is no need to
                install additional PDF conversion software.
              </p>
            </div>

            <h2 className="mt-8 text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
              Supported File Types
            </h2>

            <p className="mt-3 text-[15px] leading-7 text-slate-600">
              Convert common document and image formats including{" "}
              <strong>DOC, DOCX, XLS, XLSX, PPT, PPTX, JPG, JPEG, PNG</strong>{" "}
              and <strong>TXT</strong> to PDF.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {FORMATS.map((format) => (
                <span
                  key={format}
                  className="rounded-lg bg-[#EBF0FA] px-3 py-1.5 text-sm font-medium text-[#1E3A8A]" style={{ color: THEME.primary }}
                >
                  {format}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          className="mx-auto max-w-[960px] px-5 pb-12"
          aria-labelledby="faq-heading"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2
              id="faq-heading"
              className="text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}
            >
              Batch PDF Converter FAQs
            </h2>

            <div className="mt-6 divide-y divide-slate-200">
              {FAQS.map((faq) => (
                <details key={faq.q} className="group py-5">
                  <summary className="cursor-pointer list-none pr-8 text-base font-semibold text-slate-900" style={{ color: THEME.primary }}>
                    {faq.q}
                  </summary>

                  <p className="mt-3 text-[15px] leading-7 text-slate-600">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Related Tools */}
        <section aria-label="Related PDF conversion tools">
          
        </section>
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}