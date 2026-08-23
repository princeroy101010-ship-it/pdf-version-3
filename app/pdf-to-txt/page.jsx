import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from "@/components/how-to";
import { Features } from "@/components/Features-home";
import { FAQS, FAQ_pdf_to_txt } from "@/components/faq/Faqpdf-to-txt";
import { ToolsGrid } from "@/components/tools-grid";
import { PageThemeSync } from "@/context/theme-context";

const CANONICAL_URL = "https://freepdfconvert.io/pdf-to-txt";

export const metadata = {
  title: "PDF to TXT Converter – Convert PDF to Text Online Free",
  description:
    "Convert PDF to TXT online for free. Extract text from PDF files and download a plain TXT file quickly and easily.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: "PDF to TXT Converter – Convert PDF to Text Online Free",
    description:
      "Convert PDF to TXT online for free. Extract text from PDF files and download a plain TXT file quickly and easily.",
    url: CANONICAL_URL,
    siteName: "FreePDFConvert",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "PDF to TXT Converter – Convert PDF to Text Online Free",
    description:
      "Convert PDF to TXT online for free and extract text from PDF files.",
  },
};

const THEME = {
  primary: "#2B579A",
  light: "#EFF4FB",
};

const FORMATS = ["PDF", "TXT"];

const HOW_TO = [
  "Upload your PDF file to the PDF to TXT converter.",
  "Click Convert to TXT to extract the text from your PDF.",
  "Download your TXT file when the conversion is complete.",
];

const FEATURES = [
  "Convert PDF to TXT online",
  "Extract plain text from PDF files",
  "Download a lightweight TXT file",
  "Simple PDF text conversion",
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
      "@type": "WebPage",
      "@id": `${CANONICAL_URL}#webpage`,
      url: CANONICAL_URL,
      name: "PDF to TXT Converter – Convert PDF to Text Online Free",
      description:
        "Convert PDF to TXT online for free and extract text from PDF files.",
      isPartOf: {
        "@type": "WebSite",
        name: "FreePDFConvert",
        url: "https://freepdfconvert.io",
      },
      breadcrumb: {
        "@id": `${CANONICAL_URL}#breadcrumb`,
      },
      mainEntity: {
        "@id": `${CANONICAL_URL}#application`,
      },
    },

    {
      "@type": "WebApplication",
      "@id": `${CANONICAL_URL}#application`,
      name: "PDF to TXT Converter",
      url: CANONICAL_URL,
      description:
        "Free online PDF to TXT converter for extracting text from PDF documents and downloading TXT files.",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      browserRequirements:
        "Requires a modern web browser with JavaScript enabled.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "PDF to TXT conversion",
        "PDF text extraction",
        "TXT file download",
        "Online PDF conversion",
      ],
    },

    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://freepdfconvert.io",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PDF to TXT",
          item: CANONICAL_URL,
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": `${CANONICAL_URL}#faq`,
      mainEntity: FAQ_SCHEMA,
    },
  ],
};

