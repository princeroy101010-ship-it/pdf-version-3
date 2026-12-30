import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import {
  FAQS,
  FAQ_pdf_to_excel,
} from '@/components/faq/Faqpdf-to-excel';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

/* =========================================================
   SEO CONFIG
   ========================================================= */

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/pdf-to-excel`;

export const metadata = {
  title:
    'PDF to Excel Converter – Convert PDF to XLSX | FreePDFConvert',

  description:
    'Convert PDF to Excel online with FreePDFConvert. Extract tables into editable XLSX spreadsheets with fast, accurate conversion and OCR support.',

  keywords: [
    'pdf to excel',
    'pdf to excel converter',
    'convert pdf to excel',
    'pdf to xlsx',
    'pdf to xlsx converter',
    'convert pdf to xlsx',
    'pdf to excel online',
    'extract tables from pdf',
    'convert pdf tables to excel',
    'pdf table extraction',
  ],

  metadataBase: new URL(SITE_URL),

  alternates: {
    canonical: '/pdf-to-excel',
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    title:
      'PDF to Excel Converter – Convert PDF to XLSX | FreePDFConvert',

    description:
      'Convert PDF files to editable Excel spreadsheets online. Extract tables, rows, columns and structured data into XLSX.',

    url: PAGE_URL,

    siteName: 'FreePDFConvert',

    type: 'website',

    locale: 'en_US',

    images: [
      {
        url: `${SITE_URL}/og/pdf-to-excel.jpg`,
        width: 1200,
        height: 630,
        alt: 'PDF to Excel Converter - FreePDFConvert',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title:
      'PDF to Excel Converter – Convert PDF to XLSX | FreePDFConvert',

    description:
      'Convert PDF files to editable Excel spreadsheets online and extract tables from PDF documents.',

    images: [`${SITE_URL}/og/pdf-to-excel.jpg`],
  },

  category: 'technology',
};

/* =========================================================
   PAGE DATA
   ========================================================= */

const THEME = {
  primary: '#217346',
  light: '#EBF3ED',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your PDF file containing tables or structured data',
  'Let the converter detect and extract the table data',
  'Download your editable Excel spreadsheet in XLSX format',
];

const FEATURES = [
  'Accurate Table Extraction',
  'Column & Row Alignment',
  'OCR for Scanned PDFs',
  'Editable Excel Output',
  'Multi-Page PDF Support',
  'Fast Online Conversion',
];

/* =========================================================
   STRUCTURED DATA
   ========================================================= */

function StructuredData() {
  const webApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',

    '@id': `${PAGE_URL}#webapp`,

    name: 'PDF to Excel Converter',

    url: PAGE_URL,

    description:
      'Online PDF to Excel converter for extracting tables and structured data from PDF documents into editable XLSX spreadsheets.',

    applicationCategory: 'BusinessApplication',

    applicationSubCategory: 'PDF Converter',

    operatingSystem: 'Any',

    browserRequirements:
      'Requires a modern web browser with JavaScript enabled.',

    isAccessibleForFree: true,

    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },

    provider: {
      '@type': 'Organization',
      name: 'FreePDFConvert',
      url: SITE_URL,
    },

    featureList: [
      'Convert PDF to Excel',
      'Convert PDF to XLSX',
      'Extract tables from PDF',
      'Extract rows and columns',
      'OCR support for scanned PDFs',
      'Multi-page PDF conversion',
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',

    '@id': `${PAGE_URL}#webpage`,

    url: PAGE_URL,

    name:
      'PDF to Excel Converter – Convert PDF to XLSX | FreePDFConvert',

    description:
      'Convert PDF to Excel online and extract tables into editable XLSX spreadsheets with FreePDFConvert.',

    inLanguage: 'en-US',

    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      name: 'FreePDFConvert',
      url: SITE_URL,
    },

    about: {
      '@type': 'Thing',
      name: 'PDF to Excel conversion',
    },

    mainEntity: {
      '@id': `${PAGE_URL}#webapp`,
    },

    breadcrumb: {
      '@id': `${PAGE_URL}#breadcrumb`,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',

    '@id': `${PAGE_URL}#breadcrumb`,

    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'PDF to Excel',
        item: PAGE_URL,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',

    '@id': `${PAGE_URL}#faq`,

    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',

      name: faq.q,

      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  const schemas = [
    webApplicationSchema,
    webPageSchema,
    breadcrumbSchema,
    faqSchema,
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schemas),
      }}
    />
  );
}

/* =========================================================
   PAGE
   ========================================================= */

export default function Page() {
  return (
    <>
      <StructuredData />

      <div className='bg-[#FDF0EC]'>
        <SiteHeader theme={THEME} />

        <main>
          {/* =================================================
              MAIN TOOL
              ================================================= */}

          <section
            className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
            aria-labelledby="pdf-to-excel-heading"
          >
            <ToolConverter
              slug="pdf-to-excel"
              headline="PDF to Excel Converter"
              description="Convert PDF to Excel online and extract tables, rows, columns and structured data into editable Microsoft Excel spreadsheets."
              icon="FileSpreadsheet"
              accept=".pdf"
              multiple={false}
              formats={FORMATS}
              theme={THEME}
            />
          </section>

      
          {/* =================================================
              HOW TO
              ================================================= */}

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
                    <PageThemeSync theme={THEME} />
          
<ToolsGrid
            heading="Related PDF & Excel Tools"
            currentSlug="pdf-to-excel"
             theme={THEME}
          />
          {/* =================================================
              FEATURES
              ================================================= */}

          <Features
            features={FEATURES}
            theme={THEME}
          />
 <InternalResourceLinks
  currentSlug="pdf-to-excel"
theme={THEME}
/>
          {/* =================================================
              FAQ
              ================================================= */}

          <FAQ_pdf_to_excel
            faqs={FAQS}
            theme={THEME}
          />

          {/* =================================================
              RELATED TOOLS
              ================================================= */}

          
        </main>

        <SiteFooter theme={THEME}/>
      </div>
    </>
  );
}