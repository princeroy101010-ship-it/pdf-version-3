
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import {
  FAQ_xml_to_pdf,
  FAQS,
} from '@/components/faq/Faqxml-to-pdf';
import { PageThemeSync } from '@/context/theme-context';

/**
 * ============================================================
 * SEO / URL CONFIGURATION
 * ============================================================
 *
 * IMPORTANT:
 * Keep metadataBase configured in your root layout.js/layout.tsx.
 * Example:
 *
 * metadataBase: new URL('https://freepdfconvert.io')
 *
 * This allows the canonical URL below to resolve correctly.
 */

const PAGE_URL = '/xml-to-pdf';

const PAGE_TITLE =
  'XML to PDF Converter – Convert XML to PDF Online Free';

const PAGE_DESCRIPTION =
  'Convert XML to PDF online for free. Upload an XML file and quickly convert XML data into a readable PDF document. No software installation required.';

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['XML'];

/**
 * ============================================================
 * HOW TO
 * ============================================================
 */

const HOW_TO = [
  'Upload your XML file to the XML to PDF converter.',
  'Start the conversion to convert your XML document into PDF format.',
  'Preview and download your converted PDF file.',
];

/**
 * ============================================================
 * FEATURES
 * ============================================================
 */

const FEATURES = [
  'Fast XML to PDF Conversion',
  'Simple Online XML File Converter',
  'Readable PDF Document Output',
  'Works Directly in Your Browser',
  'No Software Installation Required',
  'Free Online XML to PDF Tool',
];

/**
 * ============================================================
 * RELATED TOOLS
 * ============================================================
 */

const RELATED = [
  'html-to-pdf',
  'txt-to-pdf',
  'pdf-to-txt',
  'excel-to-json',
];

/**
 * ============================================================
 * METADATA
 * ============================================================
 */

export const metadata = {
  title: PAGE_TITLE,

  description: PAGE_DESCRIPTION,

  keywords: [
    'xml to pdf',
    'xml to pdf converter',
    'convert xml to pdf',
    'convert xml to pdf online',
    'xml to pdf online',
    'xml to pdf converter online',
    'xml to pdf converter free',
    'free xml to pdf converter',
    'convert xml file to pdf',
    'convert an xml file to pdf',
    'how to convert xml to pdf',
    'how to convert an xml file to pdf',
    'how to change xml to pdf',
    'how to change xml file to pdf',
    'xml file to pdf',
    'xml document to pdf',
    'online xml converter',
    'xml document converter',
    'transform xml to pdf',
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },

  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },

  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

/**
 * ============================================================
 * STRUCTURED DATA
 * ============================================================
 *
 * Keep the JSON-LD consistent with visible page content.
 *
 * The root layout should have:
 *
 * metadataBase: new URL('https://freepdfconvert.io')
 *
 * so relative URLs can resolve correctly in metadata.
 */

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',

  '@graph': [
    /**
     * --------------------------------------------------------
     * WEB PAGE
     * --------------------------------------------------------
     */
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: 'en',
      isPartOf: {
        '@id': '/#website',
      },
      about: {
        '@id': `${PAGE_URL}#webapp`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
    },

    /**
     * --------------------------------------------------------
     * WEB APPLICATION
     * --------------------------------------------------------
     */
    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#webapp`,
      name: 'XML to PDF Converter',
      url: PAGE_URL,
      description:
        'Free online XML to PDF converter that converts XML files into readable PDF documents.',
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'File Conversion',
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

      featureList: [
        'Convert XML to PDF',
        'Convert XML files online',
        'Convert XML documents to PDF',
        'Free XML to PDF conversion',
        'Download converted PDF files',
        'No software installation required',
      ],

      potentialAction: {
        '@type': 'ConvertAction',
        name: 'Convert XML to PDF',
        target: PAGE_URL,
      },
    },

    /**
     * --------------------------------------------------------
     * HOW TO
     * --------------------------------------------------------
     */
    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Convert XML to PDF Online',
      description:
        'Follow these simple steps to convert an XML file to PDF online.',
      totalTime: 'PT1M',

      step: HOW_TO.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name:
          index === 0
            ? 'Upload XML File'
            : index === 1
              ? 'Convert XML to PDF'
              : 'Download PDF',
        text: step,
      })),
    },

    /**
     * --------------------------------------------------------
     * FAQ
     * --------------------------------------------------------
     */
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },

    /**
     * --------------------------------------------------------
     * BREADCRUMBS
     * --------------------------------------------------------
     */
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: '/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'XML to PDF Converter',
          item: PAGE_URL,
        },
      ],
    },

    /**
     * --------------------------------------------------------
     * WEBSITE
     * --------------------------------------------------------
     *
     * This connects the converter page to the main website.
     * The canonical domain should be defined by metadataBase
     * in your root layout.
     */
    {
      '@type': 'WebSite',
      '@id': '/#website',
      url: '/',
      name: 'Online File Converter',
      description:
        'Free online file conversion tools for documents and digital files.',
      inLanguage: 'en',
    },
  ],
};

