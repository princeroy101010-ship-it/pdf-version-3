import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_pdf_to_svg, FAQS } from '@/components/faq/Faqpdf-to-svg';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const BASE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${BASE_URL}/pdf-to-svg`;

const TITLE = 'PDF to SVG Converter – Convert PDF to SVG Free Online';
const DESCRIPTION =
  'Convert PDF to SVG online for free. Turn PDF pages into scalable SVG vector graphics with sharp quality. No installation required.';

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['PDF', 'SVG'];

const HOW_TO = [
  'Upload your PDF file to the PDF to SVG converter.',
  'Click the Convert to SVG button to process your PDF.',
  'Download the converted SVG file when processing is complete.',
];

const FEATURES = [
  'Free PDF to SVG conversion',
  'Scalable vector SVG output',
  'Sharp graphics at any resolution',
  'Works directly in your browser',
  'No software installation required',
  'Useful for design, editing, web graphics and printing',
];



const RELATED = [
  'svg-to-pdf',
  'pdf-to-png',
  'pdf-to-jpg',
  'png-to-pdf',
  'jpg-to-pdf',
];

const KEYWORDS = [
  'pdf to svg',
  'convert pdf to svg',
  'pdf to svg converter',
  'converting pdf to svg',
  'convert pdf to svg free',
  'pdf to svg free',
  'online pdf to svg converter',
  'how to convert pdf to svg',
  'how to convert a pdf to svg',
  'can i convert a pdf to svg',
  'pdf to vector',
  'convert pdf to vector',
  'pdf vector converter',
  'pdf to svg for Cricut',
];

const FAQ_SCHEMA = FAQS.map((item) => ({
  '@type': 'Question',
  name: item.q,
  acceptedAnswer: {
    '@type': 'Answer',
    text: item.a,
  },
}));

const HOW_TO_SCHEMA = HOW_TO.map((step, index) => ({
  '@type': 'HowToStep',
  position: index + 1,
  name:
    index === 0
      ? 'Upload your PDF'
      : index === 1
        ? 'Convert PDF to SVG'
        : 'Download the SVG file',
  text: step,
}));

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: {
        '@id': `${BASE_URL}#website`,
      },
      about: {
        '@type': 'Thing',
        name: 'PDF to SVG conversion',
      },
      mainEntity: {
        '@id': `${PAGE_URL}#tool`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
      inLanguage: 'en-US',
    },

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#tool`,
      name: 'PDF to SVG Converter',
      url: PAGE_URL,
      description: DESCRIPTION,
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'PDF Converter',
      operatingSystem: 'Any',
      browserRequirements: 'Requires a modern web browser with JavaScript enabled',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: FEATURES,
    },

    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: BASE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PDF Tools',
          item: `${BASE_URL}/pdf-tools`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'PDF to SVG',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQ_SCHEMA,
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to convert PDF to SVG',
      description:
        'Learn how to convert a PDF file to an SVG vector graphic online.',
      totalTime: 'PT1M',
      step: HOW_TO_SCHEMA,
    },
  ],
};

export const metadata = {
  metadataBase: new URL(BASE_URL),

  title: TITLE,

  description: DESCRIPTION,

  alternates: {
    canonical: PAGE_URL,
  },

  keywords: KEYWORDS,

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
    title: TITLE,
    description: DESCRIPTION,
    siteName: 'FreePDFConvert',
    locale: 'en_US',
  },

  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      {/* Primary conversion tool */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-to-svg-heading"
        >
          <div className="mb-7 text-center">
            <h1
              id="pdf-to-svg-heading"
              className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: THEME.primary }}
            >
              PDF to SVG Converter
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-gray-600">
              Convert PDF to SVG online for free. Turn PDF pages and vector
              artwork into scalable SVG graphics without installing software.
            </p>
          </div>

          <ToolConverter
            slug="pdf-to-svg"
            headline="PDF to SVG Converter"
            description="Convert PDF files to scalable SVG vector graphics online."
            icon="Image"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

    

        <HowTo
          steps={HOW_TO}
          theme={THEME}
          headline="How to Convert PDF to SVG"
        />
                            <PageThemeSync theme={THEME} />
        
           <ToolsGrid
          heading="Related PDF & Image Tools"
          currentSlug="pdf-to-svg"
          theme={THEME}
        />

        <Features
          features={FEATURES}
          theme={THEME}
          headline="PDF to SVG Converter Features"
        />
        {/* Search-intent content */}
