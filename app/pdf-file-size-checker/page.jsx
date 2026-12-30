import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_pdf_file_size_checker,FAQS } from '@/components/faq/Faqpdf-file-size-checker';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL='https://freepdfconvert.io'
const PAGE_URL = `${SITE_URL}/pdf-file-size-checker`;

export const metadata = {
  title: 'PDF File Size Checker — Check PDF Size Online Free',
  description:
    'Check PDF file size online for free. Inspect PDF size, page dimensions, fonts, images, DPI, and compression to find what makes a PDF large.',

  keywords: [
    'pdf file size checker',
    'check pdf file size',
    'check pdf file size online',
    'how to check the size of a pdf file',
    'how to check file size of pdf',
    'pdf size checker',
    'pdf file size',
    'check pdf size',
    'pdf size analyzer',
  ],

  alternates: {
    canonical: '/pdf-file-size-checker',
  },

  openGraph: {
    title: 'PDF File Size Checker — Check PDF Size Online Free',
    description:
      'Check PDF file size online for free. Inspect PDF size, page dimensions, fonts, images, DPI, and compression.',
    type: 'website',
    url: '/pdf-file-size-checker',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'PDF File Size Checker — Check PDF Size Online Free',
    description:
      'Check PDF file size online for free and inspect images, fonts, DPI, page size, and compression.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your PDF file',
  'Run the PDF size analysis',
  'Review the file size, page dimensions, images, fonts, DPI, and compression details',
];

const FEATURES = [
  'Check PDF File Size Online',
  'Analyze Images and DPI',
  'Inspect Fonts and Page Dimensions',
  'Identify PDF Size Contributors',
  'Review Compression Details',
  'Free Online PDF Size Checker',
];



const RELATED = [
  'compress-pdf',
  'pdf-optimizer',
  'pdf-page-counter',
  'pdf-metadata-editor',
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#webapp`,
      name: 'PDF File Size Checker',
      url: PAGE_URL,
      description:
        'Free online PDF File Size Checker for analyzing PDF file size, page dimensions, images, fonts, DPI, and compression details.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires a modern web browser',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },

    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'PDF File Size Checker — Check PDF Size Online Free',
      description:
        'Check PDF file size online for free and inspect page dimensions, images, fonts, DPI, and compression details.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#webapp`,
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
          name: 'PDF File Size Checker',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to check the size of a PDF file',
      description:
        'Use the PDF File Size Checker to inspect the size and structure of a PDF document.',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload your PDF',
          text: 'Upload the PDF file you want to analyze.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Run the analysis',
          text: 'Start the PDF file size analysis.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Review PDF details',
          text: 'Review the PDF file size, page dimensions, images, fonts, DPI, and compression information.',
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
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <SiteHeader theme={THEME} />
          <PageThemeSync theme={THEME} />

      <main>
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              PDF File Size Checker
            </h1>

            <p className="mt-3 max-w-3xl text-base leading-7 text-gray-600">
              Check PDF file size online for free. Analyze your PDF to see its
              file size, page dimensions, images, fonts, DPI, and other
              resources that can affect document size.
            </p>
          </div>

          <ToolConverter
            slug="pdf-file-size-checker"
            headline="PDF File Size Checker"
            description="Check PDF file size online and inspect images, fonts, page dimensions, DPI, and document resources."
            icon="Search"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

      
   

        <HowTo steps={HOW_TO} theme={THEME} />
   <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="pdf-file-size-checker"
          theme={THEME}
        />

        <Features features={FEATURES} theme={THEME} />

        <section className="mx-auto max-w-[960px] px-5 pb-10">
  <div className="rounded-xl border border-gray-200 p-6">
    <h2
      className="text-2xl font-semibold"
      style={{ color: THEME.primary }}
    >
      Check PDF File Size Online
    </h2>

    <p className="mt-3 leading-7 text-gray-600">
      Need to know how large a PDF file is or what is making it large?
      Use this PDF File Size Checker to inspect the document before
      compressing or optimizing it. You can review the PDF size,
      images, fonts, page dimensions, DPI, and other document resources
      that may contribute to its overall size.
    </p>

    <p className="mt-3 leading-7 text-gray-600">
      This makes it useful when you need to check PDF file size,
      understand PDF structure, or decide whether a PDF needs
      compression or optimization.
    </p>
  </div>
</section>

<section className="mx-auto max-w-[960px] px-5 pb-10">
  <div className="rounded-xl border border-gray-200 p-6">
    <h2
      className="text-2xl font-semibold"
      style={{ color: THEME.primary }}
    >
      How to Check the Size of a PDF File
    </h2>

    <ol className="mt-4 list-decimal space-y-3 pl-6 text-gray-600">
      <li>Upload the PDF file you want to inspect.</li>
      <li>Run the PDF file size analysis.</li>
      <li>
        Review the document size, page dimensions, images, fonts, DPI,
        and other resources.
      </li>
    </ol>
  </div>
</section>

<section className="mx-auto max-w-[960px] px-5 py-10">
  <div className="rounded-xl border border-gray-200 p-6">
    <h2
      className="text-2xl font-semibold"
      style={{ color: THEME.primary }}
    >
      Why Is My PDF File So Large?
    </h2>

    <p className="mt-3 leading-7 text-gray-600">
      PDF size can increase when a document contains high-resolution
      images, uncompressed image data, embedded fonts, duplicate
      objects, or other large resources. Checking the document
      structure first can help you understand what needs to be
      optimized.
    </p>

    <p className="mt-3 leading-7 text-gray-600">
      If your PDF is larger than expected, inspect its images and other
      resources before choosing a compression or optimization method.
    </p>
  </div>
</section>
        <FAQ_pdf_file_size_checker faqs={FAQS} theme={THEME} />

     
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}