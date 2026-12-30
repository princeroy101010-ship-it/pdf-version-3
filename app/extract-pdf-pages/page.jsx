import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import {FAQ_extract_pdf_pages,FAQS} from "@/components/faq/Faqextract-pdf-pages"
import { ToolsGrid } from '@/components/tools-grid';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { PageThemeSync } from '@/context/theme-context';
const PAGE_URL = '/extract-pdf-pages';

export const metadata = {
  title: 'Extract Pages from PDF Online Free | PDF Page Extractor',

  description:
    'Extract pages from PDF files online for free. Select one or multiple pages, create a new PDF, and download your extracted pages quickly.',

  keywords: [
    'extract pages from pdf',
    'how to extract pages from pdf',
    'extract a page from pdf',
    'extract page from pdf',
    'extract pdf pages',
    'how do i extract pages from a pdf',
    'how to extract a page from pdf',
    'how to extract one page from pdf',
    'extract pages from pdf free',
    'extract pages from pdf document',
    'extract pages from pdf online',
    'extract pdf pages online',
    'how can i extract pages from pdf',
    'how to extract pages from pdf free',
    'how to extract pages from pdf for free',
    'how extract pages from pdf',
    'how to extract pages from pdf file',
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: 'Extract Pages from PDF Online Free | PDF Page Extractor',
    description:
      'Extract pages from PDF files online for free. Select specific pages and create a new PDF in seconds.',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Extract Pages from PDF Online Free',
    description:
      'Extract one or multiple pages from a PDF and download them as a new PDF.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload the PDF document you want to extract pages from',
  'Select the page numbers or page ranges you want to keep',
  'Extract the selected pages and create a new PDF',
  'Download your new PDF with only the pages you selected',
];

const FEATURES = [
  'Extract one or multiple PDF pages',
  'Select individual pages or page ranges',
  'Keep the original PDF page quality',
  'Works online without installing software',
  'Fast PDF page extraction',
  'No registration required',
];



const RELATED = [
  'split-pdf',
  'delete-pdf-pages',
  'merge-pdf',
  'reorder-pdf-pages',
];

const HOW_TO_SCHEMA = {
  '@type': 'HowTo',
  name: 'How to Extract Pages from PDF',
  description:
    'Learn how to extract one or multiple pages from a PDF and save them as a new PDF.',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Upload your PDF',
      text: 'Upload the PDF document from which you want to extract pages.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Select PDF pages',
      text: 'Select individual pages or page ranges that you want to keep.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Extract the pages',
      text: 'Create a new PDF containing only the selected pages.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Download the new PDF',
      text: 'Download the PDF containing your extracted pages.',
    },
  ],
};

const FAQ_SCHEMA = {
  '@type': 'FAQPage',
  mainEntity: FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

const WEB_APP_SCHEMA = {
  '@type': 'WebApplication',
  name: 'Extract Pages from PDF',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires a modern web browser',
  description:
    'Online PDF page extractor for extracting one or multiple pages from PDF documents.',
  featureList: [
    'Extract pages from PDF',
    'Extract a page from PDF',
    'Extract multiple PDF pages',
    'Select PDF page ranges',
    'Create a new PDF from selected pages',
  ],
};

const BREADCRUMB_SCHEMA = {
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: '/',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'PDF Tools',
      item: '/pdf-tools',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Extract Pages from PDF',
      item: PAGE_URL,
    },
  ],
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    WEB_APP_SCHEMA,
    HOW_TO_SCHEMA,
    FAQ_SCHEMA,
    BREADCRUMB_SCHEMA,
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
        {/* Primary tool section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="extract-pdf-pages-heading"
        >
          <h1
            id="extract-pdf-pages-heading"
            className="sr-only"
          >
            Extract Pages from PDF Online
          </h1>
          <PageThemeSync theme={THEME} />

          <ToolConverter
            slug="extract-pdf-pages"
            toolOptions={['pages']}
            headline="Extract Pages from PDF"
            description="Extract one or multiple pages from a PDF and save them as a new PDF."
            icon="Scissors"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

      


        <HowTo steps={HOW_TO} theme={THEME} />
   <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="extract-pdf-pages"
          theme={THEME}
        />
        <Features features={FEATURES} theme={THEME} />
{/* SEO content / search intent section */}
<section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="prose prose-slate max-w-none">
    <h2
      className="text-2xl font-bold text-slate-900"
      style={{ color: THEME.primary }}
    >
      Extract Pages from PDF Online
    </h2>

    <p>
      Need to <strong>extract pages from PDF</strong> files? This online PDF
      page extractor lets you select one or multiple pages from a PDF and
      create a new PDF containing only the pages you need.
    </p>

    <p>
      You can <strong>extract a page from PDF</strong> documents, extract
      multiple pages, or select a custom page range. For example, you can
      extract pages 2, 5, and 8, or select a range such as pages 3-7.
    </p>

    <h2
      className="mt-8 text-2xl font-bold text-slate-900"
      style={{ color: THEME.primary }}
    >
      How to Extract Pages from PDF
    </h2>

    <ol>
      <li>Upload the PDF document you want to extract pages from.</li>
      <li>Select the individual pages or page range you need.</li>
      <li>Create a new PDF containing the selected pages.</li>
      <li>Download your extracted PDF.</li>
    </ol>

    <h2
      className="mt-8 text-2xl font-bold text-slate-900"
      style={{ color: THEME.primary }}
    >
      Extract One or Multiple Pages from a PDF
    </h2>

    <p>
      If you only need one page from a large document, you can{' '}
      <strong>extract one page from PDF</strong> without keeping the rest of
      the document. You can also select multiple non-consecutive pages and
      combine them into a new PDF.
    </p>

    <h2
      className="mt-8 text-2xl font-bold text-slate-900"
      style={{ color: THEME.primary }}
    >
      Extract PDF Pages for Free
    </h2>

    <p>
      This tool is designed for users who want to{' '}
      <strong>extract pages from PDF free</strong> without installing desktop
      PDF software. It works in a modern web browser and is useful for
      documents, reports, forms, contracts, and other PDF files.
    </p>

    <h2
      className="mt-8 text-2xl font-bold text-slate-900"
      style={{ color: THEME.primary }}
    >
      Extract Pages vs. Split PDF
    </h2>

    <p>
      PDF page extraction and PDF splitting are related but different. When
      you extract pages, you choose the pages you want to keep and create a
      new PDF from them. Splitting a PDF generally creates multiple PDF files
      from one document.
    </p>
  </div>
</section>
        <FAQ_extract_pdf_pages faqs={FAQS} theme={THEME} />

     

    
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}