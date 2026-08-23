import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_pdf_booklet_creator,FAQS } from '@/components/faq/Faqpdf-booklet-creator';
import { PageThemeSync } from '@/context/theme-context';

/**
 * Primary SEO target:
 * PDF booklet creator
 *
 * Secondary/supporting terms:
 * - free PDF booklet creator
 * - free online PDF booklet creator
 * - online PDF booklet creator
 * - PDF booklet creator online
 * - PDF booklet creator free
 * - booklet creator from PDF
 * - printable PDF booklet
 * - print PDF booklet
 * - PDF to booklet
 * - create a booklet from PDF
 *
 * Avoid targeting competitor/crack keywords from keyword tools.
 */

export const metadata = {
  title: 'PDF Booklet Creator — Free Online PDF Booklet Maker',
  description:
    'Create a printable booklet from PDF files online for free. Arrange PDF pages for double-sided printing, folding, and booklet-style documents.',
  keywords: [
    'pdf booklet creator',
    'free pdf booklet creator',
    'free online pdf booklet creator',
    'online pdf booklet creator',
    'pdf booklet creator online',
    'pdf booklet creator free',
    'booklet creator from pdf',
    'pdf booklet maker',
    'create booklet from pdf',
    'print pdf booklet',
    'printable pdf booklet',
    'pdf to booklet',
  ],
  alternates: {
    canonical: '/pdf-booklet-creator',
  },
  openGraph: {
    title: 'PDF Booklet Creator — Free Online PDF Booklet Maker',
    description:
      'Create printable booklets from PDF files online for free. Arrange pages for double-sided printing and easy folding.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PDF Booklet Creator — Free Online PDF Booklet Maker',
    description:
      'Create printable booklets from PDF files online for free.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your PDF document to the PDF booklet creator.',
  'Choose the booklet page layout and printing options.',
  'Arrange the PDF pages into the correct booklet order.',
  'Download the print-ready booklet PDF for double-sided printing and folding.',
];

const FEATURES = [
  'Free online PDF booklet creator',
  'Create a booklet from an existing PDF',
  'Automatic booklet page imposition',
  'Double-sided printing layout',
  'Saddle-stitch and folded booklet formatting',
  'Print-ready PDF output',
  'Simple browser-based PDF processing',
  'No special desktop software required',
];


const RELATED = [
  'print-ready-pdf',
  'resize-pdf-pages',
  'add-page-numbers',
  'merge-pdf',
  'pdf-page-counter',
];

/**
 * Page-specific structured data.
 *
 * Keep this page-specific. If your SiteHeader/layout already outputs
 * Organization, WebSite, BreadcrumbList, etc., do not duplicate those
 * site-wide entities here.
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': '/pdf-booklet-creator#webpage',
      name: 'PDF Booklet Creator — Free Online PDF Booklet Maker',
      description:
        'Create a printable booklet from PDF files online for free. Arrange PDF pages for double-sided printing, folding, and booklet-style documents.',
      url: '/pdf-booklet-creator',
      inLanguage: 'en',
      isPartOf: {
        '@id': '/#website',
      },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': '/pdf-booklet-creator#application',
      name: 'PDF Booklet Creator',
      description:
        'Free online PDF booklet creator for arranging PDF pages into printable booklet layouts.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web Browser',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Create booklets from PDF files',
        'PDF page imposition',
        'Double-sided printing layout',
        'Printable booklet formatting',
        'Online PDF booklet creation',
      ],
    },
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {/* Page-specific JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <SiteHeader theme={THEME} />
          <PageThemeSync theme={THEME} />

      <main>
        {/* Primary tool / hero section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-booklet-creator-heading"
        >
          <div className="mb-6 text-center">
            <h1
              id="pdf-booklet-creator-heading"
              className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: THEME.primary }}
            >
              PDF Booklet Creator
            </h1>

            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              Create a printable booklet from PDF files online for free.
              Arrange PDF pages into the correct booklet order for
              double-sided printing, folding, and easy booklet assembly.
            </p>
          </div>

          <ToolConverter
            slug="pdf-booklet-creator"
            headline="PDF Booklet Creator"
            description="Create a print-ready booklet from a PDF by arranging pages for double-sided printing and folding."
            icon="Layers"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>


        {/* How to create a booklet */}
        <section aria-labelledby="how-to-create-pdf-booklet">
          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>
    {/* Internal topical links */}
        <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="pdf-booklet-creator"
          theme={THEME}
        />
        {/* Features */}
        <section aria-labelledby="pdf-booklet-features">
          <Features
            features={FEATURES}
            theme={THEME}
          />
        </section>

      {/* Supporting topical content */}
<section className="mx-auto max-w-[960px] px-5 py-10">
  <div className="prose prose-slate max-w-none">
    <h2
      className="text-2xl font-semibold text-slate-900"
      style={{ color: THEME.primary }}
    >
      Free Online PDF Booklet Creator
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      This PDF booklet creator helps you turn a standard PDF document
      into a booklet-ready layout. Instead of manually calculating
      page order, the tool prepares the document for booklet-style
      printing and folding.
    </p>

    <p className="mt-4 text-base leading-7 text-slate-700">
      Use it when you need to create a printable PDF booklet from an
      existing document, prepare a document for double-sided printing,
      or arrange pages for a folded booklet. The online PDF booklet
      creator is designed to make the process simple without requiring
      dedicated booklet-making software.
    </p>

    <h2
      className="mt-8 text-2xl font-semibold text-slate-900"
      style={{ color: THEME.primary }}
    >
      How to Print a PDF as a Booklet
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      A booklet requires PDF pages to be placed in a specific order
      before printing. The first and last pages may appear together on
      one printed sheet, followed by the pages needed for the next
      folded sheet.
    </p>

    <p className="mt-4 text-base leading-7 text-slate-700">
      After creating the booklet PDF, print the document using the
      paper size and duplex settings supported by your printer. Fold
      the printed sheets in order and assemble them into the finished
      booklet.
    </p>

    <h2
      className="mt-8 text-2xl font-semibold text-slate-900"
      style={{ color: THEME.primary }}
    >
      Create a Booklet From PDF Online
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      Whether you are preparing a small brochure, instruction manual,
      classroom handout, event program, catalog, or other printable
      document, a PDF booklet creator can simplify page imposition and
      booklet preparation.
    </p>
  </div>
</section>
        {/* FAQ */}
        <section aria-labelledby="pdf-booklet-faq">
          <FAQ_pdf_booklet_creator
            faqs={FAQS}
            theme={THEME}
          />
        </section>

    

   
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}