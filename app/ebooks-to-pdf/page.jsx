import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_ebook_to_pdf } from '@/components/faq/Faqebook-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

/* =========================================================
   SITE CONFIG
   ========================================================= */

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_PATH = '/ebooks-to-pdf';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const SITE_NAME = 'FreePDFConvert';

/* =========================================================
   SEO METADATA
   Primary keyword:
   - ebook to pdf

   Secondary keywords:
   - convert ebook to pdf
   - ebooks to pdf
   - convert ebooks to pdf
   - ebook to pdf converter
   - how to convert ebook to pdf
   ========================================================= */

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: 'eBook to PDF Converter — Convert eBooks to PDF Free',

  description:
    'Convert eBooks to PDF online for free. Upload an eBook and turn it into a PDF in seconds. Easy, fast, secure, and no signup required.',

  keywords: [
    'ebook to pdf',
    'convert ebook to pdf',
    'ebooks to pdf',
    'convert ebooks to pdf',
    'ebook to pdf converter',
    'ebook to pdf converter online',
    'how to convert ebook to pdf',
    'how to convert ebooks to pdf',
    'convert ebook to pdf online',
    'ebook converter to pdf',
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_NAME,

    title: 'eBook to PDF Converter — Convert eBooks to PDF Free',

    description:
      'Convert eBooks to PDF online for free. Fast, simple, and easy to use with no signup required.',

    images: [
      {
        url: `${SITE_URL}/og/ebook-to-pdf.png`,
        width: 1200,
        height: 630,
        alt: 'eBook to PDF Converter',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',

    title: 'eBook to PDF Converter — Free Online',

    description:
      'Convert eBooks to PDF online for free. Fast, simple, and no signup required.',

    images: [`${SITE_URL}/og/ebook-to-pdf.png`],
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

/* =========================================================
   DESIGN
   ========================================================= */

const THEME = {
  primary: '#E67E22',
  light: '#FEF3E8',
};

/* =========================================================
   SUPPORTED INPUT / OUTPUT
   IMPORTANT:
   These are intentionally generic because dedicated pages
   can target individual ebook formats separately.
   ========================================================= */

const FORMATS = ['Epub', 'Mobi', 'Azw', 'Azw3', 'Lit'];

/* =========================================================
   HOW TO
   ========================================================= */

const HOW_TO = [
  'Upload the eBook you want to convert to PDF.',
  'Start the eBook to PDF conversion with one click.',
  'Download your converted PDF when the conversion is complete.',
];

/* =========================================================
   FEATURES
   ========================================================= */

const FEATURES = [
  'Convert eBooks to PDF online',
  'Simple one-click conversion',
  'Works directly from your web browser',
  'No software installation required',
  'No signup required',
  'Fast PDF conversion',
  'Clean PDF output for reading and sharing',
  'Works across desktop and mobile devices',
];

/* =========================================================
   FAQ
   Targeting actual question opportunities from keyword data.
   ========================================================= */



/* =========================================================
   STRUCTURED DATA
   ========================================================= */

const jsonLd = {
  '@context': 'https://schema.org',

  '@graph': [
    /* -----------------------------------------------------
       WebPage
       ----------------------------------------------------- */

    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,

      url: PAGE_URL,

      name: 'eBook to PDF Converter — Convert eBooks to PDF Free',

      description:
        'Convert eBooks to PDF online for free with an easy-to-use browser-based converter.',

      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: SITE_NAME,
      },

      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },

      mainEntity: {
        '@id': `${PAGE_URL}#application`,
      },
    },

    /* -----------------------------------------------------
       Web Application
       No fabricated ratings.
       ----------------------------------------------------- */

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#application`,

      name: 'eBook to PDF Converter',

      url: PAGE_URL,

      description:
        'Free online tool for converting supported eBook files to PDF.',

      applicationCategory: 'UtilitiesApplication',

      operatingSystem: 'Windows, macOS, Linux, Android, iOS, ChromeOS',

      browserRequirements:
        'Requires a modern web browser with file upload support.',

      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },

      featureList: FEATURES,
    },

    /* -----------------------------------------------------
       HowTo
       ----------------------------------------------------- */

    {
      '@type': 'HowTo',

      '@id': `${PAGE_URL}#howto`,

      name: 'How to Convert an eBook to PDF',

      description:
        'Follow these steps to convert an eBook into a PDF online.',

      totalTime: 'PT1M',

      step: HOW_TO.map((text, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: `Step ${index + 1}`,
        text,
      })),
    },

    /* -----------------------------------------------------
       FAQ
       ----------------------------------------------------- */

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

    /* -----------------------------------------------------
       Breadcrumb
       ----------------------------------------------------- */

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
          name: 'eBook to PDF',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

/* =========================================================
   PAGE
   ========================================================= */

