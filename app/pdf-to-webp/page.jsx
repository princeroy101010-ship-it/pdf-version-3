import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_pdf_to_webp, FAQS } from '@/components/faq/Faqpdf-to-webp';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://freepdfconvert.io';

const PAGE_URL = `${SITE_URL}/pdf-to-webp`;

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['PDF', 'WEBP'];

const HOW_TO = [
  'Upload your PDF document.',
  'Start the PDF to WEBP conversion.',
  'Download the converted WEBP images.',
];

const FEATURES = [
  'Convert PDF pages to WEBP online',
  'Free PDF to WEBP converter',
  'High-quality WEBP output',
  'Convert multi-page PDF documents',
  'Download converted WEBP images',
  'No desktop software required',
];



const RELATED = [
  'webp-to-pdf',
  'pdf-to-jpg',
  'pdf-to-png',
  'convert-images',
];

const PAGE_TITLE =
  'PDF to WEBP Converter – Convert PDF to WEBP Online Free';

const PAGE_DESCRIPTION =
  'Convert PDF to WEBP online with our free PDF to WEBP converter. Turn PDF pages into WEBP images quickly, including multi-page PDF documents.';

const KEYWORDS = [
  'pdf to webp',
  'convert pdf to webp',
  'pdf to webp converter',
  'pdf to webp converter free',
  'convert pdf pages to webp',
  'pdf pages to webp',
  'pdf to webp online',
  'free pdf to webp converter',
  'convert pdf into webp',
  'pdf webp converter',
];

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,

  keywords: KEYWORDS,

  alternates: {
    canonical: '/pdf-to-webp',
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
    siteName: 'PDF Tools',
  },

  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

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
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#application`,
      },
      inLanguage: 'en',
    },

    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#application`,
      name: 'PDF to WEBP Converter',
      description:
        'Online PDF to WEBP converter for converting PDF pages into WEBP images.',
      url: PAGE_URL,
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'PDF Converter',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript and a modern web browser.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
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
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PDF Tools',
          item: `${SITE_URL}/pdf-tools`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'PDF to WEBP Converter',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: a,
        },
      })),
    },
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary tool section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-to-webp-heading"
        >
          <div className="mb-7 text-center">
            <h1
              id="pdf-to-webp-heading"
              className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: THEME.primary }}
            >
              PDF to WEBP Converter
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-gray-600">
              Convert PDF to WEBP online with our free PDF to WEBP converter.
              Turn PDF pages into high-quality WEBP images directly in your
              browser.
            </p>
          </div>

          <ToolConverter
            slug="pdf-to-webp"
            headline="PDF to WEBP Converter"
            description="Convert PDF pages to WEBP images online."
            icon="Image"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />

          <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-6 text-gray-500">
            Convert PDF pages to WEBP without installing desktop conversion
            software.
          </p>
        </section>

      

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
                    <PageThemeSync theme={THEME} />

   <ToolsGrid
            heading="Related Tools"
            currentSlug="pdf-to-webp"
            theme={THEME}
          />
        <Features
          features={FEATURES}
          theme={THEME}
        />

    {/* SEO content */}
<section className="mx-auto max-w-[960px] px-5 py-12">
  <article className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert PDF to WEBP Online
    </h2>

    <p className="mb-6 leading-7">
      Our <strong>PDF to WEBP converter</strong> lets you convert PDF
      pages into WEBP images online. Instead of using a desktop
      application, you can upload a PDF document, convert its pages
      into WEBP format, and download the resulting images.
    </p>

    <p className="mb-6 leading-7">
      If you are looking for a <strong>free PDF to WEBP converter</strong>,
      this tool provides a simple way to convert PDF files into a
      modern image format for websites, digital content, previews and
      other online uses.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Why Convert PDF Pages to WEBP?
    </h2>

    <p className="mb-6 leading-7">
      PDF is primarily a document format, while WEBP is an image format
      commonly used for web content. Converting a PDF page to WEBP can
      be useful when you need an image version of a document page rather
      than the original PDF file.
    </p>

    <p className="mb-6 leading-7">
      WEBP is designed for efficient web image delivery and can provide
      a useful balance between image quality and file size. This makes
      WEBP convenient for website images, previews and digital
      interfaces.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Convert a PDF to WEBP
    </h2>

    <ol className="mb-6 list-decimal space-y-3 pl-6">
      <li>
        <strong>Upload your PDF</strong> using the converter above.
      </li>
      <li>
        <strong>Start the conversion</strong> from PDF to WEBP.
      </li>
      <li>
        <strong>Download your WEBP images</strong> after processing.
      </li>
    </ol>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      PDF to WEBP Converter Features
    </h2>

    <ul className="mb-6 list-disc space-y-2 pl-6">
      <li>Convert PDF pages to WEBP images.</li>
      <li>Use the converter online from a modern browser.</li>
      <li>Convert multi-page PDF documents.</li>
      <li>Get WEBP image output from PDF pages.</li>
      <li>No desktop PDF conversion application is required.</li>
      <li>Simple workflow for quick PDF-to-image conversion.</li>
    </ul>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      PDF to WEBP vs Other Image Formats
    </h2>

    <p className="mb-6 leading-7">
      WEBP is not the only format available for converting PDF pages
      into images. Depending on your project, you may also need JPG or
      PNG output.
    </p>

    <p className="mb-6 leading-7">
      For photographic or general-purpose images, JPG can be useful.
      PNG is often useful when lossless image quality or transparency
      is important. WEBP is a strong option when you need a modern
      image format for web content.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert PDF Pages Into WEBP Images
    </h2>

    <p className="mb-6 leading-7">
      A PDF can contain one page or many pages. Converting PDF pages
      into individual WEBP images can make those pages easier to use in
      website content, image previews, presentations and digital
      interfaces.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Free PDF to WEBP Converter Online
    </h2>

    <p className="mb-6 leading-7">
      If you need to <strong>convert PDF to WEBP free</strong>, you can
      use the converter above without needing a separate PDF-to-image
      application. The interface is designed around a simple upload,
      conversion and download workflow.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Frequently Asked Questions
    </h2>

    <div className="mt-8">
      <FAQ_pdf_to_webp
        faqs={FAQS}
        theme={THEME}
      />
    </div>
  </article>
</section>

      

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}