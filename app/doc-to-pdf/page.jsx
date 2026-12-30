

import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from '@/components/internal-resource-links';
import { PageThemeSync } from '@/context/theme-context';

/* =========================================================
   SEO CONFIGURATION
   PRIMARY KEYWORD: DOC TO PDF
========================================================= */

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/doc-to-pdf`;

export const metadata = {
  title: 'DOC to PDF Converter – Convert DOC Files Online Free',

  description:
    'Convert DOC to PDF online for free with our DOC to PDF converter. Upload your DOC file, convert it into PDF format and download your document.',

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

    title: 'DOC to PDF Converter – Convert DOC Files Online Free',

    description:
      'Use our free DOC to PDF converter to convert DOC files into PDF documents online. Upload your document and download the converted PDF.',

    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Free DOC to PDF Converter - FreePDFConvert',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',

    title: 'DOC to PDF Converter – Convert DOC Files Online Free',

    description:
      'Convert DOC to PDF online for free. Upload DOC files and download PDF documents with our online converter.',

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
   SUPPORTED INPUT FORMAT
========================================================= */

const FORMATS = ['DOC'];

/* =========================================================
   HOW TO CONVERT DOC TO PDF
========================================================= */

const HOW_TO = [
  'Upload your DOC document from your computer or device.',
  'Start the DOC to PDF conversion and wait for processing.',
  'Download your converted PDF document.',
];

/* =========================================================
   FEATURES
========================================================= */

const FEATURES = [
  'Online DOC to PDF Conversion',
  'Supports DOC Documents',
  'Simple File Upload',
  'Free DOC to PDF Converter',
  'Download Converted PDF Files',
  'No Software Installation Required',
];

/* =========================================================
   FAQ CONTENT
========================================================= */

const FAQS = [
  {
    q: 'How can I convert DOC to PDF online?',
    a: 'To convert DOC to PDF, upload your DOC document using the converter above. Start the conversion process, wait for it to finish and download your converted PDF file.',
  },
  {
    q: 'Is this DOC to PDF converter free?',
    a: 'Yes, you can use FreePDFConvert to convert DOC documents to PDF online for free.',
  },
  {
    q: 'What is a DOC file?',
    a: 'A DOC file is a Microsoft Word document format commonly used to store text, images and formatted document content. You can convert a DOC file into PDF format to make it convenient to share and view.',
  },
  {
    q: 'Can I convert a DOC file to PDF without installing software?',
    a: 'Yes. You can use the online DOC to PDF converter directly in a supported web browser without installing a desktop conversion application.',
  },
  {
    q: 'Why should I convert DOC to PDF?',
    a: 'PDF documents are convenient for sharing, viewing and printing. Converting a DOC document to PDF also allows you to distribute a document without sharing the original editable Word file.',
  },
  {
    q: 'How do I download my converted PDF?',
    a: 'After the DOC to PDF conversion is complete, use the download option provided by the converter to save your PDF document to your device.',
  },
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

        name: 'DOC to PDF Converter',

        url: PAGE_URL,

        description:
          'Free online DOC to PDF converter for converting DOC documents into PDF files.',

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
          'DOC to PDF conversion',
          'Online DOC document conversion',
          'PDF file download',
          'Browser-based document conversion',
        ],
      },

      {
        '@type': 'WebPage',

        name: 'DOC to PDF Converter',

        url: PAGE_URL,

        description:
          'Convert DOC to PDF online for free using FreePDFConvert.',

        isPartOf: {
          '@type': 'WebSite',
          name: 'FreePDFConvert',
          url: SITE_URL,
        },

        breadcrumb: {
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
              name: 'DOC to PDF',
              item: PAGE_URL,
            },
          ],
        },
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
   DOC TO PDF SEO CONTENT
========================================================= */

function DocToPdfSEOContent() {
  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="doc-to-pdf-content"
    >
      <div className="space-y-10">

        {/* INTRODUCTION */}

        <div className="space-y-4">

          <h2
            id="doc-to-pdf-content"
            className="text-2xl font-bold text-gray-900"
          >
            Convert DOC to PDF Online for Free
          </h2>

          <p className="leading-7 text-gray-700">
            Looking for a simple way to convert DOC to PDF?
            FreePDFConvert provides an online DOC to PDF
            converter that lets you turn your DOC documents
            into PDF files directly from your browser.
            Upload your DOC file, start the conversion
            process and download your PDF document when
            processing is complete.
          </p>

          <p className="leading-7 text-gray-700">
            Whether you need to convert a DOC document
            for work, education, business or personal use,
            our free DOC to PDF converter provides a
            straightforward way to change your document
            into PDF format without installing additional
            conversion software.
          </p>

        </div>

        {/* WHAT IS DOC TO PDF */}

        <div className="space-y-4">

          <h2 className="text-2xl font-bold text-gray-900">
            What Is DOC to PDF Conversion?
          </h2>

          <p className="leading-7 text-gray-700">
            DOC to PDF conversion means changing a
            Microsoft Word DOC document into a PDF file.
            DOC is a document format commonly used for
            creating and editing text documents.
            PDF is a widely supported format used for
            sharing, viewing and printing documents.
          </p>

          <p className="leading-7 text-gray-700">
            Converting DOC to PDF makes it convenient
            to distribute your document in a format
            that can be opened across different devices
            and operating systems.
          </p>

        </div>

        {/* DOC TO PDF CONVERTER */}

        <div className="space-y-4">

          <h2 className="text-2xl font-bold text-gray-900">
            Free Online DOC to PDF Converter
          </h2>

          <p className="leading-7 text-gray-700">
            Our online DOC to PDF converter is designed
            to make document conversion straightforward.
            You do not need to search for desktop
            applications or manually change your
            document format.
          </p>

          <p className="leading-7 text-gray-700">
            Simply upload your DOC document using the
            converter on this page, start the conversion
            and download your PDF file after processing.
            You can use the converter through a supported
            web browser.
          </p>

        </div>

        {/* BENEFITS */}

        <div className="space-y-4">

          <h2 className="text-2xl font-bold text-gray-900">
            Why Convert DOC Files to PDF?
          </h2>

          <p className="leading-7 text-gray-700">
            There are several reasons to convert a DOC
            document into PDF format. PDF files are
            commonly used when sharing documents with
            colleagues, clients, teachers and other people.
          </p>

          <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">

            <li>
              <strong>Easy document sharing:</strong>
              Share your converted PDF with other people.
            </li>

            <li>
              <strong>Convenient viewing:</strong>
              Open PDF documents on different devices.
            </li>

            <li>
              <strong>Printing:</strong>
              Use PDF documents for convenient printing.
            </li>

            <li>
              <strong>Document distribution:</strong>
              Share a PDF instead of distributing your
              original editable DOC document.
            </li>

            <li>
              <strong>Simple conversion:</strong>
              Change DOC documents into PDF format online.
            </li>

          </ul>

        </div>

        {/* HOW TO CONVERT */}

        <div className="space-y-4">

          <h2 className="text-2xl font-bold text-gray-900">
            How to Convert DOC to PDF Online
          </h2>

          <p className="leading-7 text-gray-700">
            Follow these simple steps to convert DOC
            to PDF using FreePDFConvert.
          </p>

          <ol className="list-decimal space-y-3 pl-6 leading-7 text-gray-700">

            <li>
              <strong>Upload your DOC file:</strong>
              Select the DOC document you want to convert
              from your computer or device.
            </li>

            <li>
              <strong>Start DOC to PDF conversion:</strong>
              Start the conversion process using the
              converter.
            </li>

            <li>
              <strong>Wait for processing:</strong>
              Allow the converter to process your document.
            </li>

            <li>
              <strong>Download your PDF:</strong>
              Save the converted PDF document to your device.
            </li>

          </ol>

        </div>

        {/* ONLINE CONVERSION */}

        <div className="space-y-4">

          <h2 className="text-2xl font-bold text-gray-900">
            Convert DOC to PDF Without Installing Software
          </h2>

          <p className="leading-7 text-gray-700">
            You can convert DOC to PDF directly through
            your web browser using our online converter.
            There is no need to install a separate
            document conversion application.
          </p>

          <p className="leading-7 text-gray-700">
            Open FreePDFConvert, upload your DOC document
            and start converting it into PDF format.
            Once the conversion is complete, download
            your document and use it for sharing,
            viewing or printing.
          </p>

        </div>

      </div>
    </section>
  );
}

/* =========================================================
   FAQ SECTION
========================================================= */

function DocToPdfFAQ() {
  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="doc-to-pdf-faq-heading"
    >

      <h2
        id="doc-to-pdf-faq-heading"
        className="mb-8 text-2xl font-bold text-gray-900"
      >
        Frequently Asked Questions About DOC to PDF
      </h2>

      <div className="space-y-4">

        {FAQS.map((faq, index) => (
          <details
            key={faq.q}
            className="group rounded-xl border border-gray-200 bg-white p-5"
          >

            <summary className="cursor-pointer list-none font-semibold text-gray-900">

              <span className="flex items-center justify-between gap-4">
                <span>
                  {faq.q}
                </span>

                <span
                  aria-hidden="true"
                  className="text-xl text-gray-500 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </span>

            </summary>

            <p className="mt-4 leading-7 text-gray-600">
              {faq.a}
            </p>

          </details>
        ))}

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
            MAIN DOC TO PDF CONVERTER
        ================================================= */}

        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-label="DOC to PDF converter"
        >

          <ToolConverter
            slug="doc-to-pdf"
            headline="DOC to PDF Converter"
            description="Convert DOC to PDF online for free. Upload your DOC document and download your converted PDF file."
            icon="FileType2"
            accept=".doc"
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

        <DocToPdfSEOContent />

        {/* =================================================
            RELATED TOOLS
        ================================================= */}

        <ToolsGrid
          heading="Explore More PDF Tools"
          currentSlug="doc-to-pdf"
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
          currentSlug="doc-to-pdf"
          theme={THEME}
        />

        {/* =================================================
            FAQ
        ================================================= */}

        <DocToPdfFAQ />

      </main>

      {/* FOOTER */}

      <SiteFooter theme={THEME} />

    </div>
  );
}
