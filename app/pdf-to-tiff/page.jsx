import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_pdf_to_tiff, FAQS } from '@/components/faq/Faqpdf-to-tiff';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://freepdfconvert.io';

const PAGE_PATH = '/pdf-to-tiff';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const SITE_NAME = 'https://freepdfconvert.io';

export const metadata = {
  title: 'PDF to TIFF Converter — Convert PDF to TIFF Online Free',
  description:
    'Convert PDF to TIFF online for free. Turn PDF pages into high-quality TIFF images with our fast PDF to TIFF converter. Supports single and multi-page TIFF output.',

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
    title: 'PDF to TIFF Converter — Convert PDF to TIFF Online Free',
    description:
      'Convert PDF to TIFF online for free. Turn PDF pages into high-quality TIFF images with single or multi-page output.',
    siteName: SITE_NAME,
  },

  twitter: {
    card: 'summary_large_image',
    title: 'PDF to TIFF Converter — Convert PDF to TIFF Online Free',
    description:
      'Convert PDF files into high-quality TIFF images online for free.',
  },
};

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['PDF', 'TIFF', 'TIF'];

const HOW_TO = [
  'Upload your PDF document to the PDF to TIFF converter.',
  'Choose your preferred TIFF output and page settings.',
  'Convert the PDF and download your TIFF image file.',
];

const FEATURES = [
  'High-Resolution TIFF Output',
  'Single or Multi-Page TIFF',
  'Preserves PDF Page Quality',
  'Fast Online Conversion',
  'No Watermark Added',
  'Works on Windows, Mac & Mobile',
];



const RELATED = [
  'tiff-to-pdf',
  'pdf-to-jpg',
  'pdf-to-png',
  'jpg-to-pdf',
  'png-to-pdf',
];

/*
 * JSON-LD
 *
 * Google recommends structured data as a way to help it understand
 * the meaning of page content. It does not guarantee a rich result.
 */
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'PDF to TIFF Converter — Convert PDF to TIFF Online Free',
      description:
        'Convert PDF files to high-quality TIFF images online with a free PDF to TIFF converter.',
      inLanguage: 'en-US',
      isPartOf: {
        '@id': `${SITE_URL}#website`,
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
      name: 'PDF to TIFF Converter',
      url: PAGE_URL,
      description:
        'Online PDF to TIFF converter for converting PDF pages into high-quality TIFF images.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Windows, macOS, Linux, Android, iOS',
      browserRequirements: 'Requires a modern web browser',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Convert PDF to TIFF',
        'Convert PDF to TIFF online',
        'PDF to TIFF image conversion',
        'High-resolution TIFF output',
        'Multi-page TIFF support',
        'Online document conversion',
      ],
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
          name: 'PDF to TIFF',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Convert PDF to TIFF',
      description:
        'Learn how to convert a PDF document into a TIFF image online.',
      totalTime: 'PT2M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload your PDF',
          text: 'Upload the PDF document you want to convert to TIFF.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Choose TIFF settings',
          text: 'Choose the available TIFF output and page settings.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Convert and download',
          text: 'Convert the PDF to TIFF and download the resulting TIFF file.',
        },
      ],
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
  ],
};

export default function Page() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <div className='bg-[#FDF0EC]'>
        <SiteHeader theme={THEME} />

        <main>
          {/* Main conversion tool */}
          <section
            className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
            aria-labelledby="pdf-to-tiff-title"
          >
            <ToolConverter
              slug="pdf-to-tiff"
              headline="PDF to TIFF Converter"
              description="Convert PDF to TIFF online for free. Turn PDF pages into high-quality TIFF images with fast, easy conversion."
              icon="Image"
              accept=".pdf"
              formats={FORMATS}
              multiple={false}
              theme={THEME}
            />
          </section>

       
          {/* How-to section */}
          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
                              <PageThemeSync theme={THEME} />
          
   <ToolsGrid
            heading="Related PDF & Image Conversion Tools"
            currentSlug="pdf-to-tiff"
            theme={THEME}
          />
          {/* Features */}
          <Features
            features={FEATURES}
            theme={THEME}
          />

          {/* Additional topical SEO content */}
        <section
  className="mx-auto max-w-[960px] px-5 py-12"
  aria-labelledby="pdf-to-tiff-guide"
>
  <div className="mx-auto max-w-none">
    <h2
      id="pdf-to-tiff-guide"
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert PDF to TIFF Online
    </h2>

    <p className="mb-6 leading-7">
      A PDF to TIFF converter turns PDF pages into TIFF image
      files for workflows that require rasterized document
      images. TIFF is commonly used for high-quality scanning,
      archiving, printing, publishing, document management,
      and image-processing workflows.
    </p>

    <p className="mb-6 leading-7">
      With this online PDF to TIFF converter, you can{' '}
      <strong>convert PDF to TIFF</strong> without installing
      desktop conversion software. Upload your PDF, choose the
      available output settings, convert the document, and
      download your TIFF file.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Convert PDF to TIFF
    </h2>

    <p className="mb-4 leading-7">
      If you are looking for how to convert PDF to TIFF,
      the process is straightforward:
    </p>

    <ol className="mb-6 list-decimal space-y-3 pl-6">
      <li>
        <strong>Upload your PDF:</strong> Select the PDF
        document you want to convert.
      </li>
      <li>
        <strong>Choose your output settings:</strong> Use
        the available resolution or page options for the
        TIFF conversion.
      </li>
      <li>
        <strong>Convert the file:</strong> Start the PDF
        to TIFF conversion.
      </li>
      <li>
        <strong>Download the TIFF:</strong> Save the
        converted TIFF image or multi-page TIFF file.
      </li>
    </ol>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      PDF to TIFF Image Conversion
    </h2>

    <p className="mb-6 leading-7">
      PDF to TIFF image conversion is useful when a PDF
      needs to be processed as a raster image rather than
      kept as a PDF document. TIFF can be useful for
      document archiving, scanning workflows, professional
      printing, OCR pipelines, and applications that
      require TIFF image files.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      PDF to TIFF File Conversion
    </h2>

    <p className="mb-6 leading-7">
      You can use this tool when you need to{' '}
      <strong>convert a PDF to a TIFF file</strong> or
      change a PDF into TIFF format. Depending on the
      available output settings, individual PDF pages can
      be rendered as TIFF images or combined into a
      multi-page TIFF.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      When Should You Convert PDF to TIFF?
    </h2>

    <ul className="mb-6 list-disc space-y-2 pl-6">
      <li>Document scanning and archival workflows</li>
      <li>High-quality printing workflows</li>
      <li>OCR and image-processing systems</li>
      <li>Document management systems</li>
      <li>Fax and legacy document workflows</li>
      <li>Applications that require TIFF format</li>
      <li>Converting PDF pages into raster images</li>
    </ul>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      PDF to TIFF vs Other Image Formats
    </h2>

    <p className="mb-6 leading-7">
      TIFF is designed for high-quality image storage and
      is often preferred when preserving raster detail is
      more important than keeping file sizes small. PNG
      can be useful for lossless graphics, while JPG is
      commonly used when a smaller image file is more
      important.
    </p>

    <p className="leading-7">
      If your workflow specifically requires TIFF, converting
      the PDF directly to TIFF avoids an unnecessary
      intermediate image format.
    </p>
  </div>
</section>

          {/* FAQ */}
          <FAQ_pdf_to_tiff
            faqs={FAQS}
            theme={THEME}
          />

          {/* Related internal links */}
       

          
        </main>

        <SiteFooter theme={THEME}/>
      </div>
    </>
  );
}