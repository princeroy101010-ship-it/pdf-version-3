import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_ppt_to_pdf } from '@/components/faq/Faqppt-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

/* =========================================================
   SEO CONFIG
========================================================= */

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/powerpoint-to-pdf`;

export const metadata = {
  title: 'PPTX to PDF Converter — Convert PowerPoint to PDF Online',

  description:
    'Convert PPTX and PPT PowerPoint presentations to PDF online for free. Preserve slides, layouts, images, and formatting without installing PowerPoint.',

  keywords: [
    'pptx to pdf',
    'pptx to pdf converter',
    'ppt to pdf',
    'convert pptx to pdf',
    'powerpoint to pdf',
    'convert powerpoint to pdf',
    'how to convert powerpoint to pdf',
    'convert pptx to pdf online',
    'powerpoint to pdf converter',
    'ppt to pdf converter',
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
    title: 'PPTX to PDF Converter — Convert PowerPoint to PDF Online',

    description:
      'Convert PPTX and PPT PowerPoint presentations to PDF online for free. Preserve slides, layouts, images, and formatting.',

    url: PAGE_URL,

    siteName: 'FreePDFConvert',

    type: 'website',

    locale: 'en_US',

    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'PPTX to PDF Converter',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',

    title: 'PPTX to PDF Converter — Convert PowerPoint to PDF Online',

    description:
      'Convert PPTX and PPT PowerPoint presentations to PDF online for free while preserving slides and formatting.',

    images: [`${SITE_URL}/og-image.png`],
  },
};

/* =========================================================
   PAGE CONFIG
========================================================= */

const THEME = {
  primary: '#D24726',
  light: '#FDF0EC',
};

const FORMATS = ['PPTX', 'PPT'];

const HOW_TO = [
  'Upload your PPTX or PPT PowerPoint presentation',
  'Convert your PowerPoint slides to PDF',
  'Download your PDF presentation',
];

const FEATURES = [
  'Preserves Slide Layouts',
  'Supports PPT and PPTX',
  'Keeps Images and Graphics',
  'Converts Complete Presentations',
  'Works Online Without PowerPoint',
  'Fast PDF Conversion',
];

/* =========================================================
   FAQ DATA
========================================================= */



/* =========================================================
   JSON-LD / STRUCTURED DATA
========================================================= */

function StructuredData() {
  const webApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',

    '@id': `${PAGE_URL}#webapplication`,

    name: 'PPTX to PDF Converter',

    alternateName: [
      'PowerPoint to PDF Converter',
      'PPT to PDF Converter',
      'PPTX to PDF',
    ],

    url: PAGE_URL,

    description:
      'Free online PPTX to PDF converter for converting PPTX and PPT PowerPoint presentations into PDF documents.',

    applicationCategory: 'BusinessApplication',

    applicationSubCategory: 'Document Converter',

    operatingSystem: 'Windows, macOS, Linux, Android, iOS',

    browserRequirements:
      'Requires JavaScript and a modern web browser.',

    softwareVersion: '1.0',

    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: PAGE_URL,
    },

    featureList: [
      'PPTX to PDF conversion',
      'PPT to PDF conversion',
      'PowerPoint to PDF conversion',
      'Online document conversion',
      'Browser-based conversion',
      'PPT and PPTX support',
    ],

    isAccessibleForFree: true,

    inLanguage: 'en',

    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}#organization`,
      name: 'FreePDFConvert',
      url: SITE_URL,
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
        name: 'PowerPoint to PDF',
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

  const webpageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',

    '@id': `${PAGE_URL}#webpage`,

    url: PAGE_URL,

    name: 'PPTX to PDF Converter — Convert PowerPoint to PDF Online',

    description:
      'Convert PPTX and PPT PowerPoint presentations to PDF online for free.',

    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      name: 'FreePDFConvert',
      url: SITE_URL,
    },

    about: {
      '@type': 'Thing',
      name: 'PPTX to PDF conversion',
    },

    mainEntity: {
      '@id': `${PAGE_URL}#webapplication`,
    },

    breadcrumb: {
      '@id': `${PAGE_URL}#breadcrumb`,
    },

    inLanguage: 'en',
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
          __html: JSON.stringify(webpageSchema),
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
    const primaryColor = THEME?.primary || "#D24726";

  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      <main>
        {/* =====================================================
            STRUCTURED DATA
        ====================================================== */}

        <StructuredData />

        {/* =====================================================
            MAIN CONVERTER
        ====================================================== */}

        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pptx-to-pdf-heading"
        >
          <ToolConverter
            slug="powerpoint-to-pdf"
            headline="PPTX to PDF Converter"
            description="Convert PPTX and PPT PowerPoint presentations to PDF online while preserving your slides, layouts, images, and formatting."
            icon="Presentation"
            accept=".ppt,.pptx"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>




    

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
                            <PageThemeSync theme={THEME} />
        
           <ToolsGrid
          heading="Related PowerPoint & PDF Tools"
          currentSlug="powerpoint-to-pdf"
                      theme={THEME}

        />

        {/* =====================================================
            FEATURES
        ====================================================== */}

        <Features
          features={FEATURES}
          theme={THEME}
        />

<InternalResourceLinks
  currentSlug="powerpoint-to-pdf"
