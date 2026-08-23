import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_compress_pdf } from '@/components/faq/Faqcompress-pdf';

import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/compress-pdf`;

export const metadata = {
  title: 'Compress PDF Online Free – Reduce PDF File Size | FreePDFConvert',

  description:
    'Compress PDF online for free and reduce PDF file size quickly. Shrink PDFs for email, uploads and sharing while keeping text and images clear.',

  keywords: [
    'compress pdf',
    'compress pdf online',
    'compress pdf free',
    'pdf compress',
    'compress pdf file',
    'how to compress a pdf',
    'how to compress pdf',
    'compress pdf to 200kb',
    'compress pdf to 100kb',
    'compress pdf to 300kb',
    'compress pdf 500kb',
    'how to compress pdf on Mac',
    'how to compress pdf on iPhone',
    'how to compress pdf documents for email',
    'compress pdf without losing quality'
  ],

  alternates: {
    canonical: PAGE_URL
  },

  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1
  },

  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Compress PDF Online Free – Reduce PDF File Size',
    description:
      'Compress PDF online for free. Reduce PDF file size for email, uploads and sharing while keeping your document clear.',
    siteName: 'FreePDFConvert',
    locale: 'en_US'
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Compress PDF Online Free – Reduce PDF File Size',
    description:
      'Compress PDF files online for free. Make PDFs smaller for email, uploads and sharing.'
  }
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA'
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your PDF file to the PDF compressor.',
  'Choose a compression level based on the file size and quality you need.',
  'Compress the PDF and wait for processing to finish.',
  'Download your smaller PDF and use it for email, uploads or sharing.'
];

const FEATURES = [
  'Reduce PDF file size quickly',
  'Multiple PDF compression levels',
  'Keep text and vector content sharp',
  'Optimize image-heavy PDF files',
  'No watermark added',
  'Works online without installing software'
];



const RELATED = [
  'reduce-pdf',
  'pdf-optimizer',
  'merge-pdf',
  'pdf-file-size-checker',
  'flatten-pdf'
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#webapp`,
      name: 'FreePDFConvert Compress PDF',
      url: PAGE_URL,
      description:
        'Free online PDF compressor for reducing PDF file size.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web Browser',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      featureList: [
        'Compress PDF online',
        'Reduce PDF file size',
        'Multiple compression levels',
        'No watermark'
      ]
    },

    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Compress PDF Online Free – Reduce PDF File Size',
      description:
        'Compress PDF online for free and reduce PDF file size for email, uploads and sharing.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        name: 'FreePDFConvert',
        url: SITE_URL
      },
      mainEntity: {
        '@id': `${PAGE_URL}#webapp`
      }
    },

    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Compress PDF',
          item: PAGE_URL
        }
      ]
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Compress a PDF',
      description:
        'Learn how to compress a PDF online and reduce its file size.',
      totalTime: 'PT2M',
      step: HOW_TO.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: step
      }))
    },

    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: a
        }
      }))
    }
  ]
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD)
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary tool section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="compress-pdf-heading"
        >
          <ToolConverter
            slug="compress-pdf"
            toolOptions={['compression_level']}
            headline="Compress PDF Online"
            description="Compress PDF files and reduce PDF file size quickly for email, uploads, and sharing."
            icon="Compress"
            accept=".pdf"
            formats={FORMATS}
            multiple={false}
            theme={THEME}
          />
        </section>

      

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />

    <ToolsGrid
          heading="More PDF Tools"
          currentSlug="compress-pdf"
          theme={THEME}
        />
          <PageThemeSync theme={THEME} />

        <Features
          features={FEATURES}
          theme={THEME}
        />
{/* SEO content targeting the primary topic + long-tail variations */}
<section className="mx-auto max-w-[960px] px-5 py-10">
  <div className="prose prose-slate max-w-none">

    <h2
      className="text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Compress PDF Online for Free
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      Need to <strong>compress PDF</strong> files before sending, uploading,
      or sharing them? FreePDFConvert lets you compress PDF documents online
      and reduce their file size without installing software.
    </p>

    <p className="mt-4 text-base leading-7 text-slate-600">
      Upload your PDF, choose a compression level, and download the optimized
      document. PDF compression is especially useful when a file is too large
      for email, an online form, cloud storage, or another upload service.
    </p>

    <h2
      className="mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      How to Compress a PDF
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      The easiest way to compress a PDF is to use an online PDF compressor.
      Upload the original document, select the desired compression level, and
      download the smaller PDF.
    </p>

    <ol className="mt-4 space-y-2 pl-6 text-base leading-7 text-slate-600">
      <li>Upload your PDF file.</li>
      <li>Select a compression level.</li>
      <li>Start PDF compression.</li>
      <li>Download the compressed PDF.</li>
    </ol>

    <h2
      className="mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Compress PDF to 100KB, 200KB, 300KB or 500KB
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      If you need a specific file size, such as <strong>100KB</strong>,
      <strong> 200KB</strong>, <strong>300KB</strong>, or
      <strong> 500KB</strong>, start with your original PDF and use an
      appropriate compression level. The exact final size depends on the
      PDF's images, fonts, pages, and embedded resources.
    </p>

    <h2
      className="mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Compress PDF for Email and Uploads
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      Large PDF files can be difficult to attach to email or upload to
      websites. Compressing the PDF can make it smaller and easier to send,
      upload, and share while keeping the document usable.
    </p>

    <h2
      className="mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Compress PDF on Mac and iPhone
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      You can compress a PDF from a Mac, iPhone, or other modern device using
      a web browser. There is no need to install a dedicated PDF compression
      application for basic compression.
    </p>

    <h2
      className="mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Compress PDF Without Losing Quality
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      The goal of PDF compression is to reduce unnecessary file size while
      maintaining useful document quality. Text and vector content can remain
      sharp, while image-heavy PDFs may achieve greater reductions depending
      on their contents and the selected compression level.
    </p>

    <p className="mt-4 text-base leading-7 text-slate-600">
      For documents where the main goal is specifically to make a PDF
      smaller, you can also use our{" "}
      <a
        href="/reduce-pdf"
        className="font-medium underline"
        style={{ color: THEME.primary }}
      >
        Reduce PDF Size
      </a>{" "}
      tool.
    </p>

  </div>
</section>
        <FAQ_compress_pdf
          faqs={FAQS}
          theme={THEME}
        />

       

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}