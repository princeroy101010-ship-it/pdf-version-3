import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolsGrid } from "@/components/tools-grid";
import { HowTo } from "@/components/how-to";
import { Features } from "@/components/Features-home";
import { ToolConverter } from "@/components/tool-converter/client";
import { FAQ, HOME_FAQS } from "@/components/Faqdata";

const THEME = {
  primary: "#D24726",
  light: "#FDF0EC",
};

const SITE_URL = "https://freepdfconvert.io";
const SITE_NAME = "FreePDFConvert";

const FORMATS = [
  "pdf",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
  "jpg",
  "jpeg",
  "png",
  "webp",
  "bmp",
  "tif",
  "tiff",
  "txt",
  "rtf",
  "odt",
  "ods",
  "odp",
];

const ACCEPT = FORMATS.map((format) => `.${format}`).join(",");

/* -------------------------------------------------------------------------- */
/* Metadata                                                                   */
/* -------------------------------------------------------------------------- */

export const metadata = {
  title: "Free PDF Converter – Convert PDF Files Online Free",

  description:
    "Convert PDF files to Word, JPG, Excel and more online for free. Merge, split, compress and create PDFs quickly with FreePDFConvert.",

  keywords: [
    "free PDF converter",
    "PDF converter online",
    "convert PDF to Word",
    "convert PDF to JPG",
    "convert PDF to Excel",
    "merge PDF",
    "split PDF",
    "compress PDF",
    "PDF tools online",
  ],

  alternates: {
    canonical: "/",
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
    title: "Free PDF Converter – Convert PDF Files Online Free",
    description:
      "Convert PDF files to Word, JPG, Excel and more online for free. Merge, split, compress and create PDFs with FreePDFConvert.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FreePDFConvert free online PDF converter",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Free PDF Converter – Convert PDF Files Online Free",
    description:
      "Convert PDF files to Word, JPG, Excel and more online for free with FreePDFConvert.",
    images: ["/og-image.png"],
  },
};