<section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">

    {/* Intro */}
    <div className="space-y-5">
      <h2 className="text-xl font-bold tracking-tight text-gray-900 sm:text-3xl" style={{ color: THEME.primary }}>
        Convert PDF to SVG Online
      </h2>

      <p className="text-base leading-7 text-gray-600 sm:text-lg">
        A PDF to SVG converter lets you turn PDF pages into{" "}
        <strong className="font-semibold text-gray-900">
          Scalable Vector Graphics (SVG)
        </strong>{" "}
        that can be resized without the same resolution limitations
        associated with raster images. This can be useful when working with
        logos, illustrations, diagrams, icons and other vector artwork.
      </p>

      <p className="text-base leading-7 text-gray-600 sm:text-lg">
        With this free{" "}
        <strong className="font-semibold text-gray-900">
          PDF to SVG converter
        </strong>
        , you can upload a PDF, convert it online, and download the resulting
        SVG file. The conversion happens through your browser-based workflow,
        so you do not need to install a dedicated PDF conversion application.
      </p>
    </div>

    {/* How to Convert */}
    <div className="mt-12">
      <h2 className="mb-5 text-xl font-bold tracking-tight text-gray-900 sm:text-3xl" style={{ color: THEME.primary }}>
        How to Convert PDF to SVG
      </h2>

      <p className="mb-6 text-base leading-7 text-gray-600 sm:text-lg">
        If you are searching for{" "}
        <strong className="font-semibold text-gray-900">
          how to convert PDF to SVG
        </strong>{" "}
        or{" "}
        <strong className="font-semibold text-gray-900">
          how to convert a PDF to SVG
        </strong>
        , the process is straightforward:
      </p>

      <ol className="space-y-4">
        <li className="flex gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-700">
            1
          </span>

          <div>
            <h3 className="font-semibold text-gray-900">
              Upload your PDF
            </h3>
            <p className="mt-1 text-sm leading-6 text-gray-600 sm:text-base">
              Select the PDF document you want to convert.
            </p>
          </div>
        </li>

        <li className="flex gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-700">
            2
          </span>

          <div>
            <h3 className="font-semibold text-gray-900" style={{ color: THEME.primary }}>
              Start the conversion
            </h3>
            <p className="mt-1 text-sm leading-6 text-gray-600 sm:text-base">
              Click the conversion button and allow the tool to process your
              document.
            </p>
          </div>
        </li>

        <li className="flex gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-700">
            3
          </span>

          <div>
            <h3 className="font-semibold text-gray-900" style={{ color: THEME.primary }}>
              Download SVG
            </h3>
            <p className="mt-1 text-sm leading-6 text-gray-600 sm:text-base">
              Download the converted SVG file and open it in software that
              supports SVG graphics.
            </p>
          </div>
        </li>
      </ol>
    </div>

    {/* Why Convert */}
    <div className="mt-12">
      <h2 className="mb-5 text-xl font-bold tracking-tight text-gray-900 sm:text-3xl" style={{ color: THEME.primary }}>
        Why Convert PDF to SVG?
      </h2>

      <p className="text-base leading-7 text-gray-600 sm:text-lg">
        SVG is designed for scalable vector graphics. Converting a PDF to SVG
        can therefore be useful when you need artwork in a format that works
        well with vector editing, web graphics and other SVG-compatible
        workflows.
      </p>

      {/* Feature cards */}
      <div className="mt-7 grid gap-5 md:grid-cols-3">

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
          <h3 className="text-lg font-semibold text-gray-900" style={{ color: THEME.primary }}>
            Scalable vector graphics
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            SVG graphics can be resized while retaining vector scalability.
            This makes the format useful for logos, diagrams, icons and
            illustrations that need to appear at different sizes.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
          <h3 className="text-lg font-semibold text-gray-900" style={{ color: THEME.primary }}>
            Useful for design workflows
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            SVG is supported by many graphics and design applications.
            Depending on the contents of the source PDF, the resulting SVG
            can be opened or further edited in compatible vector software.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
          <h3 className="text-lg font-semibold text-gray-900" style={{ color: THEME.primary }}>
            Useful for web graphics
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            SVG is widely used for web graphics because vector artwork can
            scale across different display sizes. Converting suitable PDF
            artwork to SVG can make it easier to reuse graphics in
            SVG-compatible workflows.
          </p>
        </div>

      </div>
    </div>

    {/* Cricut */}
    <div className="mt-12">
      <h2 className="mb-4 text-xl font-bold tracking-tight text-gray-900 sm:text-3xl" style={{ color: THEME.primary }}>
        PDF to SVG for Cricut
      </h2>

      <p className="text-base leading-7 text-gray-600 sm:text-lg">
        If you need to{" "}
        <strong className="font-semibold text-gray-900">
          convert PDF to SVG for Cricut
        </strong>
        , converting the artwork to SVG can make it compatible with workflows
        that accept SVG files. Always inspect the resulting SVG in your design
        software before cutting, especially when the PDF contains text,
        transparency, embedded images or complex paths.
      </p>
    </div>

    {/* PDF vs SVG */}
    <div className="mt-12">
      <h2 className="mb-5 text-xl font-bold tracking-tight text-gray-900 sm:text-3xl" style={{ color: THEME.primary }}>
        PDF vs SVG: What's the Difference?
      </h2>

      <p className="text-base leading-7 text-gray-600 sm:text-lg">
        PDF is a document format designed to preserve page layout, typography
        and graphics across devices. SVG is a vector graphics format designed
        specifically for scalable artwork. A PDF may contain vector graphics,
        text and raster images, while an SVG represents graphics using
        XML-based vector elements and can include other supported content.
      </p>
    </div>

    {/* Quality */}
    <div className="mt-12">
      <h2 className="mb-5 text-xl font-bold tracking-tight text-gray-900 sm:text-3xl" style={{ color: THEME.primary }}>
        Does PDF to SVG Preserve Quality?
      </h2>

      <p className="text-base leading-7 text-gray-600 sm:text-lg">
        When the source PDF contains vector artwork, converting it to SVG can
        preserve scalable vector information. However, not every PDF contains
        only vector content. Raster images embedded in a PDF remain subject
        to their original resolution, and complex PDF features may be
        represented differently in SVG.
      </p>
    </div>

    {/* Free */}
    <div className="mt-12">
      <h2 className="mb-5 text-xl font-bold tracking-tight text-gray-900 sm:text-3xl" style={{ color: THEME.primary }}>
        Is PDF to SVG Free?
      </h2>

      <p className="text-base leading-7 text-gray-600 sm:text-lg">
        Yes. You can use this{" "}
        <strong className="font-semibold text-gray-900">
          free PDF to SVG converter
        </strong>{" "}
        online to convert your PDF files to SVG without purchasing desktop
        conversion software.
      </p>
    </div>

    {/* FAQ */}
    <div className="mt-12">
 

      <div className="w-full">
        <FAQ_pdf_to_svg faqs={FAQS} theme={THEME} />
      </div>
    </div>

  </div>
</section>


     

      </main>

      <SiteFooter theme={THEME}/>

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />
    </div>
  );
}