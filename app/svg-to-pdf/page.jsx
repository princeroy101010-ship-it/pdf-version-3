import Link from 'next/link';

import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS } from '@/components/faq/Faqsvg-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_svg_to_pdf } from '@/components/faq/Faqsvg-to-pdf';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const BASE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${BASE_URL}/svg-to-pdf`;
const OG_IMAGE = `${BASE_URL}/og-image.png`;

const PAGE_TITLE = 'SVG to PDF Converter – Convert SVG to PDF Online Free';

const PAGE_DESCRIPTION =
  'Convert SVG to PDF online for free. Turn SVG vector files, graphics, icons, and logos into high-quality PDF documents with our fast SVG to PDF converter.';

export const metadata = {
  metadataBase: new URL(BASE_URL),

  title: PAGE_TITLE,

  description: PAGE_DESCRIPTION,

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
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    siteName: 'FreePDFConvert',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'SVG to PDF Converter - FreePDFConvert',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['SVG'];

const HOW_TO = [
  'Select and upload your SVG file.',
  'Choose your SVG to PDF conversion options if available.',
  'Start the conversion and let the converter process your SVG.',
  'Download your converted PDF file.',
];

const FEATURES = [
  'Free SVG to PDF conversion',
  'Convert SVG vector files to PDF',
  'Preserve vector-based graphics',
  'High-quality PDF output',
  'Fast online conversion',
  'No desktop software required',
];


const STRUCTURED_DATA = {
  '@context': 'https://schema.org',

  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: 'en-US',
      isAccessibleForFree: true,

      about: {
        '@type': 'Thing',
        name: 'SVG to PDF conversion',
      },

      keywords: [
        'svg to pdf',
        'convert svg to pdf',
        'svg to pdf converter',
        'svg to pdf online',
        'svg to pdf converter online',
        'online svg to pdf converter',
        'converting svg to pdf',
        'how to convert svg to pdf',
        'how to convert a svg to pdf',
        'can you convert svg to pdf',
        'how to change svg to pdf',
        'convert svg files to pdf',
        'svg file to pdf',
        'free svg to pdf converter',
        'svg to pdf converter online free',
      ],

      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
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
          name: 'SVG to PDF',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#how-to`,

      name: 'How to Convert SVG to PDF',

      description:
        'Learn how to convert an SVG vector file into a PDF document online.',

      totalTime: 'PT2M',

      tool: [
        {
          '@type': 'HowToTool',
          name: 'FreePDFConvert SVG to PDF Converter',
        },
      ],

      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload an SVG file',
          text: 'Select and upload the SVG vector file you want to convert to PDF.',
        },

        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Start SVG to PDF conversion',
          text: 'Start the conversion to convert the SVG vector graphic into a PDF document.',
        },

        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Process the SVG',
          text: 'The converter processes the uploaded SVG and creates the PDF output.',
        },

        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Download the PDF',
          text: 'Download the converted PDF file when processing is complete.',
        },
      ],
    },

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
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />
                    <PageThemeSync theme={THEME} />

      <main>
        {/* =========================================================
            HERO / PRIMARY TOOL
        ========================================================== */}

        <section
          aria-labelledby="svg-to-pdf-title"
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
        >
          <ToolConverter
            slug="svg-to-pdf"
            headline="SVG to PDF Converter"
            description="Convert SVG files to PDF online for free. Preserve your vector graphics in a high-quality PDF."
            icon="Image"
            accept=".svg"
            multiple={true}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

        {/* =========================================================
            SUPPORTED FORMATS
        ========================================================== */}

        {/* =========================================================
            HOW TO
        ========================================================== */}

        <HowTo
          steps={HOW_TO}
          theme={THEME}
          headline="How to Convert SVG to PDF"
        />

 <ToolsGrid
          heading="Related PDF & Image Tools"
          currentSlug="svg-to-pdf"
          theme={THEME}
        />
        {/* =========================================================
            FEATURES
        ========================================================== */}

        <Features
          features={FEATURES}
          theme={THEME}
        />
  <InternalResourceLinks
  currentSlug="svg-to-pdf"
