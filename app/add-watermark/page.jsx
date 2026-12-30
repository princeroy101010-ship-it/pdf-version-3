import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_add_watermark,FAQS } from '@/components/faq/Faqadd-watermark';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL='https://freepdfconvert.io'
const PAGE_URL = `${SITE_URL}/add-watermark`;

export const metadata = {
  title: 'Add Watermark to PDF Online Free | Watermark PDF',
  description:
    'Add a watermark to PDF documents online for free. Add custom watermark text, adjust opacity and position, and download your watermarked PDF.',

  keywords: [
    'add watermark to pdf',
    'how to add watermark to pdf',
    'how to add a watermark to a pdf',
    'how to add watermark in pdf',
    'add watermark to pdf document',
    'how to add watermark to pdf document',
    'add watermark to pdf free',
    'add watermark to pdf online',
    'how to add watermark to pdf free',
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    title: 'Add Watermark to PDF Online Free',
    description:
      'Add a watermark to PDF documents online for free. Customize watermark text, opacity, and position, then download your PDF.',
    url: PAGE_URL,
    siteName: 'CryptoNewsTrend',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Add Watermark to PDF Online Free',
    description:
      'Add a watermark to PDF documents online for free with customizable text, opacity, and position.',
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
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your PDF document to the watermark tool.',
  'Enter the watermark text you want to add to your PDF.',
  'Adjust the watermark position and transparency to match your document.',
  'Apply the watermark and download your watermarked PDF.',
];

const FEATURES = [
  'Add Text Watermarks to PDF',
  'Custom Watermark Position',
  'Adjust Watermark Opacity',
  'Watermark PDF Documents Online',
  'Free Online PDF Watermark Tool',
  'Fast PDF Processing',
];



const RELATED = [
  'remove-watermark',
  'add-header-footer',
  'add-page-numbers',
  'protect-pdf',
];

/*
 * Structured data
 *
 * Keep the structured data aligned with visible content on the page.
 * Do not add keywords or claims here that users cannot actually see/use.
 */

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Add Watermark to PDF Online Free',
      description:
        'Add a watermark to PDF documents online for free with customizable watermark text, opacity, and position.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: 'CryptoNewsTrend',
      },
      about: {
        '@id': `${PAGE_URL}#tool`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#tool`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
    },

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#tool`,
      name: 'Add Watermark to PDF',
      url: PAGE_URL,
      description:
        'Online tool for adding text watermarks to PDF documents with customizable position and opacity.',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'PDF Editor',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript and a modern web browser.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Add watermark to PDF',
        'Add text watermark to PDF',
        'Customize watermark opacity',
        'Customize watermark position',
        'Watermark PDF documents online',
        'Download watermarked PDF',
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
          name: 'Add Watermark to PDF',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Add a Watermark to a PDF',
      description:
        'Learn how to add a watermark to a PDF document online.',
      totalTime: 'PT2M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload your PDF',
          text: 'Upload the PDF document you want to watermark.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Enter watermark text',
          text: 'Enter the text you want to use as the PDF watermark.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Customize the watermark',
          text: 'Adjust the watermark position and opacity.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Download the PDF',
          text: 'Apply the watermark and download your watermarked PDF document.',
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

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />
<PageThemeSync theme={THEME} />
      {/* Main Tool */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-8"
          aria-labelledby="watermark-pdf-heading"
        >
          <div className="mb-8">
            <h1
              id="watermark-pdf-heading"
              className="text-3xl font-bold text-center tracking-tight sm:text-4xl" tyle={{ color: THEME.primary }}
            >
              Add Watermark to PDF Online Free
            </h1>

            <p className="mt-3 max-w-3xl text-base leading-7 text-gray-600">
              Add a watermark to your PDF document online. Enter custom
              watermark text, adjust the position and opacity, then download
              your watermarked PDF.
            </p>
          </div>

          <ToolConverter
            slug="add-watermark"
            toolOptions={['watermark_text', 'opacity', 'position']}
            headline="Add Watermark to PDF"
            description="Add a custom text watermark to your PDF, adjust its position and transparency, and download your watermarked document."
            icon="Shield"
            accept=".pdf"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

        {/* Search-intent introduction */}
        <section className="mx-auto max-w-[960px] px-5 pb-10">
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-2xl font-semibold tracking-tight" style={{ color: THEME.primary }}>
              Add a Watermark to a PDF Document
            </h2>

            <div className="mt-4 space-y-4 text-base leading-7 text-gray-600">
              <p>
                Need to add a watermark to PDF files? This online PDF
                watermark tool lets you add custom text directly to your
                document and adjust how the watermark appears on the page.
              </p>

              <p>
                You can use a watermark for drafts, confidential documents,
                business files, samples, internal documents, or other PDFs
                that need a visible ownership or status label.
              </p>

              <p>
                If you are looking for{' '}
                <strong>how to add watermark to PDF</strong>, the process is
                simple: upload your PDF, enter your watermark text, customize
                the position and opacity, apply the watermark, and download
                your finished PDF.
              </p>
            </div>
          </div>
        </section>

     

        <HowTo steps={HOW_TO} theme={THEME} />
  <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="add-watermark"
          theme={THEME}
        />
        
        <Features features={FEATURES} theme={THEME} />
   {/* Supporting keyword / intent section */}
        <section className="mx-auto max-w-[960px] px-5 pb-10">
          <div className="rounded-xl border border-gray-200 p-6">
            <h2 className="text-2xl font-semibold tracking-tight" style={{ color: THEME.primary }}>
              How to Add Watermark to PDF
            </h2>

            <div className="mt-4 space-y-4 text-base leading-7 text-gray-600">
              <p>
                To add a watermark to a PDF document, first upload the PDF
                above. Enter the text you want to use as your watermark, then
                choose its position and adjust the transparency.
              </p>

              <p>
                Once the watermark looks right, apply it and download the
                updated PDF. This makes it easy to{' '}
                <strong>add watermark to PDF online</strong> without installing
                desktop PDF software.
              </p>
            </div>
          </div>
        </section>

  
        {/* FAQ */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="pdf-watermark-faq"
        >
          <div className="mb-6">
            <h2
              id="pdf-watermark-faq"
              className="text-2xl font-semibold tracking-tight" style={{ color: THEME.primary }}
            >
              Add Watermark to PDF — Frequently Asked Questions
            </h2>

            <p className="mt-2 text-gray-600">
              Answers to common questions about adding watermarks to PDF
              documents online.
            </p>
          </div>

          <FAQ_add_watermark faqs={FAQS} theme={THEME} />
        </section>

      

     
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}