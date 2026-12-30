import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { InternalResourceLinks } from "@/components/internal-resource-links";

import { ToolsGrid } from '@/components/tools-grid';
import {FAQ_pdf_to_word,FAQS} from '@/components/faq/Faqpdf-to-word';
import {HowTo} from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { PageThemeSync } from '@/context/theme-context';


const SITE_URL = "https://freepdfconvert.io";
const PAGE_URL = `${SITE_URL}/pdf-to-word`;

const THEME = {
  primary: "#2B579A",
  light: "#EFF4FB",
};

const FORMATS = ["PDF"];

const HOW_TO = [
  "Upload the PDF file you want to convert to an editable Word document.",
  "Start the PDF to Word conversion and let FreePDFConvert process your file online.",
  "Download your converted DOCX or DOC file and open it in Microsoft Word for editing.",
];

const FEATURES = [
  "Fully Editable Word Documents",
  "Preserves Text, Tables and Formatting",
  "OCR for Scanned PDFs",
  "Fast Online PDF to Word Conversion",
  "Works on Windows, Mac, iPhone and Android",
  "No Desktop Software Required",
];



const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "PDF to Word Converter Free – Convert PDF to DOCX",
      headline: "PDF to Word Converter Free",
      description:
        "Convert PDF to Word free online. Turn PDF files into editable DOCX documents while preserving text, tables and formatting.",
      isPartOf: {
        "@id": `${SITE_URL}#website`,
      },
      about: {
        "@id": `${PAGE_URL}#application`,
      },
      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },
      inLanguage: "en-US",
    },

    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "FreePDFConvert",
      description: "Free online PDF conversion and PDF tools.",
      inLanguage: "en-US",
    },

    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}#application`,
      name: "FreePDFConvert PDF to Word Converter",
      url: PAGE_URL,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "PDF Converter",
      operatingSystem:
        "Windows, macOS, Linux, Android, iOS",
      description:
        "Free online PDF to Word converter for converting PDF files into editable DOCX and DOC documents.",
      featureList: [
        "PDF to Word conversion",
        "PDF to DOCX conversion",
        "PDF to DOC conversion",
        "OCR for scanned PDFs",
        "Editable Word documents",
        "Online PDF conversion",
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },

    {
      "@type": "HowTo",
      "@id": `${PAGE_URL}#howto`,
      name: "How to Convert PDF to Word",
      description:
        "Convert a PDF file into an editable Word document online in three simple steps.",
      totalTime: "PT2M",
      estimatedCost: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: "0",
      },
      tool: {
        "@type": "HowToTool",
        name: "FreePDFConvert PDF to Word Converter",
      },
      supply: {
        "@type": "HowToSupply",
        name: "PDF file",
      },
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Upload your PDF file",
          text: HOW_TO[0],
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Convert PDF to Word",
          text: HOW_TO[1],
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Download the Word document",
          text: HOW_TO[2],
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
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PDF to Word Converter",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export const metadata = {
  title: "PDF to Word Converter Free – Convert PDF to DOCX",

  description:
    "Convert PDF to Word free online. Turn PDF files into editable DOCX documents while preserving text, tables and formatting. No signup required.",

  alternates: {
    canonical: PAGE_URL,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  authors: [
    {
      name: "FreePDFConvert",
      url: SITE_URL,
    },
  ],

  creator: "FreePDFConvert",
  publisher: "FreePDFConvert",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "FreePDFConvert",

    title: "PDF to Word Converter Free – Convert PDF to DOCX",

    description:
      "Convert PDF to Word free online. Turn PDF files into editable DOCX documents while preserving text, tables and formatting.",

    images: [
      {
        url: `${SITE_URL}/og-pdf-to-word.jpg`,
        width: 1200,
        height: 630,
        alt: "PDF to Word Converter",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "PDF to Word Converter Free – Convert PDF to DOCX",

    description:
      "Convert PDF to Word free online and turn your files into editable DOCX documents.",

    images: [`${SITE_URL}/og-pdf-to-word.jpg`],
  },
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      <main>
   
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-to-word-heading"
        >
          <ToolConverter
            slug="pdf-to-word"
            headline="PDF to Word Converter"
            description="Convert PDF files into editable Microsoft Word documents online. Preserve text, tables and formatting with fast PDF to DOCX conversion."
            icon="FileType2"
            accept=".pdf"
            multiple={false}
            theme={THEME}
        
         
          formats={FORMATS}
        />
        </section>

        
        

        {/* How to convert */}
        <HowTo
          steps={HOW_TO}
          theme={THEME}
          headline="How to Convert PDF to Word"
        />
 {/* Related tools */}
        <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="pdf-to-word"
          theme={THEME}
        />
                            <PageThemeSync theme={THEME} />
        
        <Features
          features={FEATURES}
          theme={THEME}
        />
<InternalResourceLinks
  currentSlug="pdf-to-word"
theme={THEME}
/>
        {/* FAQ */}
        <FAQ_pdf_to_word
          theme={THEME}
        />

       


      </main>

      <SiteFooter theme={THEME}/>

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
    </div>
  );
}