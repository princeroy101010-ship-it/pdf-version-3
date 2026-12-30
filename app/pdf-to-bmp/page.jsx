import Link from 'next/link';

import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_pdf_to_bmp } from '@/components/faq/Faqpdf-to-bmp';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const BASE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${BASE_URL}/pdf-to-bmp`;
const OG_IMAGE = `${BASE_URL}/og-image.png`;

const PAGE_TITLE = 'PDF to BMP Converter – Convert PDF to BMP Online Free';

const PAGE_DESCRIPTION =
  'Convert PDF to BMP online for free. Turn PDF pages into BMP bitmap images with our fast PDF to BMP converter. No installation required.';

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
        alt: 'PDF to BMP Converter - FreePDFConvert',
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

const FORMATS = ['PDF', 'BMP'];

const HOW_TO = [
  'Select and upload your PDF file.',
  'Click the Convert to BMP button to start the conversion.',
  'Wait while each PDF page is converted into a BMP bitmap image.',
  'Download your BMP image files when the conversion is complete.',
];

const FEATURES = [
  'Free PDF to BMP conversion',
  'Convert PDF pages into BMP bitmap images',
  'Preserve page colors and visual content',
  'No software installation required',
  'Fast online processing',
  'Download converted BMP files',
];



const RELATED = [
  {
    href: '/pdf-to-jpg',
    label: 'PDF to JPG',
  },
  {
    href: '/pdf-to-png',
    label: 'PDF to PNG',
  },
  {
    href: '/jpg-to-pdf',
    label: 'JPG to PDF',
  },
  {
    href: '/convert-images',
    label: 'Convert Images',
  },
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
        name: 'PDF to BMP conversion',
      },
      keywords: [
        'pdf to bmp',
        'convert pdf to bmp',
        'pdf to bmp file',
        'convert pdf to bmp online',
        'converting pdf to bmp',
        'how to change pdf to bmp',
        'how to convert pdf to bmp',
        'how to convert pdf to bmp format',
        'pdf to bmp converter online free',
        'pdf to bmp file converter',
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
          name: 'PDF to BMP',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#how-to`,
      name: 'How to convert PDF to BMP',
      description:
        'Follow these steps to convert a PDF document into BMP bitmap images online.',
      totalTime: 'PT2M',
      tool: [
        {
          '@type': 'HowToTool',
          name: 'FreePDFConvert PDF to BMP Converter',
        },
      ],
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload your PDF',
          text: 'Select and upload the PDF document you want to convert to BMP.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Start the conversion',
          text: 'Click the Convert to BMP button to begin converting the PDF.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Convert the PDF pages',
          text: 'The converter processes the PDF pages and renders them as BMP bitmap images.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Download BMP files',
          text: 'Download the generated BMP image files after the conversion finishes.',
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

      <main>
        {/* Primary conversion tool / H1 */}
        <section
          aria-labelledby="pdf-to-bmp-tool"
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
        >
          <ToolConverter
            slug="pdf-to-bmp"
            headline="PDF to BMP Converter"
            description="Convert PDF pages to BMP bitmap images online for free."
            icon="Image"
            accept=".pdf"
            multiple={false}
            format={FORMATS}
            theme={THEME}
          />
        </section>

      

        <HowTo
          steps={HOW_TO}
          theme={THEME}
          headline="How to Convert PDF to BMP"
        />


        <ToolsGrid
          heading="Related PDF & Image Tools"
          currentSlug="pdf-to-bmp"
          theme={THEME}
        />
        <Features
          features={FEATURES}
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
<InternalResourceLinks
  currentSlug="pdf-to-bmp"
theme={THEME}
/>
     {/* Main topical content */}
