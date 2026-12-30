

import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_word_to_pdf } from '@/components/faq/Faqword-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from '@/components/internal-resource-links';
import { PageThemeSync } from '@/context/theme-context';

/* =========================================================
   SEO CONFIGURATION
========================================================= */

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/word-to-pdf`;

export const metadata = {
  title: 'Word to PDF Converter – Convert DOC & DOCX Free',

  description:
    'Convert Word to PDF online for free. Convert DOC and DOCX documents into PDF files while preserving text, images and document formatting.',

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
    type: 'website',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',

    title: 'Word to PDF Converter – Convert DOC & DOCX Free',

    description:
      'Convert Word documents to PDF online for free. Upload DOC or DOCX files and download your PDF while maintaining document formatting.',

    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'FreePDFConvert Word to PDF Converter',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',

    title: 'Word to PDF Converter – Convert DOC & DOCX Free',

    description:
      'Convert DOC and DOCX Word documents to PDF online for free.',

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
   SUPPORTED FORMATS
========================================================= */

const FORMATS = ['DOC', 'DOCX'];

/* =========================================================
   HOW TO CONVERT
========================================================= */

const HOW_TO = [
  'Upload your Word document in DOC or DOCX format.',
  'Start the Word to PDF conversion and wait for processing.',
  'Download your converted PDF document.',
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
   STRUCTURED DATA
========================================================= */

function StructuredData() {
  const schemas = {
    '@context': 'https://schema.org',

    '@graph': [
      {
        '@type': 'SoftwareApplication',

        name: 'Word to PDF Converter',

        url: PAGE_URL,

        description:
          'Free online Word to PDF converter supporting DOC and DOCX document formats.',

        applicationCategory: 'UtilitiesApplication',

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
          'Convert Word to PDF',
          'Convert DOC to PDF',
          'Convert DOCX to PDF',
          'Online document conversion',
          'Document formatting preservation',
        ],
      },

      {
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
            name: 'Word to PDF Converter',
            item: PAGE_URL,
          },
        ],
      },

      {
        '@type': 'FAQPage',

        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',

          name: faq.q,

          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schemas).replace(/</g, '\\u003c'),
      }}
    />
  );
}

/* =========================================================
   SEO CONTENT SECTION
========================================================= */

function WordToPdfSEOContent() {
  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="word-to-pdf-content"
    >
      <div className="space-y-10">

        {/* INTRODUCTION */}

        <div className="space-y-4">
          <h2
            id="word-to-pdf-content"
            className="text-2xl font-bold text-gray-900"
          >
            Convert Word to PDF Online for Free
          </h2>

          <p className="leading-7 text-gray-700">
            Looking for an easy way to convert Word to PDF?
            FreePDFConvert lets you convert Word documents
            into PDF files directly from your browser.
            Upload your DOC or DOCX file, start the
            conversion process, and download your PDF
            document without installing additional software.
          </p>

          <p className="leading-7 text-gray-700">
            Whether you need to convert a document for
            work, school, business or personal use, our
            online Word to PDF converter provides a
            straightforward way to change your document
            into PDF format.
          </p>
        </div>

        {/* DOC TO PDF */}

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">
            DOC to PDF Converter
          </h2>

          <p className="leading-7 text-gray-700">
            Need to convert an older Microsoft Word DOC
            document into PDF format? Use our online DOC
            to PDF converter to change supported DOC files
            into PDF documents.
          </p>

          <p className="leading-7 text-gray-700">
            PDF files are convenient for sharing, viewing
            and printing across different devices. Simply
            upload your DOC document, complete the
            conversion and download the resulting PDF.
          </p>
        </div>

        {/* DOCX TO PDF */}

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">
            DOCX to PDF Converter
          </h2>

          <p className="leading-7 text-gray-700">
            Convert DOCX to PDF online using our Word
            document converter. DOCX is a widely used
            Microsoft Word document format, and converting
            it to PDF makes it easier to distribute and
            view your documents.
          </p>

          <p className="leading-7 text-gray-700">
            Upload your DOCX file to the converter above
            and download the converted PDF when processing
            is complete.
          </p>
        </div>

        {/* BENEFITS */}

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">
            Why Convert Word Documents to PDF?
          </h2>

          <p className="leading-7 text-gray-700">
            PDF is a practical document format for sharing
            files with other people. Converting Word
            documents to PDF can make documents more
            convenient to distribute, view and print.
          </p>

          <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">
            <li>
              Share documents in a widely supported file format.
            </li>

            <li>
              Make documents convenient to view and print.
            </li>

            <li>
              Distribute documents without sharing the
              original editable Word file.
            </li>

            <li>
              Open PDF documents across different devices
              and operating systems.
            </li>

            <li>
              Convert DOC and DOCX documents into one
              commonly used output format.
            </li>
          </ul>
        </div>

        {/* CONVERSION INSTRUCTIONS */}

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">
            How to Convert Word to PDF Online
          </h2>

          <p className="leading-7 text-gray-700">
            Converting a Word document to PDF with
            FreePDFConvert is simple. Follow these steps:
          </p>

          <ol className="list-decimal space-y-3 pl-6 leading-7 text-gray-700">
            <li>
              <strong>Upload your Word document:</strong>
              Select a DOC or DOCX file from your device.
            </li>

            <li>
              <strong>Start the conversion:</strong>
              Begin converting your Word document into PDF.
            </li>

            <li>
              <strong>Wait for processing:</strong>
              Allow the converter to complete the conversion.
            </li>

            <li>
              <strong>Download your PDF:</strong>
              Save the converted PDF document to your device.
            </li>
          </ol>
        </div>

      </div>
    </section>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function Page() {
  return (
    <div className="bg-[#FDF0EC]">

      {/* STRUCTURED DATA */}

      <StructuredData />

      {/* THEME */}

      <PageThemeSync theme={THEME} />

      {/* HEADER */}

      <SiteHeader theme={THEME} />

      <main>

        {/* =================================================
            MAIN CONVERTER
        ================================================= */}

        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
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
            HOW TO
        ================================================= */}

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />

        {/* =================================================
            SEO CONTENT
        ================================================= */}

        <WordToPdfSEOContent />

        {/* =================================================
            RELATED TOOLS
        ================================================= */}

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
            INTERNAL RESOURCE LINKS
        ================================================= */}

        <InternalResourceLinks
          currentSlug="word-to-pdf"
          theme={THEME}
        />

        {/* =================================================
            FAQ
        ================================================= */}

        <FAQ_word_to_pdf
          faqs={FAQS}
          theme={THEME}
        />

      </main>

      {/* FOOTER */}

      <SiteFooter theme={THEME} />

    </div>
  );
}