export default function Page() {
  return (
    <div className="bg-[#FDF0EC]">
      <SiteHeader theme={THEME} />

      <main>
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mx-auto max-w-[960px] px-5 pt-6 text-sm text-gray-600"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:underline">
                Home
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li className="font-medium text-gray-900">
              PDF to TXT
            </li>
          </ol>
        </nav>

        {/* Main Converter */}
        <section className="mx-auto max-w-[960px] px-5 pt-8 pb-12">
          <ToolConverter
            slug="pdf-to-txt"
            headline="PDF to TXT Converter"
            description="Convert PDF to TXT online and extract text from PDF files into a plain TXT document."
            icon="FileText"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

        {/* How To */}
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
                     <PageThemeSync theme={THEME} />
 
        <ToolsGrid
          heading="Related PDF Conversion Tools"
          currentSlug="pdf-to-txt"
          theme={THEME}
        />
        {/* Features */}
        <Features
          features={FEATURES}
          theme={THEME}
        />

        {/* SEO Content */}
        <section className="mx-auto max-w-[960px] px-5 py-12">
          <div className="max-w-none">

            <h2 className="mb-3 text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
              Convert PDF to TXT Online
            </h2>

            <p className="mb-6 text-base leading-7 text-slate-600">
              Use our{" "}
              <strong className="font-semibold text-slate-800">
                PDF to TXT converter
              </strong>{" "}
              to convert PDF documents into plain text files online. A TXT
              file is useful when you need the text content of a PDF without
              the original page layout, images, or other visual elements.
            </p>

            <p className="mb-8 text-base leading-7 text-slate-600">
              To{" "}
              <strong className="font-semibold text-slate-800">
                convert PDF to TXT
              </strong>
              , upload your PDF above, start the conversion, and download the
              resulting TXT file. The process is designed to provide a simple
              way to extract text from a PDF without installing additional
              desktop software.
            </p>

            <h2 className="mb-3 text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
              PDF to TXT File Converter
            </h2>

            <p className="mb-8 text-base leading-7 text-slate-600">
              If you need a{" "}
              <strong className="font-semibold text-slate-800">
                PDF to TXT file
              </strong>
              , the converter above can turn a supported PDF document into a
              plain text file. TXT files are lightweight and can be opened in
              common text editors and applications.
            </p>

            <h2 className="mb-3 text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
              How to Convert a PDF to TXT
            </h2>

            <p className="mb-4 text-base leading-7 text-slate-600">
              Wondering{" "}
              <strong className="font-semibold text-slate-800">
                how to convert a PDF to TXT
              </strong>
              ? The process is simple:
            </p>

            <ol className="mb-6 list-decimal space-y-2 pl-6 text-base leading-7 text-slate-600">
              <li>
                Upload the PDF file you want to convert.
              </li>

              <li>
                Start the PDF to TXT conversion using the converter above.
              </li>

              <li>
                Download the converted TXT file.
              </li>
            </ol>

            <p className="mb-8 text-base leading-7 text-slate-600">
              This workflow also covers searches such as{" "}
              <strong className="font-semibold text-slate-800">
                how to change PDF to TXT
              </strong>{" "}
              and{" "}
              <strong className="font-semibold text-slate-800">
                how to convert a PDF to TXT file
              </strong>
              .
            </p>

            <h2 className="mb-3 text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
              PDF to TXT Format Conversion
            </h2>

            <p className="mb-8 text-base leading-7 text-slate-600">
              Converting PDF to TXT changes the document into a plain-text
              format. This can be useful when you want text that is easier to
              edit, search, copy, process, or use with text-based applications.
            </p>

            <h2 className="mb-3 text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
              Other Free PDF Conversion Tools
            </h2>

            <p className="mb-4 text-base leading-7 text-slate-600">
              Need a different file format? Try these related FreePDFConvert
              tools:
            </p>

            <ul className="list-disc space-y-2 pl-6 text-base leading-7 text-slate-600">
              <li>
                <Link
                  href="/pdf-to-word"
                  className="font-medium text-blue-700 hover:underline"
                >
                  PDF to Word Converter
                </Link>
              </li>

              <li>
                <Link
                  href="/pdf-to-rtf"
                  className="font-medium text-blue-700 hover:underline"
                >
                  PDF to RTF Converter
                </Link>
              </li>

              <li>
                <Link
                  href="/txt-to-pdf"
                  className="font-medium text-blue-700 hover:underline"
                >
                  TXT to PDF Converter
                </Link>
              </li>

              <li>
                <Link
                  href="/word-to-pdf"
                  className="font-medium text-blue-700 hover:underline"
                >
                  Word to PDF Converter
                </Link>
              </li>
            </ul>

          </div>
        </section>

        {/* FAQ */}
        <FAQ_pdf_to_txt
          faqs={FAQS}
          theme={THEME}
        />

      
      </main>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <SiteFooter  theme={THEME} />
    </div>
  );
}