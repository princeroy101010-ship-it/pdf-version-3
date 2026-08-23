import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_iwork_to_pdf } from '@/components/faq/Faqiwork-to-pdf'; 
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';


const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/iwork-to-pdf`;
const OG_IMAGE = `${SITE_URL}/og-image.png`;

const PAGE_TITLE =
  'iWork to PDF Converter — Convert Pages, Numbers & Keynote to PDF';

const PAGE_DESCRIPTION =
  'Convert iWork files to PDF online for free. Convert Apple Pages, Numbers and Keynote documents to PDF without installing software. Fast, simple and easy to use.';

export const metadata = {
  title: PAGE_TITLE,

  description: PAGE_DESCRIPTION,

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'iWork to PDF Converter',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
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
};

const THEME = {
  primary: '#1C1C1E',
  light: '#F2F2F7',
};

const FORMATS = [
  'PAGES',
  'NUMBERS',
  'KEY',
];

const HOW_TO = [
  'Upload your Apple iWork Pages, Numbers, or Keynote file.',
  'Start the conversion and let the tool process your iWork document.',
  'Download your converted PDF and open or share it on any device.',
];

const FEATURES = [
  'Convert iWork files to PDF online',
  'Convert Pages documents to PDF',
  'Convert Numbers spreadsheets to PDF',
  'Convert Keynote presentations to PDF',
  'Preserves document layouts and visual formatting',
  'Works online without installing iWork',
  'Simple PDF output for sharing and printing',
  'Free online conversion',
];




// -----------------------------------------------------------------------------
// Structured Data
// -----------------------------------------------------------------------------

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: 'FreePDFConvert',
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#application`,
      },
    },

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#application`,
      name: 'iWork to PDF Converter',
      url: PAGE_URL,
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'PDF Converter',
      operatingSystem: 'Windows, macOS, Linux, ChromeOS, Android, iOS',
      browserRequirements: 'Requires a modern web browser with file upload support.',
      description:
        'Online tool for converting supported Apple iWork Pages, Numbers, and Keynote files to PDF.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: FEATURES,
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Convert iWork to PDF',
      description:
        'Follow these steps to convert a supported iWork Pages, Numbers, or Keynote file to PDF online.',
      totalTime: 'PT1M',
      step: HOW_TO.map((text, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: `Step ${index + 1}`,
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
          name: 'PDF Tools',
          item: `${SITE_URL}/tools`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'iWork to PDF',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function Page() {
  
  return (
    <div className="min-h-screen bg-[#FDF0EC]" >
      {/* ------------------------------------------------------------------ */}
      {/* Structured Data                                                     */}
      {/* ------------------------------------------------------------------ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Header                                                              */}
      {/* ------------------------------------------------------------------ */}
      <SiteHeader theme={THEME} />

      <main>

        <section
          aria-labelledby="iwork-to-pdf-heading"
          className="mx-auto max-w-[960px] px-5 pt-10 pb-8"
        >
          <ToolConverter
            slug="iwork-to-pdf"
            headline="iWork to PDF Converter — Free Online"
            description="Convert Apple Pages, Numbers, and Keynote files to PDF online. Upload your iWork document, convert it, and download a PDF that's easy to share, view, and print."
            icon="FileText"
            accept=".pages,.numbers,.key"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

   
    

   
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
           <ToolsGrid
          heading="Related PDF Conversion Tools"
          currentSlug="iwork-to-pdf"
          theme={THEME}
        />

        {/* ---------------------------------------------------------------- */}
        {/* FEATURES                                                          */}
        {/* ---------------------------------------------------------------- */}
        <Features
          features={FEATURES}
          theme={THEME}
        />
          <InternalResourceLinks
  currentSlug="iwork-to-pdf"
theme={THEME}
/>
          <PageThemeSync theme={THEME} />

    <section className="mx-auto max-w-[960px] px-5 py-8">
          <div className="prose prose-gray max-w-none">
            <h1
              id="iwork-to-pdf-heading"
              className="text-2xl font-bold tracking-tight sm:text-2xl"
              style={{ color: THEME.primary }}
            >
              iWork to PDF Converter
            </h1>

            <p className="mt-4 text-lg leading-8 text-gray-700">
              Convert supported{' '}
              <strong>Apple iWork files to PDF</strong> with a simple online
              converter. You can convert Pages documents, Numbers spreadsheets,
              and Keynote presentations into PDF files that are easier to
              share, view, archive, and print.
            </p>

            <p className="mt-4 leading-7 text-gray-700">
              If you are looking for an{' '}
              <strong>iWork to PDF converter</strong>, you can upload your
              supported iWork document above and start the conversion without
              needing a dedicated PDF application. The resulting PDF can be
              opened on devices and operating systems that support standard PDF
              readers.
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* PRIMARY SEO CONTENT                                               */}
        {/* ---------------------------------------------------------------- */}
        <section className="mx-auto max-w-[960px] px-5 py-8">
          <div className="space-y-8">
            {/* iWork Pages */}
            <article>
              <h2
                className="text-2xl font-bold tracking-tight"
                style={{ color: THEME.primary }}
              >
                Convert iWork Pages to PDF
              </h2>

              <p className="mt-3 leading-7 text-gray-700">
                <strong>iWork Pages to PDF</strong> conversion is useful when
                you need to share an Apple Pages document with someone who
                does not use Pages. Convert a supported Pages file into PDF to
                make the document easier to distribute, view, and print.
              </p>

              <p className="mt-3 leading-7 text-gray-700">
                PDF is widely supported across computers, phones, tablets, and
                web browsers. This makes it a practical format for documents
                such as reports, letters, assignments, forms, and other Pages
                documents.
              </p>
            </article>

            {/* Numbers */}
            <article>
              <h2
                className="text-2xl font-bold tracking-tight"
                style={{ color: THEME.primary }}
              >
                Convert iWork Numbers to PDF
              </h2>

              <p className="mt-3 leading-7 text-gray-700">
                Need to share an Apple Numbers spreadsheet as a fixed document?
                Convert a supported <strong>Numbers file to PDF</strong> for
                easier viewing and printing. PDF is especially useful when
                recipients only need to review the spreadsheet rather than
                edit its original data.
              </p>

              <p className="mt-3 leading-7 text-gray-700">
                A PDF version can also be useful for reports, invoices,
                schedules, financial summaries, and spreadsheet-based
                documents that need to be shared in a consistent format.
              </p>
            </article>

            {/* Keynote */}
            <article>
              <h2
                className="text-2xl font-bold tracking-tight"
                style={{ color: THEME.primary }}
              >
                Convert iWork Keynote to PDF
              </h2>

              <p className="mt-3 leading-7 text-gray-700">
                Convert supported <strong>iWork Keynote files to PDF</strong>
                when you need a portable version of a presentation. A PDF
                represents the presentation as pages, making it convenient for
                sharing, reviewing, archiving, and printing.
              </p>

              <p className="mt-3 leading-7 text-gray-700">
                Unlike an editable presentation file, a PDF is primarily
                intended for viewing and distribution. Interactive presentation
                behavior such as animations and transitions should not be
                expected to remain interactive in a standard PDF.
              </p>
            </article>

            {/* Main Query */}
            <article>
              <h2
                className="text-2xl font-bold tracking-tight"
                style={{ color: THEME.primary }}
              >
                Convert iWork to PDF Online
              </h2>

              <p className="mt-3 leading-7 text-gray-700">
                When you <strong>convert iWork to PDF</strong>, you create a
                portable document that is easier to open and share across
                different platforms. Instead of requiring the recipient to
                have the same Apple productivity application, you can provide
                a standard PDF file.
              </p>

              <p className="mt-3 leading-7 text-gray-700">
                This is useful for students, businesses, teachers,
                professionals, and anyone who needs to distribute an iWork
                document in a widely supported format.
              </p>
            </article>

            <article>
              <h2
                className="text-2xl font-bold tracking-tight"
                style={{ color: THEME.primary }}
              >
                Why Convert iWork Files to PDF?
              </h2>

              <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-gray-700">
                <li>
                  <strong>Easy sharing:</strong> PDF files are convenient to
                  send by email, messaging, or cloud storage.
                </li>

                <li>
                  <strong>Broad compatibility:</strong> PDFs can be opened by
                  many devices and operating systems.
                </li>

                <li>
                  <strong>Consistent presentation:</strong> PDF is designed
                  primarily for displaying documents in a fixed page format.
                </li>

                <li>
                  <strong>Printing:</strong> PDFs are commonly used for
                  documents that need to be printed.
                </li>

                <li>
                  <strong>Simple archiving:</strong> PDF provides a convenient
                  distribution format for keeping a copy of a finished
                  document.
                </li>
              </ul>
            </article>

          
            <article>
              <h2
                className="text-2xl font-bold tracking-tight"
                style={{ color: THEME.primary }}
              >
                Use an iWork to PDF Converter Without Installing PDF Software
              </h2>

              <p className="mt-3 leading-7 text-gray-700">
                An online converter can be useful when you simply need a PDF
                copy of a supported iWork document. Upload the file, start the
                conversion, and download the generated PDF instead of setting
                up separate desktop PDF conversion software.
              </p>

              <p className="mt-3 leading-7 text-gray-700">
                The tool can be accessed through a modern web browser, making
                the workflow convenient across different computers and devices.
              </p>
            </article>

            {/* iWorks variation */}
            <article>
              <h2
                className="text-xl font-bold tracking-tight"
                style={{ color: THEME.primary }}
              >
                iWork and iWorks to PDF
              </h2>

              <p className="mt-3 leading-7 text-gray-700">
                Some people search for an{' '}
                <strong>iWorks to PDF converter</strong> when looking for a
                way to convert Apple iWork documents. The correct product name
                is generally written as <strong>iWork</strong>, and this page
                covers supported iWork Pages, Numbers, and Keynote files.
              </p>
            </article>
          </div>
        </section>
        <section className="mx-auto max-w-[960px] px-5 py-10">
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
            <h2
              className="text-2xl font-bold tracking-tight"
              style={{ color: THEME.primary }}
            >
              A Simple Way to Convert iWork Documents to PDF
            </h2>

            <p className="mt-4 leading-7 text-gray-700">
              Whether you need to convert an iWork Pages document, Numbers
              spreadsheet, or Keynote presentation, PDF provides a convenient
              format for sharing finished documents. Upload a supported file
              above to begin.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-5">
                <h3 className="font-semibold text-gray-900">
                  Pages to PDF
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Share Pages documents as portable PDF files.
                </p>
              </div>

              <div className="rounded-xl bg-white p-5">
                <h3 className="font-semibold text-gray-900">
                  Numbers to PDF
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Turn supported spreadsheets into PDF documents.
                </p>
              </div>

              <div className="rounded-xl bg-white p-5">
                <h3 className="font-semibold text-gray-900">
                  Keynote to PDF
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Share presentation slides as standard PDF pages.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* FAQ                                                               */}
        {/* ---------------------------------------------------------------- */}
        <FAQ_iwork_to_pdf
          faqs={FAQS}
          theme={THEME}
        />

        {/* ---------------------------------------------------------------- */}
        {/* RELATED TOOLS                                                     */}
        {/* ---------------------------------------------------------------- */}
     

       
      </main>

      {/* ------------------------------------------------------------------ */}
      {/* Footer                                                              */}
      {/* ------------------------------------------------------------------ */}
      <SiteFooter />
    </div>
  );
}