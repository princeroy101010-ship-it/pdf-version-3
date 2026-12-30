import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_reorder_pdf_pages,FAQS } from '@/components/faq/Faqreorder-pdf-pages';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL='https://freepdfconvert.io'
const PAGE_URL = `${SITE_URL}/reorder-pdf-pages`;

export const metadata = {
  title: 'Reorder PDF Pages Online Free | PDF Page Reorder Tool',

  description:
    'Reorder PDF pages online for free. Drag and drop pages to change the order, rearrange pages in a PDF, and download your reordered PDF.',

  alternates: {
    canonical: '/reorder-pdf-pages',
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
    title: 'Reorder PDF Pages Online Free | PDF Page Reorder Tool',
    description:
      'Reorder PDF pages online for free. Rearrange pages in any order and download your reordered PDF instantly.',
    siteName: 'https://freepdfconvert.io',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Reorder PDF Pages Online Free',
    description:
      'Reorder and rearrange PDF pages online. Drag, drop, and download your reordered PDF.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload the PDF file you want to reorder.',
  'Drag and drop the page thumbnails into your preferred order.',
  'Review the new page sequence and download your reordered PDF.',
];

const FEATURES = [
  'Drag and Drop PDF Page Reordering',
  'Visual Page Previews',
  'Rearrange Pages in Any Order',
  'Fast PDF Processing',
  'No Registration Required',
  'Free PDF Page Reordering',
];


const RELATED = [
  'rotate-pdf',
  'delete-pdf-pages',
  'duplicate-pdf-pages',
  'merge-pdf',
  'split-pdf',
];

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Reorder PDF Pages Online Free',
      description:
        'Reorder PDF pages online for free. Drag and drop pages to change their order and download a reordered PDF.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#tool`,
      },
    },

    {
      '@type': ['SoftwareApplication', 'WebApplication'],
      '@id': `${PAGE_URL}#tool`,
      name: 'Reorder PDF Pages',
      url: PAGE_URL,
      description:
        'Online PDF page reorder tool for rearranging pages in a PDF document.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires a modern web browser with JavaScript enabled.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Reorder PDF pages',
        'Rearrange pages in a PDF',
        'Drag and drop PDF pages',
        'Preview PDF pages',
        'Download reordered PDF',
      ],
    },

    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PDF Tools',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Reorder PDF Pages',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary SEO + Tool Section */}
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <ToolConverter
            slug="reorder-pdf-pages"
            toolOptions={['page_order']}
            headline="Reorder PDF Pages Online"
            description="Reorder and rearrange pages in a PDF by dragging them into the order you want. Free, fast, and easy to use."
            icon="Layers"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />

          {/* Supporting semantic content */}
       <div className="mt-8 w-full max-w-[960px]">
  <h2
    className="mb-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
    style={{ color: THEME.primary }}
  >
    Reorder PDF Pages Online
  </h2>

  <div className="space-y-5 text-[15px] leading-7 text-slate-600 sm:text-base">
    <p>
      Need to change the order of pages in a PDF? Use this free PDF
      page reorder tool to rearrange pages online without installing
      software. Upload your PDF, move the pages into the correct
      sequence, and download the reordered PDF.
    </p>

    <p>
      You can reorder PDF pages, move individual pages, rearrange the
      page sequence, and organize your PDF document before downloading
      the finished file.
    </p>
  </div>
</div>
        </section>

    



        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
  <ToolsGrid
          heading="More PDF Page Tools"
          currentSlug="reorder-pdf-pages"
          theme={THEME}
        />


        {/* Feature section */}
        <Features
          features={FEATURES}
          theme={THEME}
        />
                    <PageThemeSync theme={THEME} />

<section className="mx-auto w-full max-w-[960px] px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
  <div className="prose prose-slate max-w-none prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base">
    <h2
      className="mb-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      How to Reorder Pages in a PDF
    </h2>

    <p>
      Reordering PDF pages is simple. Upload your document, arrange the pages
      in the order you need, and download the updated PDF. This works well
      when you need to organize, rearrange, or fix the page order of a PDF
      document.
    </p>
  </div>
</section>

<section className="mx-auto w-full max-w-[960px] px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
  <div className="prose prose-slate max-w-none prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base">
    <h2
      className="mb-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Rearrange PDF Pages Without Changing the Content
    </h2>

    <p>
      A PDF page reorder tool lets you change the sequence of pages without
      rewriting the document. Rearrange pages to put chapters, forms,
      reports, contracts, or other sections in the correct order before
      sharing or storing the PDF.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Reorder PDF Pages for Free Online
    </h2>

    <p>
      If you are looking for a free way to reorder PDF pages online, this
      tool provides a simple browser-based workflow. No desktop PDF editor
      is required for basic page reordering.
    </p>
  </div>
</section>
        {/* FAQ */}
        <FAQ_reorder_pdf_pages
          faqs={FAQS}
          theme={THEME}
        />

        {/* Internal links */}
      
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}