export default function Page() {
  return (
    <div className="min-h-screen bg-[#FDF0EC]">
      {/* ===================================================
          STRUCTURED DATA
          =================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      {/* ===================================================
          HEADER
          =================================================== */}

      <SiteHeader theme={THEME} />

      <main>
        {/* =================================================
            HERO / TOOL
            Primary keyword appears naturally in:
            - H1 inside ToolConverter
            - description
            - page title
            - URL
            ================================================= */}

        <section
          aria-labelledby="ebook-to-pdf-heading"
          className="mx-auto max-w-[1000px] px-5 pt-10 pb-8"
        >
          <ToolConverter
            slug="ebooks-to-pdf"
            headline="eBook to PDF Converter — Free Online"
            description="Convert eBooks to PDF online in seconds. Upload your eBook, convert it to PDF, and download the result without installing software or creating an account."
            icon="FileText"
            accept=".epub,.mobi,.azw,.azw3,.fb2,.lit"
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
          heading="Related eBook & PDF Tools"
          currentSlug="ebooks-to-pdf"
          theme={THEME}
        />
        {/* =================================================
            FEATURES
            ================================================= */}

        <Features
          features={FEATURES}
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
        {/* =================================================
            PRIMARY SEO INTRO
            ================================================= */}

        <section className="mx-auto max-w-[960px] px-5 py-8">
          <div className="prose prose-gray max-w-none">
            <h2
              className="mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              Convert eBook to PDF Online
            </h2>

            <p className="mb-5 leading-8 text-gray-700">
              Our <strong>eBook to PDF converter</strong> makes it easy to
              convert digital books into PDF files online. Upload a supported
              eBook, start the conversion, and download your PDF when it is
              ready. You can use the converter from a modern web browser
              without installing a desktop application.
            </p>

            <p className="mb-5 leading-8 text-gray-700">
              PDF is a convenient format for reading, sharing, printing, and
              storing documents because its pages have a fixed layout. If you
              need a PDF version of an eBook that you are authorized to
              convert, this tool provides a straightforward way to create one.
            </p>
          </div>
        </section>

        {/* =================================================
            HOW TO CONVERT
            ================================================= */}

        <section className="mx-auto max-w-[960px] px-5 py-8">
          <h2
            className="mb-5 text-2xl font-bold"
            style={{ color: THEME.primary }}
          >
            How to Convert an eBook to PDF
          </h2>

          <p className="mb-6 leading-8 text-gray-700">
            Converting an eBook to PDF only takes a few steps. You do not need
            to configure complicated conversion settings or install additional
            software.
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            <article className="rounded-xl border border-gray-200 p-6">
              <div
                className="mb-3 text-lg font-bold"
                style={{ color: THEME.primary }}
              >
                1. Upload your eBook
              </div>

              <p className="leading-7 text-gray-600">
                Select the supported eBook file you want to convert and upload
                it using the converter above.
              </p>
            </article>

            <article className="rounded-xl border border-gray-200 p-6">
              <div
                className="mb-3 text-lg font-bold"
                style={{ color: THEME.primary }}
              >
                2. Start conversion
              </div>

              <p className="leading-7 text-gray-600">
                Start the conversion and let the online tool process your
                eBook into a PDF document.
              </p>
            </article>

            <article className="rounded-xl border border-gray-200 p-6">
              <div
                className="mb-3 text-lg font-bold"
                style={{ color: THEME.primary }}
              >
                3. Download your PDF
              </div>

              <p className="leading-7 text-gray-600">
                When conversion finishes, download the generated PDF and open
                it with your preferred PDF reader.
              </p>
            </article>
          </div>
        </section>

        {/* =================================================
            SEARCH INTENT SECTION
            Targets:
            - convert ebook to pdf
            - convert ebooks to pdf
            - ebook to pdf online
            ================================================= */}

        <section className="mx-auto max-w-[960px] px-5 py-8">
          <h2
            className="mb-4 text-2xl font-bold"
            style={{ color: THEME.primary }}
          >
            Convert eBooks to PDF for Reading, Sharing, and Printing
          </h2>

          <p className="mb-5 leading-8 text-gray-700">
            An eBook is designed to adapt its content to different screen
            sizes, while PDF uses fixed pages. Converting an eBook to PDF can
            therefore be useful when you need a consistent document for
            reading, printing, annotation, or sharing.
          </p>

          <p className="mb-5 leading-8 text-gray-700">
            If you have an eBook file that you are permitted to convert,
            simply upload it above. The resulting PDF can be opened on
            computers, phones, tablets, and other devices that support PDF
            files.
          </p>

          <div className="rounded-xl border border-orange-100 bg-orange-50 p-6">
            <h3 className="mb-3 text-xl font-semibold text-gray-900">
              Why convert an eBook to PDF?
            </h3>

            <ul className="space-y-3 text-gray-700">
              <li>
                <strong>Fixed page layout:</strong> Keep a consistent page
                structure when viewing or printing.
              </li>

              <li>
                <strong>Easy sharing:</strong> PDF is widely supported across
                computers and mobile devices.
              </li>

              <li>
                <strong>Printing:</strong> Create a document that can be
                opened in standard PDF readers and printed.
              </li>

              <li>
                <strong>Archiving:</strong> Keep a fixed-layout copy of
                content you are authorized to preserve.
              </li>

              <li>
                <strong>Convenient reading:</strong> Open the resulting file
                with common PDF applications.
              </li>
            </ul>
          </div>
        </section>

        {/* =================================================
            EBOOK CONVERSION EXPLANATION
            ================================================= */}

        <section className="mx-auto max-w-[960px] px-5 py-8">
          <h2
            className="mb-4 text-2xl font-bold"
            style={{ color: THEME.primary }}
          >
            How eBook to PDF Conversion Works
          </h2>

          <p className="mb-5 leading-8 text-gray-700">
            eBooks and PDFs use different document models. Many eBook formats
            use reflowable content, meaning text can adapt to the size of the
            screen. PDF documents use fixed pages. During conversion, the
            eBook content is rendered into a paginated document so it can be
            viewed as a PDF.
          </p>

          <p className="mb-5 leading-8 text-gray-700">
            Because the two formats work differently, the exact appearance of
            a converted document can depend on the source file, fonts, images,
            embedded content, and other formatting information. For the best
            results, use a valid, readable source file.
          </p>
        </section>

        {/* =================================================
            SUPPORTED CONTENT
            ================================================= */}

        <section className="mx-auto max-w-[960px] px-5 py-8">
          <h2
            className="mb-4 text-2xl font-bold"
            style={{ color: THEME.primary }}
          >
            Supported eBook Files
          </h2>

          <p className="mb-5 leading-8 text-gray-700">
            The converter accepts supported eBook files and creates a PDF
            version of the uploaded content. Format availability can change as
            the conversion service is updated, so check the upload control for
            the currently accepted file extensions.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            <div className="rounded-lg border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900">
                Reflowable eBooks
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Designed for flexible reading layouts and different screen
                sizes.
              </p>
            </div>

            <div className="rounded-lg border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900">
                Digital Books
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Convert supported digital book files into a fixed PDF
                document.
              </p>
            </div>

            <div className="rounded-lg border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900">
                PDF Output
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Download the converted document as a standard PDF file.
              </p>
            </div>
          </div>
        </section>

        {/* =================================================
            FORMAT-SPECIFIC INTERNAL LINK STRATEGY
            Important:
            Do NOT make this page compete aggressively with
            dedicated format pages.
            ================================================= */}

        <section className="mx-auto max-w-[960px] px-5 py-8">
          <h2
            className="mb-4 text-2xl font-bold"
            style={{ color: THEME.primary }}
          >
            Need a Specific eBook Conversion?
          </h2>

          <p className="mb-5 leading-8 text-gray-700">
            If you are looking for a conversion for a specific eBook format,
            use the dedicated converter for that format. Keeping format
            specific searches on their own pages helps you find the most
            relevant tool.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="/epub-to-pdf"
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-orange-300 hover:text-orange-600"
            >
              eBook format to PDF
            </a>

            <a
              href="/mobi-to-pdf"
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-orange-300 hover:text-orange-600"
            >
              MOBI to PDF
            </a>

            <a
              href="/azw3-to-pdf"
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-orange-300 hover:text-orange-600"
            >
              AZW3 to PDF
            </a>
          </div>
        </section>

        {/* =================================================
            PRIVACY / TRUST
            ================================================= */}

        <section className="mx-auto max-w-[960px] px-5 py-8">
          <h2
            className="mb-4 text-2xl font-bold"
            style={{ color: THEME.primary }}
          >
            Convert eBooks Online with Confidence
          </h2>

          <p className="mb-5 leading-8 text-gray-700">
            When using any online file converter, only upload files that you
            are authorized to process. Avoid uploading confidential or
            sensitive documents unless you are comfortable with the service's
            file-processing practices.
          </p>

          <p className="leading-8 text-gray-700">
            FreePDFConvert is built to make document conversion simple: upload
            a supported file, convert it, and download the resulting PDF
            without unnecessary steps or account creation.
          </p>
        </section>

        {/* =================================================
            FORMATS
            ================================================= */}

   

        {/* =================================================
            HOW TO COMPONENT
            ================================================= */}

    
 <InternalResourceLinks
  currentSlug="ebooks-to-pdf"
theme={THEME}
/>
        {/* =================================================
            FAQ
            ================================================= */}

        <FAQ_ebook_to_pdf
          faqs={FAQS}
          theme={THEME}
        />

        {/* =================================================
            RELATED TOOLS
            ================================================= */}


     
      </main>

      {/* ===================================================
          FOOTER
          =================================================== */}

      <SiteFooter />
    </div>
  );
}