/* -------------------------------------------------------------------------- */
/* Structured Data                                                            */
/* -------------------------------------------------------------------------- */

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description:
        "Free online PDF conversion and PDF management tools.",
      inLanguage: "en-US",
    },

    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/og-image.png`,
      },
    },

    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#application`,
      name: "FreePDFConvert",
      url: SITE_URL,
      description:
        "Free online PDF converter and PDF management tools for converting, merging, splitting, compressing, and creating PDF files.",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires a modern web browser with JavaScript enabled.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },

    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "Free PDF Converter – Convert PDF Files Online Free",
      description:
        "Convert PDF files to Word, JPG, Excel and more online for free. Merge, split, compress and create PDFs with FreePDFConvert.",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#application`,
      },
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en-US",
    },

    {
      "@type": "HowTo",
      "@id": `${SITE_URL}/#how-to-convert`,
      name: "How to convert a PDF online",
      description:
        "Learn how to convert a PDF file online using FreePDFConvert.",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Choose a PDF tool",
          text: "Select the PDF conversion or PDF management tool you need.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Upload your file",
          text: "Upload the PDF or supported document you want to process.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Process the file",
          text: "Start the conversion or PDF operation and wait for processing to finish.",
        },
        {
          "@type": "HowToStep",
          position: 4,
          name: "Download the result",
          text: "Download the processed file when the operation is complete.",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: HOME_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Homepage                                                                   */
/* -------------------------------------------------------------------------- */

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDF0EC]">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <SiteHeader />

      <main>
        {/* ---------------------------------------------------------------- */}
        {/* Primary Converter / H1                                           */}
        {/* ---------------------------------------------------------------- */}

        <section
          className="mx-auto max-w-[960px] px-5 pt-10 mt-8"
          aria-labelledby="pdf-converter-heading"
        >
          <ToolConverter
            headline="Free PDF Converter"
            description="Convert PDF files to Word, JPG, Excel and more — or convert documents and images to PDF. Free, fast and easy to use with no signup required."
            icon="FileText"
            theme={THEME}
            accept={ACCEPT}
            slug="pdf-converter"
            formats={FORMATS}
          />
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Introduction / SEO Content                                      */}
        {/* ---------------------------------------------------------------- */}

        <section
          className="mx-auto max-w-[960px] px-5 py-14"
          aria-labelledby="free-pdf-tools-heading"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="free-pdf-tools-heading"
              className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl"
            >
              Free Online PDF Tools
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#667085] sm:text-base">
              FreePDFConvert provides simple online tools for working with PDF
              documents. Convert PDFs to popular formats such as Word, JPG and
              Excel, or create PDFs from documents and images.
            </p>

            <p className="mt-4 text-[15px] leading-7 text-[#667085] sm:text-base">
              You can also use our PDF tools to merge multiple documents,
              split PDF files, compress large documents, and perform other
              common PDF tasks directly in your browser.
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* How It Works                                                     */}
        {/* ---------------------------------------------------------------- */}

        <section aria-labelledby="how-it-works-heading">
          <div className="mx-auto max-w-[960px] px-5">
            <h2
              id="how-it-works-heading"
              className="sr-only"
            >
              How to convert PDF files online
            </h2>
          </div>

          <HowTo theme={THEME} />
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Tools                                                             */}
        {/* ---------------------------------------------------------------- */}

        <section
          className="mx-auto max-w-[1200px] px-5 py-8"
          aria-labelledby="all-pdf-tools-heading"
        >
          <h2
            id="all-pdf-tools-heading"
            className="sr-only"
          >
            All Free PDF Tools
          </h2>

          <ToolsGrid heading="Free PDF Tools" />
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Features                                                          */}
        {/* ---------------------------------------------------------------- */}

        <section aria-labelledby="why-freepdfconvert-heading">
          <div className="mx-auto max-w-[960px] px-5">
            <h2
              id="why-freepdfconvert-heading"
              className="sr-only"
            >
              Why use FreePDFConvert
            </h2>
          </div>

          <Features theme={THEME} />
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Trust / Privacy Content                                          */}
        {/* ---------------------------------------------------------------- */}

        <section className="border-y border-[#eadbd6] bg-white">
          <div className="mx-auto max-w-[960px] px-5 py-14">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                Simple PDF Tools With Privacy in Mind
              </h2>

              <p className="mt-4 text-[15px] leading-7 text-[#667085] sm:text-base">
                FreePDFConvert is designed to make common PDF tasks easier
                without requiring a desktop application. Use the tools
                directly from your browser to convert and process supported
                files.
              </p>

              <p className="mt-4 text-[15px] leading-7 text-[#667085] sm:text-base">
                File processing and retention can depend on the specific tool
                and technical implementation. For details about information
                handling, cookies, analytics, and uploaded files, review our{" "}
                <a
                  href="/privacy"
                  className="font-semibold text-[#D24726] hover:underline"
                >
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* FAQ                                                               */}
        {/* ---------------------------------------------------------------- */}

        <section
          className="bg-[#FDF0EC]"
          aria-labelledby="faq-heading"
        >
          <div className="mx-auto max-w-[960px] px-5 pt-10">
            <h2
              id="faq-heading"
              className="sr-only"
            >
              Frequently Asked Questions About PDF Conversion
            </h2>
          </div>

          <FAQ theme={THEME} />
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Helpful Links                                                     */}
        {/* ---------------------------------------------------------------- */}

        <section className="border-t border-[#eadbd6] bg-white">
          <div className="mx-auto max-w-[960px] px-5 py-12">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-2xl font-bold text-[#111827]">
                Learn More About FreePDFConvert
              </h2>

              <p className="mt-3 text-[15px] leading-7 text-[#667085]">
                Learn how our tools work and review important information
                about using FreePDFConvert.
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href="/docs"
                  className="rounded-lg border border-[#ddd] bg-white px-4 py-3 text-sm font-medium text-[#333] transition hover:border-[#D24726] hover:text-[#D24726]"
                >
                  Documentation
                </a>

                <a
                  href="/privacy"
                  className="rounded-lg border border-[#ddd] bg-white px-4 py-3 text-sm font-medium text-[#333] transition hover:border-[#D24726] hover:text-[#D24726]"
                >
                  Privacy Policy
                </a>

                <a
                  href="/terms"
                  className="rounded-lg border border-[#ddd] bg-white px-4 py-3 text-sm font-medium text-[#333] transition hover:border-[#D24726] hover:text-[#D24726]"
                >
                  Terms of Service
                </a>

                <a
                  href="/contact"
                  className="rounded-lg border border-[#ddd] bg-white px-4 py-3 text-sm font-medium text-[#333] transition hover:border-[#D24726] hover:text-[#D24726]"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}