theme={THEME}
/>
        {/* =========================================================
            SEO CONTENT
        ========================================================== */}

       <section className="mx-auto max-w-[960px] px-5 py-12">
  <article className="max-w-none">
    {/* -----------------------------------------------------
        INTRO
    ------------------------------------------------------ */}

    <header>
      <h2
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        Convert SVG to PDF Online
      </h2>

      <p className="mb-6 leading-7">
        Need to turn an SVG file into a PDF? Our{' '}
        <strong>SVG to PDF converter</strong> lets you convert
        SVG vector graphics into PDF documents online without
        installing desktop software.
      </p>

      <p className="mb-6 leading-7">
        Upload your SVG file, start the conversion, and download
        your PDF. The converter is designed for common SVG
        graphics such as logos, icons, illustrations, diagrams,
        and other vector artwork.
      </p>
    </header>

    {/* -----------------------------------------------------
        HOW TO CONVERT
    ------------------------------------------------------ */}

    <section aria-labelledby="how-to-convert-svg-to-pdf">
      <h2
        id="how-to-convert-svg-to-pdf"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        How to Convert SVG to PDF
      </h2>

      <p className="mb-4 leading-7">
        If you are searching for{' '}
        <strong>how to convert SVG to PDF</strong>, the process
        is simple:
      </p>

      <ol className="mb-6 list-decimal space-y-3 pl-6">
        <li>
          <strong>Upload your SVG:</strong> Select the SVG
          vector file you want to convert.
        </li>

        <li>
          <strong>Start the conversion:</strong> Click the
          conversion button to begin converting SVG to PDF.
        </li>

        <li>
          <strong>Process the file:</strong> The converter
          processes the SVG and creates the PDF document.
        </li>

        <li>
          <strong>Download your PDF:</strong> Save the
          converted PDF to your device.
        </li>
      </ol>

      <p className="mb-6 leading-7">
        This online workflow is useful when you need a PDF
        version of an SVG without installing additional
        conversion software.
      </p>
    </section>

    {/* -----------------------------------------------------
        SVG TO PDF ONLINE
    ------------------------------------------------------ */}

    <section aria-labelledby="svg-to-pdf-online">
      <h2
        id="svg-to-pdf-online"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        SVG to PDF Online
      </h2>

      <p className="mb-6 leading-7">
        An online <strong>SVG to PDF converter</strong> can be
        useful when you need to quickly turn a vector graphic
        into a document format that is easier to share, print,
        archive, or submit.
      </p>

      <p className="mb-6 leading-7">
        Instead of opening a graphics editor and manually
        exporting the file, you can upload your SVG and convert
        it directly through the online converter.
      </p>
    </section>

    {/* -----------------------------------------------------
        WHAT IS SVG
    ------------------------------------------------------ */}

    <section aria-labelledby="what-is-svg">
      <h2
        id="what-is-svg"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        What Is an SVG File?
      </h2>

      <p className="mb-6 leading-7">
        SVG stands for{' '}
        <strong>Scalable Vector Graphics</strong>. Unlike
        raster image formats that represent graphics as pixels,
        SVG describes graphics using vector shapes, paths,
        lines, text, and other elements.
      </p>

      <p className="mb-6 leading-7">
        Because SVG graphics are vector-based, they can be
        scaled to different sizes without the same type of
        pixelation associated with raster images.
      </p>

      <p className="mb-6 leading-7">
        SVG files are commonly used for logos, icons,
        illustrations, charts, diagrams, and web graphics.
      </p>
    </section>

    {/* -----------------------------------------------------
        WHY CONVERT
    ------------------------------------------------------ */}

    <section aria-labelledby="why-convert-svg-to-pdf">
      <h2
        id="why-convert-svg-to-pdf"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        Why Convert SVG to PDF?
      </h2>

      <p className="mb-4 leading-7">
        There are several reasons to convert an SVG file to a
        PDF document:
      </p>

      <ul className="mb-6 list-disc space-y-2 pl-6">
        <li>
          Share vector graphics in a widely supported document
          format.
        </li>

        <li>
          Prepare graphics for printing or document workflows.
        </li>

        <li>
          Create a PDF version of logos, illustrations, and
          diagrams.
        </li>

        <li>
          Keep vector artwork in a document-oriented format.
        </li>

        <li>
          Make SVG artwork easier to submit or archive when a
          PDF is required.
        </li>
      </ul>
    </section>

    {/* -----------------------------------------------------
        VECTOR QUALITY
    ------------------------------------------------------ */}

    <section aria-labelledby="svg-vector-quality">
      <h2
        id="svg-vector-quality"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        Does SVG to PDF Preserve Vector Quality?
      </h2>

      <p className="mb-6 leading-7">
        SVG and PDF can both represent vector graphics. When
        the conversion preserves the SVG's vector elements,
        paths and shapes can remain scalable in the resulting
        PDF rather than being converted into a low-resolution
        bitmap.
      </p>

      <p className="mb-6 leading-7">
        The final appearance can also depend on the original
        SVG, including its fonts, embedded resources, filters,
        dimensions, and other SVG features.
      </p>
    </section>

    {/* -----------------------------------------------------
        BATCH
    ------------------------------------------------------ */}

    <section aria-labelledby="batch-svg-to-pdf">
      <h2
        id="batch-svg-to-pdf"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        Batch Convert SVG to PDF
      </h2>

      <p className="mb-6 leading-7">
        If you have multiple SVG graphics, batch conversion can
        save time compared with processing each file manually.
        When multiple-file upload is available, select your SVG
        files and process them together.
      </p>

      <p className="mb-6 leading-7">
        Batch conversion is particularly useful for collections
        of icons, logos, illustrations, diagrams, or other SVG
        assets that need PDF versions.
      </p>
    </section>

    {/* -----------------------------------------------------
        USE CASES
    ------------------------------------------------------ */}

    <section aria-labelledby="svg-to-pdf-use-cases">
      <h2
        id="svg-to-pdf-use-cases"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        Common SVG to PDF Use Cases
      </h2>

      <p className="mb-4 leading-7">
        Converting SVG to PDF can be useful for many types of
        vector artwork and document workflows.
      </p>

      <ul className="mb-6 list-disc space-y-2 pl-6">
        <li>Logos and brand graphics</li>
        <li>Vector illustrations</li>
        <li>Icons and symbols</li>
        <li>Charts and diagrams</li>
        <li>Print-ready artwork</li>
        <li>Document submissions</li>
        <li>Digital archiving</li>
      </ul>
    </section>

    {/* -----------------------------------------------------
        SVG VS PDF
    ------------------------------------------------------ */}

    <section aria-labelledby="svg-vs-pdf">
      <h2
        id="svg-vs-pdf"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        SVG vs PDF: What Is the Difference?
      </h2>

      <p className="mb-6 leading-7">
        SVG is primarily a scalable vector graphics format,
        while PDF is a document format designed for consistent
        presentation, sharing, printing, and archiving.
      </p>

      <p className="mb-6 leading-7">
        SVG is commonly used for web graphics and editable
        vector artwork. PDF is commonly used when the finished
        document needs to be shared or printed while retaining
        its page-oriented structure.
      </p>

      <p className="mb-6 leading-7">
        If you need to turn a web or design-oriented SVG into a
        document format, converting{' '}
        <strong>SVG to PDF</strong> can be a practical choice.
      </p>
    </section>

    {/* -----------------------------------------------------
        SVG TO PDF VS PDF TO SVG
    ------------------------------------------------------ */}

    <section aria-labelledby="svg-pdf-direction">
      <h2
        id="svg-pdf-direction"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        SVG to PDF vs PDF to SVG
      </h2>

      <p className="mb-4 leading-7">
        These are different conversion workflows:
      </p>

      <ul className="mb-6 list-disc space-y-2 pl-6">
        <li>
          <strong>SVG to PDF</strong> converts a vector SVG
          graphic into a PDF document.
        </li>

        <li>
          <Link href="/pdf-to-svg">
            PDF to SVG
          </Link>{' '}
          converts PDF content into SVG vector graphics.
        </li>
      </ul>

      <p className="mb-6 leading-7">
        Choose the conversion direction based on the file you
        currently have and the format you need as the output.
      </p>
    </section>

    {/* -----------------------------------------------------
        FREE
    ------------------------------------------------------ */}

    <section aria-labelledby="free-svg-to-pdf">
      <h2
        id="free-svg-to-pdf"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        Free SVG to PDF Converter
      </h2>

      <p className="mb-6 leading-7">
        This{' '}
        <strong>free SVG to PDF converter</strong> is designed
        for quick online conversion of SVG vector files into
        PDF documents.
      </p>

      <p className="mb-6 leading-7">
        You can also explore other image and document conversion
        tools if you need a different output format.
      </p>
    </section>

    {/* -----------------------------------------------------
        RELATED TOOLS
    ------------------------------------------------------ */}

    <section aria-labelledby="related-tools">
      <h2
        id="related-tools"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        Related Image and PDF Tools
      </h2>

      <p className="mb-4 leading-7">
        Looking for another conversion format? Try one of these
        related tools:
      </p>

      <ul className="mb-6 list-disc space-y-2 pl-6">
        <li>
          <Link href="/pdf-to-svg">
            PDF to SVG Converter
          </Link>
        </li>

        <li>
          <Link href="/png-to-pdf">
            PNG to PDF Converter
          </Link>
        </li>

        <li>
          <Link href="/jpg-to-pdf">
            JPG to PDF Converter
          </Link>
        </li>

        <li>
          <Link href="/convert-images">
            Image Converter
          </Link>
        </li>
      </ul>
    </section>
  </article>
</section>

        {/* =========================================================
            FAQ
        ========================================================== */}

        <FAQ_svg_to_pdf
          faqs={FAQS}
          theme={THEME}
        />

        {/* =========================================================
            RELATED TOOLS
        ========================================================== */}

       

      </main>

      {/* =========================================================
          STRUCTURED DATA
      ========================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />

      <SiteFooter theme={THEME}/>
    </div>
  );
}