theme={THEME}
/>
        {/* =====================================================
            FAQ
        ====================================================== */}

        <FAQ_ppt_to_pdf
          faqs={FAQS}
          theme={THEME}
        />

        {/* =====================================================
            RELATED TOOLS
        ====================================================== */}

     
  <section className="mx-auto max-w-[960px] px-5 py-14">
          <div className="prose prose-gray max-w-none">

            <h2 className="text-2xl font-bold tracking-tight " style={{color:primaryColor}}>
              Convert PPTX to PDF Online
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Convert PPTX and PPT PowerPoint presentations into PDF
              documents directly in your browser. This PPTX to PDF converter
              is designed to turn presentation slides into a shareable,
              fixed-layout PDF while preserving the structure and appearance
              of your slides.
            </p>

            <p className="mt-4 leading-7 text-gray-600">
              Upload your PowerPoint presentation, start the conversion, and
              download the resulting PDF. You do not need to install desktop
              conversion software just to create a PDF from your presentation.
            </p>

            {/* =================================================
                PPTX TO PDF
            ================================================== */}

            <h2 className="mt-12 text-2xl font-bold tracking-tight" style={{color:primaryColor}}>
              PPTX to PDF Converter
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              PPTX is the modern PowerPoint presentation format used for
              creating business presentations, school projects, reports,
              lectures, proposals, and slide decks. Converting PPTX to PDF
              makes a presentation easier to share, print, and view across
              different devices.
            </p>

            <p className="mt-4 leading-7 text-gray-600">
              A PDF also provides a fixed document format, which can be useful
              when you want recipients to view your presentation without
              editing the original PowerPoint file.
            </p>

            {/* =================================================
                HOW TO CONVERT POWERPOINT TO PDF
            ================================================== */}

            <h2 className="mt-12 text-2xl font-bold tracking-tight" style={{color:primaryColor}}>
              How to Convert PowerPoint to PDF
            </h2>

            <ol className="mt-5 space-y-4 text-gray-600">
              <li>
                <strong>1. Upload your presentation.</strong>{' '}
                Select a PPT or PPTX PowerPoint file from your device.
              </li>

              <li>
                <strong>2. Start the conversion.</strong>{' '}
                Choose the available PDF settings and start converting your
                presentation.
              </li>

              <li>
                <strong>3. Convert your slides.</strong>{' '}
                Your PowerPoint presentation is processed and converted into
                a PDF document.
              </li>

              <li>
                <strong>4. Download the PDF.</strong>{' '}
                Download the finished PDF presentation to your device.
              </li>
            </ol>

            {/* =================================================
                POWERPOINT TO PDF
            ================================================== */}

            <h2 className="mt-12 text-2xl font-bold tracking-tight" style={{color:primaryColor}}>
              PowerPoint to PDF Conversion
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              PowerPoint to PDF conversion is useful when you need to share a
              presentation with people who may not have Microsoft PowerPoint
              installed. PDF files can be opened on computers, tablets, and
              smartphones using widely available PDF viewers.
            </p>

            <p className="mt-4 leading-7 text-gray-600">
              Converting a presentation to PDF can also make it easier to
              print slides, distribute reports, submit assignments, or archive
              completed presentations.
            </p>

            {/* =================================================
                PPT TO PDF
            ================================================== */}

            <h2 className="mt-12 text-2xl font-bold tracking-tight" style={{color:primaryColor}}>
              Convert PPT to PDF
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Older PowerPoint presentations may use the PPT file format.
              You can convert PPT files to PDF using the same online workflow.
              Upload your PPT presentation and create a PDF version that is
              easier to share and view.
            </p>

            {/* =================================================
                WHY CONVERT
            ================================================== */}

            <h2 className="mt-12 text-2xl font-bold tracking-tight" style={{color:primaryColor}}>
              Why Convert PowerPoint to PDF?
            </h2>

            <ul className="mt-5 space-y-3 text-gray-600">
              <li>
                • Share presentations without requiring PowerPoint.
              </li>

              <li>
                • Create a fixed-format version of your slide deck.
              </li>

              <li>
                • Make presentations easier to print.
              </li>

              <li>
                • Share slides across different operating systems and devices.
              </li>

              <li>
                • Keep a PDF copy of completed presentations for archiving.
              </li>

              <li>
                • Send presentation documents as email attachments more easily.
              </li>
            </ul>

            {/* =================================================
                PPT VS PPTX
            ================================================== */}

            <h2 className="mt-12 text-2xl font-bold tracking-tight" style={{color:primaryColor}}>
              PPT vs PPTX: What Is the Difference?
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              PPT is the older Microsoft PowerPoint presentation format,
              while PPTX is the newer format based on Office Open XML.
              Modern PowerPoint versions generally use PPTX for new
              presentations.
            </p>

            <p className="mt-4 leading-7 text-gray-600">
              Both PPT and PPTX presentations can be converted to PDF when
              you need a fixed-format version of your slides.
            </p>

            {/* =================================================
                MOBILE
            ================================================== */}

            <h2 className="mt-12 text-2xl font-bold tracking-tight" style={{color:primaryColor}}>
              Convert PPTX to PDF on Your Phone
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              You can convert a supported PowerPoint presentation from a
              modern mobile browser without installing a desktop PDF
              converter. Upload your PPTX or PPT file, start the conversion,
              and download the resulting PDF when processing is complete.
            </p>

            {/* =================================================
                FINAL CTA
            ================================================== */}

            <div
              className="mt-12 rounded-2xl p-6"
              style={{ backgroundColor: THEME.light }}
            >
              <h2 className="text-2xl font-bold tracking-tight" style={{color:primaryColor}}>
                Convert Your PowerPoint to PDF
              </h2>

              <p className="mt-3 leading-7 text-gray-600">
                Ready to create a PDF from your presentation? Upload your PPT
                or PPTX file above and convert your PowerPoint slides online.
              </p>
            </div>

          </div>
        </section>

      </main>

      <SiteFooter />
    </div>
  );
}