/**
 * ============================================================
 * PAGE
 * ============================================================
 */

export default function Page() {
  return (
    <div className="min-h-screen bg-[#FDF0EC] text-slate-900">
      <SiteHeader theme={THEME} />

      <main>
        {/* ===================================================
            PRIMARY XML TO PDF CONVERTER
        ==================================================== */}

        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="xml-to-pdf-heading"
        >
          <ToolConverter
            slug="xml-to-pdf"
            headline="XML to PDF Converter"
            description="Convert XML to PDF online for free. Upload an XML file and turn it into a readable PDF document in a few simple steps."
            icon="FileCode"
            accept=".xml"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

        {/* ===================================================
            HOW TO CONVERT XML TO PDF
        ==================================================== */}
                    <PageThemeSync theme={THEME} />

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />

        {/* ===================================================
            RELATED / INTERNAL TOOLS
        ==================================================== */}

        <ToolsGrid
          heading="More PDF and Document Tools"
          currentSlug="xml-to-pdf"
          theme={THEME}
        />

        {/* ===================================================
            FEATURES
        ==================================================== */}

        <Features
          features={FEATURES}
          theme={THEME}
        />
  <InternalResourceLinks
  currentSlug="xml-to-pdf"
  theme={THEME}
/>

        {/* ===================================================
            SEO SUPPORTING CONTENT
        ==================================================== */}

        <section
          className="mx-auto max-w-[960px] px-5 pb-12"
          aria-labelledby="xml-to-pdf-overview"
        >
          <div className="space-y-10">

            {/* ------------------------------------------------
                SECTION 1
            ------------------------------------------------- */}

            <div className="space-y-4">
              <h2
                id="xml-to-pdf-overview"
                className="
                  text-2xl
                  font-bold
                  leading-tight
                  tracking-tight
                  text-slate-900
                  sm:text-3xl
                "
                style={{ color: THEME.primary }}
              >
                Convert XML to PDF Online
              </h2>

              <p className="text-[16px] leading-7 text-slate-600">
                Need to convert an XML file to PDF? This online XML to PDF
                converter lets you upload an XML document and convert it into
                a PDF file without installing desktop software. The tool is
                designed for a simple, fast, and convenient XML to PDF
                conversion workflow.
              </p>

              <p className="text-[16px] leading-7 text-slate-600">
                Whether you are looking for an{' '}
                <strong className="font-semibold text-slate-900">
                  XML to PDF converter
                </strong>
                , need to{' '}
                <strong className="font-semibold text-slate-900">
                  convert XML to PDF online
                </strong>
                , or want to turn an{' '}
                <strong className="font-semibold text-slate-900">
                  XML file into PDF
                </strong>
                , upload your XML document above and start the conversion.
              </p>
            </div>

            {/* ------------------------------------------------
                SECTION 2
            ------------------------------------------------- */}

            <div className="space-y-4">
              <h2
                className="
                  text-2xl
                  font-bold
                  leading-tight
                  tracking-tight
                  text-slate-900
                  sm:text-3xl
                "
                style={{ color: THEME.primary }}
              >
                How to Convert XML to PDF
              </h2>

              <p className="text-[16px] leading-7 text-slate-600">
                Converting XML to PDF is simple and only takes a few steps:
              </p>

              <ol
                className="
                  ml-5
                  list-decimal
                  space-y-3
                  pl-2
                  text-[16px]
                  leading-7
                  text-slate-600
                  marker:font-semibold
                  marker:text-slate-900
                "
              >
                <li className="pl-2">
                  <strong className="font-semibold text-slate-900">
                    Upload your XML file
                  </strong>{' '}
                  to the XML to PDF converter.
                </li>

                <li className="pl-2">
                  <strong className="font-semibold text-slate-900">
                    Start the XML to PDF conversion
                  </strong>{' '}
                  and let the converter process your XML document.
                </li>

                <li className="pl-2">
                  <strong className="font-semibold text-slate-900">
                    Download your PDF file
                  </strong>{' '}
                  when the conversion is complete.
                </li>
              </ol>
            </div>

            {/* ------------------------------------------------
                SECTION 3
            ------------------------------------------------- */}

            <div className="space-y-4">
              <h2
                className="
                  text-2xl
                  font-bold
                  leading-tight
                  tracking-tight
                  text-slate-900
                  sm:text-3xl
                "
                style={{ color: THEME.primary }}
              >
                XML to PDF Online Free
              </h2>

              <p className="text-[16px] leading-7 text-slate-600">
                If you need a free way to convert XML to PDF online, this
                browser-based XML converter provides a straightforward
                conversion workflow. You do not need to manually rename the
                file extension or change the XML filename to PDF. Instead, the
                XML document is processed and converted into a PDF file.
              </p>

              <p className="text-[16px] leading-7 text-slate-600">
                Using an online XML to PDF converter can be useful when you
                need a PDF version of structured XML information for viewing,
                sharing, printing, or document-based workflows.
              </p>
            </div>

            {/* ------------------------------------------------
                SECTION 4
            ------------------------------------------------- */}

            <div className="space-y-4">
              <h2
                className="
                  text-2xl
                  font-bold
                  leading-tight
                  tracking-tight
                  text-slate-900
                  sm:text-3xl
                "
                style={{ color: THEME.primary }}
              >
                Why Convert XML to PDF?
              </h2>

              <p className="text-[16px] leading-7 text-slate-600">
                XML is commonly used to store and exchange structured data,
                while PDF is widely used for documents that need to be viewed,
                shared, printed, or archived. Converting XML to PDF can make
                structured information easier to present as a document.
              </p>

              <p className="text-[16px] leading-7 text-slate-600">
                An XML to PDF converter is especially useful when you need to
                turn XML-based information into a more familiar document format
                without manually creating a PDF from the source data.
              </p>
            </div>

            {/* ------------------------------------------------
                SECTION 5
            ------------------------------------------------- */}

            <div className="space-y-4">
              <h2
                className="
                  text-2xl
                  font-bold
                  leading-tight
                  tracking-tight
                  text-slate-900
                  sm:text-3xl
                "
                style={{ color: THEME.primary }}
              >
                Convert an XML File to PDF Without Software
              </h2>

              <p className="text-[16px] leading-7 text-slate-600">
                You can use the online XML to PDF converter directly from a
                modern web browser. There is no need to install a dedicated
                desktop XML converter just to create a PDF from an XML file.
                Upload the .xml file, start the conversion, and download the
                resulting PDF document.
              </p>
            </div>

            {/* ------------------------------------------------
                SECTION 6
            ------------------------------------------------- */}

            <div className="space-y-4">
              <h2
                className="
                  text-2xl
                  font-bold
                  leading-tight
                  tracking-tight
                  text-slate-900
                  sm:text-3xl
                "
                style={{ color: THEME.primary }}
              >
                XML File to PDF Converter
              </h2>

              <p className="text-[16px] leading-7 text-slate-600">
                An XML file contains structured information that may not be
                convenient to read as a raw XML document. Converting XML to PDF
                provides a document-oriented format that is easier to open,
                share, and print in many everyday workflows.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================
            FAQ INTRODUCTION
        ==================================================== */}

        <section
          className="mx-auto max-w-[960px] px-5 py-12"
          aria-labelledby="xml-to-pdf-faq-heading"
        >
          <div className="space-y-4">
            <h2
              id="xml-to-pdf-faq-heading"
              className="
                text-2xl
                font-bold
                leading-tight
                tracking-tight
                text-slate-900
                sm:text-3xl
              "
              style={{ color: THEME.primary }}
            >
              Frequently Asked Questions About XML to PDF
            </h2>

            <p className="text-[16px] leading-7 text-slate-600">
              Find answers to common questions about converting XML files to
              PDF, including how to convert XML online, how to change an XML
              file into PDF, and how an XML to PDF converter works.
            </p>
          </div>
        </section>

        {/* ===================================================
            FAQ
        ==================================================== */}

        <FAQ_xml_to_pdf
          faqs={FAQS}
          theme={THEME}
        />
      </main>

      {/* =====================================================
          FOOTER
      ====================================================== */}

      <SiteFooter theme={THEME} />

      {/* =====================================================
          JSON-LD
      ====================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />
    </div>
  );
}

