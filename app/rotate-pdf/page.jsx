import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_rotate_pdf } from '@/components/faq/Faqrotate-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/rotate-pdf`;

export const metadata = {
  title: 'Rotate PDF Online Free – Rotate PDF Pages & Save',
  description:
    'Rotate PDF pages online for free. Turn PDF pages 90, 180, or 270 degrees, rotate individual pages, and download your permanently rotated PDF.',

  keywords: [
    'rotate pdf',
    'pdf rotate',
    'rotate pdf online',
    'rotate pdf free',
    'how to rotate pdf',
    'how to rotate a pdf',
    'how to rotate the pdf',
    'how do i rotate a pdf',
    'how to rotate pdf pages',
    'how to rotate pdf file',
    'how to rotate pdf and save',
    'how to permanently rotate pdf'
  ],

  alternates: {
    canonical: PAGE_URL
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },

  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Rotate PDF Online Free – Rotate PDF Pages & Save',
    description:
      'Rotate PDF pages online for free. Turn individual pages or an entire PDF and download the permanently rotated PDF.',
    siteName: 'FreePDFConvert',
    locale: 'en_US'
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Rotate PDF Online Free – Rotate PDF Pages & Save',
    description:
      'Free online PDF rotator. Rotate individual PDF pages or an entire PDF and save the changes permanently.'
  }
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA'
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your PDF file',
  'Select the PDF pages you want to rotate',
  'Choose 90°, 180°, or 270° rotation',
  'Apply the rotation to your PDF',
  'Download your permanently rotated PDF'
];

const FEATURES = [
  'Rotate individual PDF pages or the entire document',
  'Rotate PDF pages 90°, 180°, or 270°',
  'Permanently save the new page orientation',
  'Works online without installing software',
  'Fast PDF processing',
  'Free PDF rotation tool',
  'No watermark added'
];



const RELATED_TOOLS = [
  'crop-pdf',
  'reorder-pdf-pages',
  'delete-pdf-pages',
  'merge-pdf'
];

function JsonLd() {
  const webApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'FreePDFConvert Rotate PDF',
    url: PAGE_URL,
    description:
      'Free online tool to rotate PDF pages and permanently save the new page orientation.',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires a modern web browser',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    },
    featureList: [
      'Rotate PDF pages',
      'Rotate individual PDF pages',
      'Rotate all PDF pages',
      'Rotate PDF 90 degrees',
      'Rotate PDF 180 degrees',
      'Rotate PDF 270 degrees',
      'Save rotated PDF'
    ]
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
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
        name: 'PDF Tools',
        item: `${SITE_URL}/`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Rotate PDF',
        item: PAGE_URL
      }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a
      }
    }))
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Rotate a PDF',
    description:
      'Rotate PDF pages online and download the permanently rotated PDF.',
    totalTime: 'PT1M',
    step: HOW_TO.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify([
          webApplicationSchema,
          breadcrumbSchema,
          faqSchema,
          howToSchema
        ])
      }}
    />
  );
}

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <JsonLd />

      <SiteHeader theme={THEME} />

      <main>
        {/* Main SEO + Tool Section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="rotate-pdf-heading"
        >
          <div className="mb-8 text-center">
            <h1
              id="rotate-pdf-heading"
              className="text-3xl font-bold tracking-tight md:text-4xl" style={{ color: THEME.primary }}
            >
              Rotate PDF Online Free
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
              Rotate PDF pages online for free. Turn individual pages or your
              entire PDF 90°, 180°, or 270° and download your permanently
              rotated PDF.
            </p>
          </div>

          <ToolConverter
            slug="rotate-pdf"
            toolOptions={['rotation']}
            headline="Rotate PDF Pages"
            description="Upload a PDF, rotate individual pages or the entire document, and download the updated PDF."
            icon="RotateCw"
            accept=".pdf,application/pdf"
            multiple={false}
            theme={THEME}
            formats={FORMATS}

          />
        </section>

                    <PageThemeSync theme={THEME} />

        {/* How to */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="how-to-rotate-pdf"
        >
          <h2
            id="how-to-rotate-pdf"
            className="text-2xl font-bold" style={{ color: THEME.primary }}
          >
            How to Rotate a PDF
          </h2>

          <p className="mt-3 leading-7 text-gray-600">
            Use this free online PDF rotator to quickly change the orientation
            of one page, several pages, or an entire PDF document.
          </p>

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>
 <ToolsGrid
          heading="More Free PDF Tools"
          currentSlug="rotate-pdf"
          theme={THEME}
        />
        {/* Keyword-rich explanatory content */}
        <section className="mx-auto max-w-[960px] px-5 py-10">
          <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
            Rotate PDF Pages Online
          </h2>

          <div className="mt-4 space-y-4 leading-7 text-gray-600">
            <p>
              Need to rotate a PDF before sending, printing, or sharing it?
              FreePDFConvert lets you rotate PDF pages online without
              installing desktop software. Upload your document, choose the
              pages that need to be rotated, apply the correct orientation,
              and download your updated PDF.
            </p>

            <p>
              You can rotate individual PDF pages or rotate the entire
              document. Use 90-degree rotation when a page is sideways, 180
              degrees when a page is upside down, or 270 degrees when you need
              the opposite orientation.
            </p>

            <p>
              If you need to rotate a PDF and save the changes, simply apply
              the rotation and download the processed file. The downloaded PDF
              keeps the new page orientation.
            </p>
          </div>
        </section>

        {/* Strong long-tail section */}
        <section className="mx-auto max-w-[960px] px-5 py-10">
          <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}
>
            How to Permanently Rotate a PDF
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            To permanently rotate a PDF, upload the file above, select the
            pages you want to change, choose the required rotation, and apply
            the changes. Download the resulting PDF when processing is
            complete. The rotated orientation is saved in the new PDF file.
          </p>
        </section>

        {/* Features */}
        <section aria-labelledby="rotate-pdf-features">
          <h2
            id="rotate-pdf-features"
            className="sr-only" style={{ color: THEME.primary }}
          >
            Rotate PDF Features
          </h2>

          <Features
            features={FEATURES}
            theme={THEME}
          />
        </section>

        {/* FAQ */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="rotate-pdf-faq"
        >
          <h2
            id="rotate-pdf-faq"
            className="text-2xl font-bold" style={{ color: THEME.primary }}
          >
            Rotate PDF Frequently Asked Questions
          </h2>

          <FAQ_rotate_pdf
            faqs={FAQS}
            theme={THEME}
          />
        </section>

        {/* Related tools */}
       

      
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}