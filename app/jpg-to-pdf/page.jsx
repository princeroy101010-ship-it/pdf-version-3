import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from "@/components/how-to";
import { Features } from "@/components/Features-home";
import { FAQS, FAQ_jpg_to_pdf } from "@/components/faq/Faqjpg-to-pdf";
import { ToolsGrid } from "@/components/tools-grid";
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from "@/context/theme-context";


const BASE_URL = "https://freepdfconvert.io";
const PAGE_URL = `${BASE_URL}/jpg-to-pdf`;

const THEME = {
  primary: "#7B3FA0",
  light: "#F3EDFA",
};

const FORMATS = ["JPG", "JPEG", "PDF"];

const HOW_TO = [
  "Upload your JPG or JPEG image from your Windows PC, Mac, Android phone, iPhone, or tablet.",
  "Choose your preferred page settings if available, then start the JPG to PDF conversion online.",
  "Download your converted PDF file and use it for sharing, printing, emailing, or storing your images as a document.",
];

const FEATURES = [
  "Convert JPG and JPEG images to PDF",
  "Works on Windows, Mac, Android and iPhone",
  "Combine multiple images into one PDF",
  "Simple browser-based conversion",
  "No desktop software installation required",
  "Fast and easy PDF creation",
];



const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "JPG to PDF Converter – Convert JPG Images to PDF Free",
      headline: "JPG to PDF Converter – Convert JPG Images to PDF Free",
      description:
        "Convert JPG and JPEG images to PDF online with FreePDFConvert. Create PDF files from images using a simple browser-based converter on Windows, Mac, Android and iPhone.",
      isPartOf: {
        "@id": `${BASE_URL}#website`,
      },
      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },
      about: {
        "@id": `${PAGE_URL}#application`,
      },
      inLanguage: "en-US",
    },

    {
      "@type": "WebSite",
      "@id": `${BASE_URL}#website`,
      url: BASE_URL,
      name: "FreePDFConvert",
      description: "Free online PDF conversion and PDF tools.",
      inLanguage: "en-US",
    },

    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#application`,
      name: "JPG to PDF Converter",
      url: PAGE_URL,
      description:
        "Online JPG and JPEG to PDF converter for creating PDF files from images.",
      applicationCategory: "UtilityApplication",
      operatingSystem:
        "Windows, macOS, Android, iOS, Linux",
      browserRequirements:
        "Requires a modern web browser with JavaScript enabled.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },

    {
      "@type": "HowTo",
      "@id": `${PAGE_URL}#howto`,
      name: "How to Convert JPG to PDF",
      description:
        "Learn how to convert JPG and JPEG images to PDF online using FreePDFConvert.",
      totalTime: "PT1M",
      estimatedCost: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: "0",
      },
      supply: [
        {
          "@type": "HowToSupply",
          name: "JPG or JPEG image",
        },
      ],
      tool: [
        {
          "@type": "HowToTool",
          name: "Web browser",
        },
      ],
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Upload a JPG image",
          text:
            "Upload a JPG or JPEG image from your computer, phone, tablet, or other supported device.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Convert JPG to PDF",
          text:
            "Start the JPG to PDF conversion using the online converter.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Download the PDF",
          text:
            "Download the converted PDF file when processing is complete.",
        },
      ],
    },

    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },

    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: BASE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "JPG to PDF",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export const metadata = {
  metadataBase: new URL(BASE_URL),

  title: "JPG to PDF Converter – Convert JPG Images to PDF Free",

  description:
    "Convert JPG and JPEG images to PDF online for free. Create PDF files from pictures on Windows, Mac, Android and iPhone with FreePDFConvert.",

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
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "FreePDFConvert",
    title: "JPG to PDF Converter – Convert JPG Images to PDF Free",
    description:
      "Convert JPG and JPEG images to PDF online for free. Create PDF files from pictures on Windows, Mac, Android and iPhone.",
    images: [
      {
        url: `${BASE_URL}/og-jpg-to-pdf.jpg`,
        width: 1200,
        height: 630,
        alt: "JPG to PDF Converter",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "JPG to PDF Converter – Convert JPG Images to PDF Free",
    description:
      "Convert JPG and JPEG images to PDF online for free on Windows, Mac, Android and iPhone.",
    images: [`${BASE_URL}/og-jpg-to-pdf.jpg`],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD),
        }}
      />

      <div className="bg-[#FDF0EC]">
        <SiteHeader theme={THEME} />

        {/* Hero / Converter */}
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <header className="mb-7 text-center">
            <h1
              className="text-3xl font-bold leading-tight md:text-4xl"
              style={{ color: THEME.primary }}
            >
              JPG to PDF Converter – Convert JPG Images to PDF Free
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
              Convert JPG and JPEG images to PDF online. Create PDF files
              from pictures on Windows, Mac, Android, iPhone and other
              supported devices without installing desktop software.
            </p>
          </header>

          <ToolConverter
            slug="jpg-to-pdf"
            headline="JPG to PDF Converter"
            description="Convert JPG and JPEG images into PDF files online."
            icon="Image"
            accept=".jpg,.jpeg"
            multiple={true}
            theme={THEME}
              formats={FORMATS}
          />
        </section>

 

        <HowTo
          steps={HOW_TO}
          theme={THEME}
          headline="How to Convert JPG to PDF"
        />
     <ToolsGrid
          heading="Related PDF & Image Tools"
          currentSlug="jpg-to-pdf"
          theme={THEME}
        />
        <Features
          features={FEATURES}
          theme={THEME}
        />
          <PageThemeSync theme={THEME} />

        <InternalResourceLinks
  currentSlug="jpg-to-pdf"
