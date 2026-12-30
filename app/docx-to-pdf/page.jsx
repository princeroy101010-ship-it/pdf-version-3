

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
   PRIMARY KEYWORD: DOCX TO PDF
========================================================= */

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/docx-to-pdf`;

export const metadata = {
  title: 'DOCX to PDF Converter – Convert DOCX Files Online Free',

  description:
    'Convert DOCX to PDF online for free with our DOCX to PDF converter. Upload your DOCX document, convert it into PDF format and download your file.',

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

    title: 'DOCX to PDF Converter – Convert DOCX Files Online Free',

    description:
      'Use our free DOCX to PDF converter to convert DOCX documents into PDF files online. Upload your document and download the converted PDF.',

    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Free DOCX to PDF Converter - FreePDFConvert',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',

    title: 'DOCX to PDF Converter – Convert DOCX Files Online Free',

    description:
      'Convert DOCX to PDF online for free. Upload your DOCX document and download your converted PDF file.',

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

const FORMATS = ['DOCX'];

/* =========================================================
   HOW TO CONVERT DOCX TO PDF
========================================================= */

const HOW_TO = [
  'Upload your DOCX document from your computer or device.',
  'Start the DOCX to PDF conversion and wait for processing.',
  'Download your converted PDF document.',
];

/* =========================================================
   FEATURES
========================================================= */

const FEATURES = [
  'Online DOCX to PDF Conversion',
  'Supports DOCX Documents',
  'Simple File Upload',
  'Free DOCX to PDF Converter',
  'Download Converted PDF Files',
  'No Software Installation Required',
];

/* =========================================================
   FAQ CONTENT
========================================================= */

const FAQS = [
  {
    q: 'How can I convert DOCX to PDF online?',
    a: 'Upload your DOCX document using the converter above. Start the conversion process, wait until processing is complete and download your converted PDF file.',
  },
  {
    q: 'Is this DOCX to PDF converter free?',
    a: 'Yes, FreePDFConvert provides a free online DOCX to PDF conversion tool. You can upload a supported DOCX document and convert it into PDF format.',
  },
  {
    q: 'What is a DOCX file?',
    a: 'A DOCX file is a Microsoft Word document format based on Office Open XML. It can contain text, images, tables, headings and other document elements.',
  },
  {
    q: 'Can I convert DOCX to PDF without Microsoft Word?',
    a: 'Yes, you can use an online DOCX to PDF converter through a supported web browser without installing Microsoft Word, provided the converter supports your document.',
  },
  {
    q: 'Why should I convert a DOCX document to PDF?',
    a: 'PDF is a widely supported document format that is convenient for sharing, viewing and printing. Converting DOCX to PDF also makes it easier to distribute a document without sharing the original editable Word file.',
  },
  {
    q: 'Will my DOCX formatting stay the same after conversion?',
    a: 'The conversion aims to retain the document layout, but the final result can depend on fonts, tables, images and other complex formatting elements. Review your downloaded PDF to make sure it looks correct.',
  },
  {
    q: 'Can I convert DOCX to PDF on my phone?',
    a: 'You can use the online converter from a supported mobile browser if your device and browser support uploading the DOCX document.',
  },
  {
    q: 'How do I download my converted PDF?',
    a: 'After the DOCX to PDF conversion finishes, select the download option provided by the converter to save your PDF document to your device.',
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

        name: 'DOCX to PDF Converter',

        url: PAGE_URL,

        description:
          'Free online DOCX to PDF converter for converting DOCX documents into PDF files.',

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
          'DOCX to PDF conversion',
          'Online DOCX document conversion',
          'PDF file download',
          'Browser-based document conversion',
        ],
      },

      {
        '@type': 'WebPage',

        name: 'DOCX to PDF Converter',

        url: PAGE_URL,

        description:
          'Convert DOCX to PDF online for free using FreePDFConvert.',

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
              name: 'DOCX to PDF',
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
   DOCX TO PDF SEO CONTENT
========================================================= */

function DocxToPdfSEOContent() {
  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="docx-to-pdf-content"
    >
      <div className="space-y-10">

        {/* INTRODUCTION */}

        <div className="space-y-4">

          <h2
            id="docx-to-pdf-content"
            className="text-2xl font-bold text-gray-900"
          >
            Convert DOCX to PDF Online for Free
          </h2>

          <p className="leading-7 text-gray-700">
            Looking for an easy way to convert DOCX to PDF?
            FreePDFConvert provides an online DOCX to PDF
            converter that helps you turn Microsoft Word
            DOCX documents into PDF files directly from
            your browser. Upload your DOCX document,
            start the conversion and download your PDF
            when processing is complete.
          </p>

          <p className="leading-7 text-gray-700">
            Whether you need to convert a document for
            work, school, business or personal use,
            our free DOCX to PDF converter provides a
            straightforward way to change your document
            into PDF format without installing additional
            conversion software.
          </p>

        </div>

        {/* WHAT IS DOCX */}

        <div className="space-y-4">

          <h2 className="text-2xl font-bold text-gray-900">
            What Is a DOCX File?
          </h2>

          <p className="leading-7 text-gray-700">
            DOCX is a Microsoft Word document format
            introduced with Office Open XML. It is commonly
            used to create and edit documents containing
            text, images, tables, headings, lists and
            other formatting elements.
          </p>

          <p className="leading-7 text-gray-700">
            A DOCX document is useful when you want to
            continue editing your content. However,
            PDF is often more convenient when you want
            to share, print or distribute a finished
            document.
          </p>

        </div>

        {/* ONLINE CONVERTER */}

        <div className="space-y-4">

          <h2 className="text-2xl font-bold text-gray-900">
            Free Online DOCX to PDF Converter
          </h2>

          <p className="leading-7 text-gray-700">
            Our online DOCX to PDF converter provides
            a simple way to change supported DOCX files
            into PDF documents. You can start the
            conversion directly from the converter
            available on this page.
          </p>

          <p className="leading-7 text-gray-700">
            Select your DOCX document, start converting
            it and download the resulting PDF when the
            process is finished. There is no need to
            install a separate desktop conversion
            application.
          </p>

        </div>

        {/* BENEFITS */}

        <div className="space-y-4">

          <h2 className="text-2xl font-bold text-gray-900">
            Why Convert DOCX Files to PDF?
          </h2>

          <p className="leading-7 text-gray-700">
            Converting a DOCX document to PDF can make
            your finished document easier to distribute.
            PDF is widely supported and commonly used
            for business documents, reports, applications
            and other types of files.
          </p>

          <ul className="list-disc space-y-2 pl-6 leading-7 text-gray-700">

            <li>
              <strong>Easy sharing:</strong>
              Share your document in a widely supported
              PDF format.
            </li>

            <li>
              <strong>Convenient printing:</strong>
              Use PDF documents for printing and
              distributing finished work.
            </li>

            <li>
              <strong>Document presentation:</strong>
              Share a final document without distributing
              the original editable DOCX file.
            </li>

            <li>
              <strong>Device compatibility:</strong>
              PDF files can be opened using many different
              devices and PDF readers.
            </li>

            <li>
              <strong>Simple conversion:</strong>
              Change your DOCX document into PDF format
              using an online tool.
            </li>

          </ul>

        </div>

        {/* FORMATTING */}

        <div className="space-y-4">

          <h2 className="text-2xl font-bold text-gray-900">
            What Happens to DOCX Formatting After Conversion?
          </h2>

          <p className="leading-7 text-gray-700">
            DOCX documents can contain different
            formatting elements, including headings,
            paragraphs, tables, images, page margins
            and lists. These elements may affect how
            a document appears after conversion.
          </p>

          <p className="leading-7 text-gray-700">
            Conversion results can vary depending on
            the document structure, fonts and complex
            formatting. For important documents,
            always open the downloaded PDF and review
            its pages before sharing or printing.
          </p>

        </div>

        {/* HOW TO CONVERT */}

        <div className="space-y-4">

          <h2 className="text-2xl font-bold text-gray-900">
            How to Convert DOCX to PDF Online
          </h2>

          <p className="leading-7 text-gray-700">
            Follow these steps to convert a DOCX
            document into PDF format with FreePDFConvert.
          </p>

          <ol className="list-decimal space-y-3 pl-6 leading-7 text-gray-700">

            <li>
              <strong>Upload your DOCX document:</strong>
              Select the DOCX file you want to convert
              from your computer or device.
            </li>

            <li>
              <strong>Start the conversion:</strong>
              Begin the DOCX to PDF conversion process.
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

        {/* NO MICROSOFT WORD */}

        <div className="space-y-4">

          <h2 className="text-2xl font-bold text-gray-900">
            Convert DOCX to PDF Without Microsoft Word
          </h2>

          <p className="leading-7 text-gray-700">
            You do not necessarily need Microsoft Word
            installed on your device to convert a DOCX
            document. An online DOCX to PDF converter
            can process supported documents through
            your web browser.
          </p>

          <p className="leading-7 text-gray-700">
            Open the converter on this page, select
            your DOCX document and start the conversion.
            After processing is complete, download
            your PDF file.
          </p>

        </div>

      </div>
    </section>
  );
}

/* =========================================================
   DOCX TO PDF FAQ SECTION
========================================================= */

function DocxToPdfFAQ() {
  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="docx-to-pdf-faq-heading"
    >

      <h2
        id="docx-to-pdf-faq-heading"
        className="mb-8 text-2xl font-bold text-gray-900"
      >
        Frequently Asked Questions About DOCX to PDF
      </h2>

      <div className="space-y-4">

        {FAQS.map((faq) => (
          <details
            key={faq.q}
            className="group rounded-xl border border-gray-200 bg-white p-5"
          >

            <summary className="cursor-pointer list-none font-semibold text-gray-900">

              <span className="flex items-center justify-between gap-4">
                <span>{faq.q}</span>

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
            MAIN DOCX TO PDF CONVERTER
        ================================================= */}

        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-label="DOCX to PDF converter"
        >

          <ToolConverter
            slug="docx-to-pdf"
            headline="DOCX to PDF Converter"
            description="Convert DOCX to PDF online for free. Upload your DOCX document and download your converted PDF file."
            icon="FileType2"
            accept=".docx"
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

        <DocxToPdfSEOContent />

        {/* =================================================
            RELATED TOOLS
        ================================================= */}

        <ToolsGrid
          heading="Explore More PDF Tools"
          currentSlug="docx-to-pdf"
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
          currentSlug="docx-to-pdf"
          theme={THEME}
        />

        {/* =================================================
            FAQ
        ================================================= */}

        <DocxToPdfFAQ />

      </main>

      {/* FOOTER */}

      <SiteFooter theme={THEME} />

    </div>
  );
}