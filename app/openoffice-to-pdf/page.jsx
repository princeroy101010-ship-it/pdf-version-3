import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { ToolsGrid } from '@/components/tools-grid';
import { HowTo } from '@/components/how-to';
import { InternalResourceLinks } from "@/components/internal-resource-links";

import { Features } from '@/components/Features-home';
import { FAQS, FAQ_openoffice_to_pdf } from '@/components/faq/Faqopenoffice-to-pdf';
import { PageThemeSync } from '@/context/theme-context';
const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/openoffice-to-pdf`;
const OG_IMAGE = `${SITE_URL}/og/openoffice-to-pdf.jpg`;

const THEME = {
  primary: '#1565C0',
  light: '#EBF2FB',
};

const FORMATS = ["odt","ods","odp","sxw"];

/*
 * Keyword strategy
 * ----------------
 * Primary:
 *   openoffice to pdf
 *
 * Secondary:
 *   convert openoffice to pdf
 *   openoffice to pdf converter
 *   openoffice to pdf converter online
 *   how do i convert openoffice to pdf
 *
 * Supporting:
 *   change openoffice to pdf
 *   convert doc to pdf openoffice
 *   openoffice export to pdf
 *   openoffice pdf converter
 *
 * Intentionally NOT targeting:
 *   odt to pdf
 *   ods to pdf
 *   odp to pdf
 *
 * Those belong to dedicated pages and should remain separate
 * keyword targets to avoid unnecessary topical overlap.
 */

export const metadata = {
  title: 'OpenOffice to PDF Converter Free Online | FreePDFConvert',

  description:
    'Convert OpenOffice to PDF online for free. Use our OpenOffice to PDF converter to export documents as PDF without installing software or creating an account.',

  keywords: [
    'openoffice to pdf',
    'convert openoffice to pdf',
    'openoffice to pdf converter',
    'openoffice to pdf converter online',
    'how do i convert openoffice to pdf',
    'change openoffice to pdf',
    'openoffice pdf converter',
    'openoffice export to pdf',
    'convert doc to pdf openoffice',
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    title: 'OpenOffice to PDF Converter Free Online',
    description:
      'Convert OpenOffice to PDF online for free. Fast, simple PDF conversion with no software installation or signup required.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'OpenOffice to PDF Converter',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'OpenOffice to PDF Converter Free Online',
    description:
      'Convert OpenOffice to PDF online for free without installing software.',
    images: [OG_IMAGE],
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

/*
 * Main conversion instructions.
 *
 * Keep these simple because they should match what the user
 * actually sees when using the converter.
 */
const HOW_TO_STEPS = [
  'Upload your OpenOffice document to the converter.',
  'Start the OpenOffice to PDF conversion.',
  'Download your finished PDF file.',
];

/*
 * Product features.
 */
const FEATURES = [
  'Convert OpenOffice documents to PDF online',
  'Fast browser-based PDF conversion',
  'No software installation required',
  'Works on Windows, Mac, Linux, and Chromebook',
  'Simple drag-and-drop file upload',
  'No account required',
];

/*
 * FAQ content.
 *
 * These questions deliberately follow the actual keyword
 * variations visible in your Semrush research.
 */


/*
 * Structured data.
 *
 * No fabricated ratings.
 * FAQ and HowTo content exactly matches visible page content.
 */
const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'OpenOffice to PDF Converter Free Online',
      description:
        'Convert OpenOffice to PDF online for free using a simple browser-based converter.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: 'FreePDFConvert',
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
      inLanguage: 'en-US',
    },

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#application`,
      name: 'OpenOffice to PDF Converter',
      url: PAGE_URL,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Windows, macOS, Linux, ChromeOS',
      browserRequirements: 'Requires a modern web browser with JavaScript enabled.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description:
        'Online OpenOffice to PDF converter for converting supported OpenOffice documents into PDF files.',
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Convert OpenOffice to PDF Online',
      description:
        'A simple three-step guide for converting an OpenOffice document to PDF online.',
      totalTime: 'PT1M',
      step: HOW_TO_STEPS.map((text, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: [
          'Upload your OpenOffice document',
          'Convert OpenOffice to PDF',
          'Download your PDF',
        ][index],
        text,
      })),
    },

    {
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
    },

    {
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
          name: 'OpenOffice to PDF',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function Page() {
  const primaryColor = THEME?.primary || "#D24726";
  return (
    <div className='bg-[#FDF0EC]'>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD),
        }}
      />

      <SiteHeader theme={THEME} />

      {/* =========================================================
          HERO
      ========================================================== */}
      <main>
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-8">
          <header className="mb-7 text-center">
            <h1
              className="mb-3 text-xl font-bold tracking-tight md:text-2xl"
              style={{ color: THEME.primary }}
            >
              OpenOffice to PDF Converter — Free Online
            </h1>

            <p className="mx-auto max-w-2xl text-base leading-7 text-gray-700 md:text-lg">
              Convert OpenOffice documents to PDF online with a fast,
              simple converter. Upload your file, convert it to PDF,
              and download the finished document without installing
              additional software.
            </p>
          </header>
          <PageThemeSync theme={THEME} />

          <ToolConverter
            slug="openoffice-to-pdf"
            headline="OpenOffice to PDF Converter"
            description="Convert OpenOffice documents to PDF online. Upload your file and download your converted PDF."
            icon="FileText"
            accept=".odt,.ods,.odp,.sxw"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />

          <p className="mt-4 text-center text-sm text-gray-500">
            Free online conversion • No software installation required
          </p>
        </section>

        {/* =========================================================
            SHORT INTRO
        ========================================================== */}


        {/* =========================================================
            SUPPORTED FORMATS
        ========================================================== */}

        {/* =========================================================
            HOW TO
        ========================================================== */}
        <HowTo steps={HOW_TO_STEPS} theme={THEME} />
 <ToolsGrid
          heading="Related PDF Conversion Tools"
          currentSlug="openoffice-to-pdf"
          theme={THEME} 
        />
        {/* =========================================================
            FEATURES
        ========================================================== */}
        <Features features={FEATURES} theme={THEME} />
        <InternalResourceLinks
  currentSlug="openoffice-to-pdf"
