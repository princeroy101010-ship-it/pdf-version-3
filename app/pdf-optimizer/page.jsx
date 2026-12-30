import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_pdf_optimizer,FAQS } from '@/components/faq/Faqpdf-optimizer';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL='https://freepdfconvert.io'
const PAGE_URL = `${SITE_URL}/pdf-optimizer`;

export const metadata = {
  title: 'PDF Optimizer — Optimize PDF Files Online Free',
  description:
    'Optimize PDF files online for faster web viewing and efficient documents. Use this free PDF optimizer to optimize PDF files without changing their visible content.',

  keywords: [
    'pdf optimizer',
    'optimize pdf',
    'pdf optimizer online',
    'optimize pdf online',
    'pdf optimizer free',
    'free pdf optimizer',
    'pdf optimizer tool',
    'optimize pdf file',
    'optimize pdf document',
    'optimized pdf',
    'pdf optimization',
    'online pdf optimizer',
  ],

  alternates: {
    canonical: PAGE_URL,
  },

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
    title: 'PDF Optimizer — Optimize PDF Files Online Free',
    description:
      'Optimize PDF files online for faster web viewing and efficient documents with our free PDF optimizer.',
    siteName: 'https://freepdfconvert.io',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'PDF Optimizer — Optimize PDF Files Online Free',
    description:
      'Optimize PDF files online for faster web viewing and efficient documents.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your PDF file',
  'Choose the PDF optimization settings',
  'Start the PDF optimization process',
  'Download your optimized PDF',
];

const FEATURES = [
  'Optimize PDF files online',
  'Fast Web View / PDF linearization',
  'Remove redundant PDF objects',
  'Optimize document structure',
  'Preserve visible PDF content',
  'Free online PDF optimizer',
];

const RELATED = [
  'compress-pdf',
  'print-ready-pdf',
  'pdf-file-size-checker',
  'flatten-pdf',
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'PDF Optimizer — Optimize PDF Files Online Free',
      description:
        'Optimize PDF files online for faster web viewing and efficient documents.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: 'https://freepdfconvert.io',
      },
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
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PDF Optimizer',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': ['WebApplication', 'SoftwareApplication'],
      '@id': `${PAGE_URL}#application`,
      name: 'PDF Optimizer',
      url: PAGE_URL,
      description:
        'Online PDF optimizer for optimizing PDF files and improving PDF structure for efficient web viewing and document delivery.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web Browser',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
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
          __html: JSON.stringify(jsonLd),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-optimizer-heading"
        >
                    <PageThemeSync theme={THEME} />
          
          <ToolConverter
            slug="pdf-optimizer"
            toolOptions={['optimization_level']}
            headline="PDF Optimizer — Optimize PDF Files Online"
            description="Optimize PDF files online for efficient document delivery, faster web viewing, and a cleaner PDF structure."
            icon="Compress"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

       
 <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
  <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="pdf-optimizer"
          theme={THEME}
        />
        <Features
          features={FEATURES}
          theme={THEME}
        />

     <section className="mx-auto max-w-[960px] px-5 py-10">
  <h2
    className="text-2xl font-bold"
    style={{ color: THEME.primary }}
  >
    What Is a PDF Optimizer?
  </h2>

  <p className="mt-3 leading-7">
    A <strong>PDF optimizer</strong> analyzes a PDF and applies
    supported optimizations to make the document more efficient.
    Depending on the selected settings, optimization may improve PDF
    structure, remove redundant objects, or enable features such as
    Fast Web View.
  </p>

  <h2
    className="mt-8 text-2xl font-bold"
    style={{ color: THEME.primary }}
  >
    What Is an Optimized PDF?
  </h2>

  <p className="mt-3 leading-7">
    An <strong>optimized PDF</strong> has been processed to improve
    internal document efficiency. Optimizing a PDF can be useful when
    a document needs to be delivered over the web, stored efficiently,
    or opened more efficiently by compatible PDF viewers.
  </p>

  <h2
    className="mt-8 text-2xl font-bold"
    style={{ color: THEME.primary }}
  >
    PDF Optimizer vs. PDF Compressor
  </h2>

  <p className="mt-3 leading-7">
    PDF optimization and PDF compression are related but not always
    identical. A compressor primarily focuses on reducing file size,
    while a PDF optimizer can also improve document structure and
    remove unnecessary internal data. Choose a PDF compressor when
    your main goal is smaller file size; use a PDF optimizer when your
    goal is broader PDF optimization.
  </p>
</section>


<section className="mx-auto max-w-[960px] px-5 pb-10">
  <h1
    className="text-3xl font-bold"
    style={{ color: THEME.primary }}
  >
    PDF Optimizer — Optimize PDF Files Online
  </h1>

  <p className="mt-4 text-base leading-7">
    Use this free <strong>PDF optimizer</strong> to{" "}
    <strong>optimize PDF files online</strong>. PDF optimization can
    improve document structure, remove unnecessary internal data, and
    prepare PDFs for more efficient web viewing and delivery.
  </p>

  <p className="mt-4 text-base leading-7">
    If you need to <strong>optimize a PDF</strong> without changing
    the way the document looks, upload your file above, select the
    available optimization settings, and download the optimized PDF.
  </p>
</section>


<section className="mx-auto max-w-[960px] px-5 py-10">
  <h2
    className="text-2xl font-bold"
    style={{ color: THEME.primary }}
  >
    How to Optimize a PDF Online
  </h2>

  <p className="mt-3 leading-7">
    Wondering <strong>how to optimize PDF files</strong>? The process
    is simple: upload your PDF, select the available optimization
    options, process the document, and download the optimized file.
    This can be useful when preparing PDFs for websites, online
    document delivery, and digital archives.
  </p>

  <ol className="mt-5 list-decimal space-y-3 pl-6 leading-7">
    <li>Upload the PDF you want to optimize.</li>
    <li>Choose the available optimization settings.</li>
    <li>Run the PDF optimization process.</li>
    <li>Download your optimized PDF.</li>
  </ol>
</section>

        <FAQ_pdf_optimizer
          faqs={FAQS}
          theme={THEME}
        />

      

      </main>

      <SiteFooter theme={THEME} />
    </div>
  );
}