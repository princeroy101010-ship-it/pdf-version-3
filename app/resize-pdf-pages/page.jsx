import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_resize_pdf_pages,FAQS } from '@/components/faq/Faqresize-pdf-pages';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://freepdfconvert.io';

const PAGE_URL = `${SITE_URL}/resize-pdf-pages`;

export const metadata = {
  title: 'Resize PDF Pages Online — A4, Letter & Custom Sizes',
  description:
    'Resize PDF pages online and change PDF page size to A4, Letter, Legal, A3, or custom dimensions. Free PDF page resizer with easy scaling.',
  alternates: {
    canonical: '/resize-pdf-pages',
  },
  openGraph: {
    title: 'Resize PDF Pages Online — A4, Letter & Custom Sizes',
    description:
      'Resize PDF pages online to A4, Letter, Legal, A3, or custom dimensions. Scale PDF pages quickly with our free online tool.',
    type: 'website',
    url: PAGE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resize PDF Pages Online — A4, Letter & Custom Sizes',
    description:
      'Resize PDF pages online to A4, Letter, Legal, A3, or custom dimensions.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your PDF file',
  'Choose the new PDF page size, such as A4, Letter, Legal, or A3',
  'Adjust custom width and height or use automatic scaling',
  'Apply the new page size and download your resized PDF',
];

const FEATURES = [
  'Resize PDF pages to A4, Letter, Legal & A3',
  'Custom PDF page width and height',
  'Automatic content scaling',
  'Resize single or multiple PDF pages',
  'Preserve text, images and page layout',
  'Fast and free online PDF page resizer',
];



/*
 * JSON-LD:
 * - WebApplication describes the actual online PDF tool.
 * - HowTo describes the user workflow.
 * - FAQPage covers the long-tail question cluster.
 * - BreadcrumbList helps establish page hierarchy.
 */
const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Resize PDF Pages',
    url: PAGE_URL,
    description:
      'Online PDF page resizer for changing PDF page dimensions to A4, Letter, Legal, A3, or custom sizes.',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'PDF Editor',
    operatingSystem: 'Any',
    browserRequirements: 'Requires a modern web browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      'Resize PDF pages',
      'Change PDF page size',
      'Resize PDF to A4',
      'Resize PDF to Letter',
      'Resize PDF to Legal',
      'Resize PDF to A3',
      'Custom PDF page dimensions',
      'Automatic content scaling',
    ],
  },

  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Resize PDF Pages',
    description:
      'Learn how to resize PDF pages and change PDF page size to A4, Letter, Legal, A3, or custom dimensions.',
    totalTime: 'PT2M',
    step: HOW_TO.map((text, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: text,
      text,
    })),
  },

  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a,
      },
    })),
  },

  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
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
        name: 'Resize PDF Pages',
        item: PAGE_URL,
      },
    ],
  },
];

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      <main>
        {/* Primary tool section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="resize-pdf-pages-heading"
        >
          <h1
            id="resize-pdf-pages-heading"
            className="sr-only" style={{ color: THEME.primary }}
          >
            Resize PDF Pages Online
          </h1>
                    <PageThemeSync theme={THEME} />

          <ToolConverter
            slug="resize-pdf-pages"
            toolOptions={['scale']}
            headline="Resize PDF Pages Online"
            description="Resize PDF pages and change PDF page size to A4, Letter, Legal, A3, or custom dimensions. Scale your PDF pages quickly and download the resized PDF."
            icon="Compress"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

      

        <HowTo steps={HOW_TO} theme={THEME} />
    <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="resize-pdf-pages"
          theme={THEME}
        />
        <Features features={FEATURES} theme={THEME} />
{/* Keyword-rich explanatory content */}
<section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="prose prose-slate max-w-none">

    <h2 className="text-2xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      Resize PDF Pages to Any Size
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      Need to <strong>resize PDF pages</strong> for printing,
      sharing, uploading, or document formatting? Use this online
      PDF page resizer to change the dimensions of your PDF quickly.
      You can resize PDF pages to standard paper sizes such as
      <strong> A4, Letter, Legal, and A3</strong>, or choose custom
      page dimensions.
    </p>

    <p className="mt-4 text-base leading-7 text-slate-700">
      This tool is useful when you need to{" "}
      <strong>change PDF page size</strong>, standardize pages in a
      document, or scale PDF content to fit a new page format. Upload
      your PDF, select the desired size, apply the changes, and
      download your resized PDF.
    </p>

    <h2 className="mt-8 text-2xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      Change PDF Page Size to A4, Letter, Legal or A3
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      A PDF page resizer can help standardize documents that contain
      different page dimensions. Choose A4 for common office
      documents, Letter for US-standard documents, or Legal and A3
      when you need larger page formats.
    </p>

    <h2 className="mt-8 text-2xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      How to Resize a Page in PDF
    </h2>

    <ol className="mt-4 space-y-2 pl-6 text-base leading-7 text-slate-700">
      <li>Upload your PDF document.</li>
      <li>Select the page size you want to use.</li>
      <li>
        Choose A4, Letter, Legal, A3, or enter custom dimensions.
      </li>
      <li>Apply the new page size and scaling.</li>
      <li>Download your resized PDF.</li>
    </ol>

    <h2 className="mt-8 text-2xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      Resize PDF Pages Online for Free
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      You can <strong>resize PDF pages online</strong> without
      installing desktop software. The tool is designed for quick
      page-size changes when you need to prepare a PDF for printing,
      submission, sharing, or digital use.
    </p>

  </div>
</section>
        <FAQ_resize_pdf_pages faqs={FAQS} theme={THEME} />

    

      </main>

      <SiteFooter theme={THEME}/>

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
    </div>
  );
}