import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolsGrid } from "@/components/tools-grid";

import {HowTo} from "@/components/how-to";
import {Features} from "@/components/Features-home";
import { ToolConverter } from "@/components/tool-converter/client";
import { FAQ, HOME_FAQS } from "@/components/Faqdata";
import AIChatBox from "@/components/aichatbox";

// place it near the end, before </div>

const THEME = {
  primary: "#D24726",
  light: "#FDF0EC",
};

const SITE_URL = "https://freepdfconvert.io";

export const metadata = {
  title: "Free PDF Converter – Convert PDF Files Free",

  description:
    "Free PDF converter online to convert PDF files to Word, JPG, Excel and more. Create, merge, split and compress PDFs quickly and privately.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Free PDF Converter – Convert PDF Files Free",
    description:
      "Free PDF converter online to convert PDF files to Word, JPG, Excel and more. Create, merge, split and compress PDFs quickly and privately.",
    url: SITE_URL,
    siteName: "FreePDFConvert",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FreePDFConvert – Free PDF Converter",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Free PDF Converter – Convert PDF Files Free",
    description:
      "Free PDF converter online to convert PDF files to Word, JPG, Excel and more.",
    images: ["/og-image.png"],
  },
};
const FORMATS = [
    'doc',
    'docx',
    'xls',
    'xlsx',
    'ppt',
    'pptx',
    'jpg',
    'jpeg',
    'png',
    'webp',
    'bmp',
    'tif',
    'tiff',
    'txt',
    'rtf',
    'odt',
    'ods',
    'odp',
]
/* -------------------------------------------------------------------------- */
/* Structured Data                                                            */
/* -------------------------------------------------------------------------- */
const ACCEPT = FORMATS.map((format) => `.${format}`).join(',');
const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "FreePDFConvert",
      description:
        "Free online PDF conversion and PDF management tools.",
      inLanguage: "en",
    },

    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#webapplication`,
      name: "FreePDFConvert",
      url: SITE_URL,
      description:
        "Free online PDF converter for converting PDF files to Word, JPG, Excel and other formats, plus PDF management tools.",
      applicationCategory: "UtilityApplication",
      operatingSystem: "Any",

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
      name: "Free PDF Converter – Convert PDF Files Free",
      description:
        "Free PDF converter online to convert PDF files to Word, JPG, Excel and more.",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#webapplication`,
      },
      inLanguage: "en",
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

      {/* Primary PDF Converter */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 mt-8"
          aria-labelledby="pdf-converter-heading"
        >
          <ToolConverter
            headline="Free PDF Converter"
            description="Convert PDF files to Word, JPG, Excel and more — or convert documents and images to PDF. Free, fast and private with no signup required."
            icon="FileText"
            theme={THEME}
            accept={ACCEPT}
            slug="pdf-converter"
            formats={FORMATS}
          />
        </section>

    
        <HowTo theme={THEME} />

        <ToolsGrid heading="Free PDF Tools" />
        <Features theme={THEME} />
        <FAQ theme={THEME} />

        {/* All PDF Tools */}
        
      </main>

      <SiteFooter />
    </div>
  );
}