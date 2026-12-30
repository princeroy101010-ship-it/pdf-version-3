import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import {HowTo} from '@/components/how-to';
import {Features} from '@/components/Features-home';
import { FAQS, FAQ_word_to_pdf } from '@/components/faq/Faqword-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

/* =========================================================
   SEO CONFIG
========================================================= */

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/word-to-pdf`;

export const metadata = {
  title: 'Word to PDF Converter – Convert DOC & DOCX Online',

  description:
    'Convert Word to PDF online for free. Convert DOC and DOCX files to PDF while preserving text, images, formatting and page layout.',

  keywords: [
    'word to pdf',
    'word to pdf converter',
    'convert word to pdf',
    'word to pdf converter free',
    'convert word document to pdf',
    'word document to pdf',
    'docx to pdf',
    'docx to pdf converter',
    'convert docx to pdf',
    'docx to pdf online',
    'doc to pdf',
    'doc to pdf converter',
    'convert doc to pdf',
    'word file to pdf',
    'word document converter',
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
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    title: 'Word to PDF Converter – Convert DOC & DOCX Online',

    description:
      'Convert Word documents to PDF online. Convert DOC and DOCX files while preserving formatting, images and page layout.',

    url: PAGE_URL,

    siteName: 'FreePDFConvert',

    type: 'website',

    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Word to PDF Converter - FreePDFConvert',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',

    title: 'Word to PDF Converter – Convert DOC & DOCX Online',

    description:
      'Convert DOC and DOCX Word documents to PDF online while preserving formatting, images and page layout.',

    images: [`${SITE_URL}/og-image.png`],
  },

  applicationName: 'FreePDFConvert',

  authors: [
    {
      name: 'FreePDFConvert',
      url: SITE_URL,
    },
  ],

  creator: 'FreePDFConvert',

  publisher: 'FreePDFConvert',
};

/* =========================================================
   PAGE THEME
========================================================= */

const THEME = {
  primary: '#2B579A',
  light: '#EFF4FB',
};

/* =========================================================
   SUPPORTED INPUT FORMATS
========================================================= */

const FORMATS = [
  'DOC',
  'DOCX',
];

/* =========================================================
   HOW TO
========================================================= */

const HOW_TO = [
  'Upload your Word document in DOC or DOCX format',
  'Start the Word to PDF conversion and let the converter process your file',
  'Download your converted PDF document',
];

/* =========================================================
   FEATURES
========================================================= */

const FEATURES = [
  'Preserves Document Formatting',
  'Supports DOC & DOCX Files',
  'Fast Online Conversion',
  'Free Word to PDF Conversion',
  'Maintains Images & Layout',
  'No Software Installation',
];

/* =========================================================
   FAQ
========================================================= */


/* =========================================================
   RELATED TOOLS
========================================================= */

/* =========================================================
   STRUCTURED DATA
========================================================= */

function StructuredData() {
  const webApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',

    name: 'Word to PDF Converter',

    url: PAGE_URL,

    description:
      'Online Word to PDF converter for converting DOC and DOCX documents into PDF files.',

    applicationCategory: 'BusinessApplication',

    operatingSystem: 'Any',

    browserRequirements:
      'Requires a modern web browser with JavaScript enabled.',

    isAccessibleForFree: true,

    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },

    featureList: [
      'Word to PDF conversion',
      'DOC to PDF conversion',
      'DOCX to PDF conversion',
      'Online document conversion',
      'Document formatting preservation',
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',

    '@type': 'BreadcrumbList',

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
        name: 'Word to PDF',
        item: PAGE_URL,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',

    '@type': 'FAQPage',

    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',

      name: faq.q,

      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webApplicationSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <StructuredData />
                    <PageThemeSync theme={THEME} />

      <SiteHeader theme={THEME} />

      <main>
        {/* =================================================
            MAIN TOOL
        ================================================= */}

        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12 "
          aria-labelledby="word-to-pdf-heading"
        >
          <ToolConverter
            slug="word-to-pdf"
            headline="Word to PDF Converter"
            description="Convert DOC and DOCX Word documents to PDF online for free while preserving your formatting, images and page layout."
            icon="FileType2"
            accept=".doc,.docx"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

        {/* =================================================
            SUPPORTED FORMATS
        ================================================= */}

    
        {/* =================================================
            HOW TO
        ================================================= */}

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />

   <ToolsGrid
          heading="Related PDF & Document Tools"
          currentSlug="word-to-pdf"
           theme={THEME}

        />
        {/* =================================================
            FEATURES
        ================================================= */}

        <Features
          features={FEATURES}
          theme={THEME}
        />

        {/* =================================================
            FAQ
        ================================================= */}
  <InternalResourceLinks
  currentSlug="word-to-pdf"
  theme={THEME}
/>
        <FAQ_word_to_pdf
          faqs={FAQS}
          theme={THEME}
        />

        {/* =================================================
            RELATED TOOLS
        ================================================= */}

     


        <SiteFooter theme={THEME}/>
      </main>
    </div>
  );
}