theme={THEME}
/>
       
        <section className="mx-auto max-w-[960px] px-5 py-12">
          <div className="prose prose-gray max-w-none">
            <h2
              className="text-2xl font-bold md:text-3xl"
              style={{ color: THEME.primary }}
            >
              How to Convert JPG to PDF on Windows, Mac & Android
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Converting a JPG image to PDF is useful when you need to
              share, print, store or organize pictures as documents.
              FreePDFConvert lets you convert JPG and JPEG images online
              directly from your browser.
            </p>

            <div className="mt-8 space-y-8">
              <article>
                <h3 className="text-xl font-semibold text-gray-900" style={{ color: THEME.primary }}>
                  How to Convert JPG to PDF on Windows 10 & 11
                </h3>

                <p className="mt-3 text-base leading-7 text-gray-600">
                  To convert JPG to PDF on Windows 10 or Windows 11,
                  open the converter in your browser and upload your JPG
                  or JPEG image. Start the conversion and download the
                  resulting PDF when processing is complete. You do not
                  need to install a desktop PDF converter.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold text-gray-900" style={{ color: THEME.primary }}>
                  How to Convert JPG to PDF on Android
                </h3>

                <p className="mt-3 text-base leading-7 text-gray-600">
                  On Android, open the JPG to PDF converter in a modern
                  mobile browser, select an image from your device, and
                  start the conversion. Download the PDF after processing
                  finishes and save or share it from your phone.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold text-gray-900" style={{ color: THEME.primary }}>
                  How to Convert a JPG to PDF on Mac
                </h3>

                <p className="mt-3 text-base leading-7 text-gray-600">
                  Mac users can open the converter in Safari, Chrome or
                  another supported browser and upload a JPG or JPEG
                  image. Start the conversion and download the generated
                  PDF file to your Mac.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold text-gray-900" style={{ color: THEME.primary }}>
                  How to Save a Picture as a PDF
                </h3>

                <p className="mt-3 text-base leading-7 text-gray-600" >
                  To save a picture as a PDF, upload the JPG or JPEG
                  image to the converter and start the conversion. Once
                  processing is finished, download the PDF and save it
                  wherever you need it.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold text-gray-900" style={{ color: THEME.primary }}>
                  How to Change a Photo to PDF
                </h3>

                <p className="mt-3 text-base leading-7 text-gray-600">
                  Changing a photo to PDF is straightforward. Upload
                  your supported JPG or JPEG photo, convert it online,
                  and download the resulting PDF document. This is useful
                  for sharing pictures as printable or document-style
                  files.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[960px] px-5 py-12">
          <header>
            <h2
              className="text-2xl font-bold md:text-3xl"
              style={{ color: THEME.primary }}
            >
              Why Use FreePDFConvert for JPG to PDF?
            </h2>

            <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600">
              FreePDFConvert provides a straightforward way to turn
              supported JPG and JPEG images into PDF files from a modern
              web browser.
            </p>
          </header>

          <ul className="mt-6 space-y-3 text-base leading-7 text-gray-600">
            <li>
              Convert JPG and JPEG images to PDF online.
            </li>

            <li>
              Use the converter on Windows, Mac, Android and iPhone.
            </li>

            <li>
              Convert images without installing desktop PDF software.
            </li>

            <li>
              Create PDF documents from supported image files.
            </li>

            <li>
              Use a simple browser-based conversion workflow.
            </li>

            <li>
              Download your converted PDF after processing.
            </li>
          </ul>
        </section>

        <FAQ_jpg_to_pdf
          faqs={FAQS}
          theme={THEME}
        />

   

        <SiteFooter />
      </div>
    </>
  );
}