theme={THEME}
/>
        <section className="mx-auto max-w-[960px] px-5 py-8">
          <div
            className="rounded-2xl p-6 md:p-8"
            style={{ backgroundColor: THEME.light }}
          >
            <h2
              className="mb-3 text-2xl font-bold md:text-3xl"
              style={{ color: THEME.primary }}
            >
              Convert OpenOffice to PDF Online
            </h2>

            <p className="leading-7 text-gray-700">
              Need to share an OpenOffice document as a PDF? Our{' '}
              <strong>OpenOffice to PDF converter</strong> gives you a
              straightforward online way to create a PDF from your document.
              Upload your file, start the conversion, and download the result.
              You can use the converter from a desktop or laptop without
              installing a separate PDF conversion program.
            </p>
          </div>
        </section>

        {/* =========================================================
            PRIMARY SEO CONTENT
        ========================================================== */}
        <section className="mx-auto max-w-[960px] px-5 py-8">
          <h2
            className="mb-4 text-2xl font-bold md:text-3xl"
            style={{ color: THEME.primary }}
          >
            How Do I Convert OpenOffice to PDF?
          </h2>

          <p className="mb-6 leading-7 text-gray-700">
            If you are looking for the easiest way to{' '}
            <strong>convert OpenOffice to PDF</strong>, an online converter
            can save you time. Instead of installing another application or
            configuring a desktop workflow, you can upload your document
            directly to the converter above and create a PDF in a few steps.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-gray-200 p-6">
              <div
                className="mb-3 text-lg font-bold"
                style={{ color: THEME.primary }}
              >
                1. Upload
              </div>

              <h3 className="mb-2 text-lg font-semibold">
                Upload Your OpenOffice File
              </h3>

              <p className="text-sm leading-6 text-gray-600">
                Select the OpenOffice document you want to turn into a PDF.
                You can use the upload area above to choose your file from
                your computer.
              </p>
            </article>

            <article className="rounded-xl border border-gray-200 p-6">
              <div
                className="mb-3 text-lg font-bold"
                style={{ color: THEME.primary }}
              >
                2. Convert
              </div>

              <h3 className="mb-2 text-lg font-semibold"  style={{ color: THEME.primary }}>
                Start the PDF Conversion
              </h3>

              <p className="text-sm leading-6 text-gray-600">
                Start the conversion and let the online OpenOffice to PDF
                converter process your document.
              </p>
            </article>

            <article className="rounded-xl border border-gray-200 p-6">
              <div
                className="mb-3 text-lg font-bold"
                style={{ color: THEME.primary }}
              >
                3. Download
              </div>

              <h3 className="mb-2 text-lg font-semibold">
                Download Your PDF
              </h3>

              <p className="text-sm leading-6 text-gray-600">
                Once conversion is complete, download your PDF and use it for
                sharing, printing, submitting, or archiving.
              </p>
            </article>
          </div>
        </section>

        {/* =========================================================
            CONVERTER EXPLANATION
        ========================================================== */}
        <section className="mx-auto max-w-[960px] px-5 py-8">
          <h2
            className="mb-4 text-2xl font-bold md:text-3xl"
            style={{ color: THEME.primary }}
          >
            OpenOffice to PDF Converter Online
          </h2>

          <p className="mb-5 leading-7 text-gray-700">
            An <strong>OpenOffice to PDF converter online</strong> is useful
            when you need a PDF version of a document without changing your
            normal workflow. PDF is widely supported across computers,
            browsers, phones, and document-management systems, making it a
            convenient format for sharing finished documents.
          </p>

          <p className="mb-5 leading-7 text-gray-700">
            With FreePDFConvert, the process is designed to stay simple:
            choose your document, start the conversion, and download the
            resulting PDF. There is no need to search through complicated
            export settings when you only need a standard PDF copy.
          </p>

          <h3 className="mb-3 mt-8 text-xl font-semibold"  style={{ color: THEME.primary }}>
            Change OpenOffice to PDF for Easy Sharing
          </h3>

          <p className="mb-5 leading-7 text-gray-700">
            Converting an OpenOffice document to PDF can be useful when sending
            a document to someone who does not use the same office software.
            PDF provides a consistent document format that is convenient for
            email attachments, printing, online submissions, and archiving.
          </p>

          <h3 className="mb-3 mt-8 text-xl font-semibold"  style={{ color: THEME.primary }}>
            Convert a Document to PDF Without Installing Software
          </h3>

          <p className="mb-5 leading-7 text-gray-700">
            If you do not want to install desktop conversion software, the
            online OpenOffice PDF converter provides a browser-based
            alternative. Open this page, upload your document, and complete
            the conversion from your browser.
          </p>

          <h3 className="mb-3 mt-8 text-xl font-semibold"  style={{ color: THEME.primary }}>
            Convert Doc to PDF Using OpenOffice
          </h3>

          <p className="leading-7 text-gray-700">
            If your goal is specifically to{' '}
            <strong>convert a document to PDF using OpenOffice</strong>, you
            can also use OpenOffice's built-in PDF export functionality.
            An online converter is another option when you want a quick
            browser-based workflow instead of opening the desktop application.
          </p>
        </section>

        {/* =========================================================
            WHY PDF
        ========================================================== */}
        <section className="mx-auto max-w-[960px] px-5 py-8">
          <h2
            className="mb-4 text-2xl font-bold md:text-3xl"
            style={{ color: THEME.primary }}
          >
            Why Convert OpenOffice to PDF?
          </h2>

          <p className="mb-5 leading-7 text-gray-700">
            PDF is often a practical final format when a document is ready to
            share or print. Converting your OpenOffice file to PDF can make
            the document easier to distribute while reducing dependence on
            the software originally used to create it.
          </p>

          <ul className="space-y-3 text-gray-700">
            <li className="flex gap-3">
              <span
                className="mt-1 font-bold"
                style={{ color: THEME.primary }}
              >
                ✓
              </span>
              <span>
                <strong>Easy to share:</strong> Send the finished PDF through
                email, messaging, or cloud storage.
              </span>
            </li>

            <li className="flex gap-3">
              <span
                className="mt-1 font-bold"
                style={{ color: THEME.primary }}
              >
                ✓
              </span>
              <span>
                <strong>Easy to print:</strong> PDF is commonly used for
                documents that need consistent printing.
              </span>
            </li>

            <li className="flex gap-3">
              <span
                className="mt-1 font-bold"
                style={{ color: THEME.primary }}
              >
                ✓
              </span>
              <span>
                <strong>Convenient format:</strong> PDF can be opened on a
                wide range of devices and platforms.
              </span>
            </li>

            <li className="flex gap-3">
              <span
                className="mt-1 font-bold"
                style={{ color: THEME.primary }}
              >
                ✓
              </span>
              <span>
                <strong>Simple workflow:</strong> Convert your document and
                download the PDF from one browser page.
              </span>
            </li>
          </ul>
        </section>
        <FAQ_openoffice_to_pdf faqs={FAQS} theme={THEME} />

        {/* =========================================================
            RELATED TOOLS
        ========================================================== */}
       

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}