<section className="mx-auto max-w-[960px] px-5 py-12">
  <article className="max-w-none">
    <header>
      <h2
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        Convert PDF to BMP Online
      </h2>

      <p className="mb-6 leading-7">
        Need to turn a PDF document into bitmap images? Our{' '}
        <strong>PDF to BMP converter</strong> lets you convert PDF
        pages into BMP files online without installing desktop
        software. Upload your PDF, start the conversion, and download
        the resulting bitmap images.
      </p>

      <p className="mb-6 leading-7">
        You can use this{' '}
        <strong>PDF to BMP converter online</strong> when you need a
        raster image version of a document page for editing,
        archiving, graphics work, Windows applications, or other
        workflows that support the BMP image format.
      </p>
    </header>

    <section aria-labelledby="how-convert-pdf-bmp">
      <h2
        id="how-convert-pdf-bmp"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        How to Convert PDF to BMP
      </h2>

      <p className="mb-4 leading-7">
        If you are searching for <strong>how to convert PDF to BMP</strong>{' '}
        or <strong>how to change PDF to BMP</strong>, the process is
        straightforward:
      </p>

      <ol className="mb-6 list-decimal space-y-3 pl-6">
        <li>
          <strong>Upload your PDF:</strong> Select the PDF document
          you want to convert.
        </li>
        <li>
          <strong>Start PDF to BMP conversion:</strong> Click the
          conversion button to process the file.
        </li>
        <li>
          <strong>Convert PDF pages:</strong> Each PDF page is rendered
          as a BMP bitmap image.
        </li>
        <li>
          <strong>Download your BMP files:</strong> Save the converted
          bitmap images to your device.
        </li>
      </ol>

      <p className="mb-6 leading-7">
        The converter handles the conversion online, so you do not
        need to install a separate PDF-to-image application.
      </p>
    </section>

    <section aria-labelledby="what-is-pdf-to-bmp">
      <h2
        id="what-is-pdf-to-bmp"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        What Is PDF to BMP Conversion?
      </h2>

      <p className="mb-6 leading-7">
        <strong>PDF to BMP</strong> conversion changes the visual
        content of a PDF page into a BMP, or Bitmap, raster image.
        Instead of keeping the page inside a PDF document, the
        converted result represents the page as an image.
      </p>

      <p className="mb-6 leading-7">
        This can be useful when an application or workflow requires
        bitmap images rather than PDF documents. Converting PDF pages
        to BMP can also make individual pages easier to use in image
        editing and graphics workflows.
      </p>
    </section>

    <section aria-labelledby="why-convert-pdf-bmp">
      <h2
        id="why-convert-pdf-bmp"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        Why Convert PDF to BMP?
      </h2>

      <p className="mb-4 leading-7">
        There are several situations where converting a PDF into BMP
        images can be useful:
      </p>

      <ul className="mb-6 list-disc space-y-2 pl-6">
        <li>
          Use individual PDF pages as bitmap images.
        </li>
        <li>
          Import document pages into image-based software.
        </li>
        <li>
          Prepare raster images for graphics and design workflows.
        </li>
        <li>
          Create image versions of documents for applications that
          support BMP.
        </li>
        <li>
          Work with document pages as standard raster graphics.
        </li>
      </ul>
    </section>

    <section aria-labelledby="pdf-to-bmp-file">
      <h2
        id="pdf-to-bmp-file"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        Convert PDF Pages to BMP Files
      </h2>

      <p className="mb-6 leading-7">
        A PDF may contain one page or many pages. When you{' '}
        <strong>convert a PDF to BMP</strong>, the document pages can
        be rendered as separate BMP image files. This is useful when
        you need to work with individual pages instead of one
        multi-page PDF.
      </p>

      <p className="mb-6 leading-7">
        If your document contains several pages, the generated BMP
        files can be downloaded together for easier file management.
      </p>
    </section>

    <section aria-labelledby="bmp-format">
      <h2
        id="bmp-format"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        What Is a BMP Image?
      </h2>

      <p className="mb-6 leading-7">
        BMP stands for Bitmap. It is a raster image format traditionally
        associated with Microsoft Windows and graphics applications.
        BMP stores image information as pixels and can support
        different color depths.
      </p>

      <p className="mb-6 leading-7">
        BMP is different from compressed formats such as JPEG. Bitmap
        files can be considerably larger, which can make BMP useful
        when compatibility or straightforward pixel-based image data
        is more important than small file size.
      </p>
    </section>

    <section aria-labelledby="pdf-to-bmp-vs-other">
      <h2
        id="pdf-to-bmp-vs-other"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        PDF to BMP vs. Other Image Formats
      </h2>

      <p className="mb-4 leading-7">
        BMP is only one option for converting PDF pages into images.
        The best format depends on what you plan to do with the
        resulting files.
      </p>

      <ul className="mb-6 list-disc space-y-2 pl-6">
        <li>
          <Link href="/pdf-to-jpg">
            PDF to JPG
          </Link>{' '}
          is useful when smaller, compressed photographs or document
          images are preferred.
        </li>
        <li>
          <Link href="/pdf-to-png">
            PDF to PNG
          </Link>{' '}
          is useful when lossless image compression and transparency
          support are important.
        </li>
        <li>
          <strong>PDF to BMP</strong> is useful when a bitmap image
          format is specifically required.
        </li>
      </ul>
    </section>

    <section aria-labelledby="free-pdf-to-bmp">
      <h2
        id="free-pdf-to-bmp"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        Free PDF to BMP Converter
      </h2>

      <p className="mb-6 leading-7">
        This online PDF to BMP converter is designed for quick,
        straightforward document conversion. You can upload a PDF,
        convert its pages to BMP images, and download the output
        without installing dedicated PDF conversion software.
      </p>

      <p className="mb-6 leading-7">
        For another image conversion workflow, you can also use our{' '}
        <Link href="/pdf-to-jpg">
          PDF to JPG converter
        </Link>{' '}
        or{' '}
        <Link href="/pdf-to-png">
          PDF to PNG converter
        </Link>.
      </p>
    </section>

    <section aria-labelledby="related-converters">
      <h2
        id="related-converters"
        className="mb-4 text-2xl font-bold"
        style={{ color: THEME.primary }}
      >
        Related PDF Converters
      </h2>

      <p className="mb-4 leading-7">
        If BMP is not the format you need, explore these related
        conversion tools:
      </p>

      <ul className="mb-6 list-disc space-y-2 pl-6">
        {RELATED.map((tool) => (
          <li key={tool.href}>
            <Link href={tool.href}>
              {tool.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  </article>
</section>

        <FAQ_pdf_to_bmp
          faqs={FAQS}
          theme={THEME}
        />


      </main>

      {/* Google structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />

      <SiteFooter />
    </div>
  );
}