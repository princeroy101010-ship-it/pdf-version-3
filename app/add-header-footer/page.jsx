import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_add_header_footer_to_pdf,FAQS } from '@/components/faq/Faqadd_header_footer';
import { PageThemeSync } from '@/context/theme-context';

const PAGE_PATH = '/add-header-footer';

const PAGE_TITLE =
  'Add Header & Footer to PDF Online Free';

const PAGE_DESCRIPTION =
  'Add a custom header and footer to PDF files online. Insert text, dates, page numbers, and document titles, then download your updated PDF.';

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,

  alternates: {
    canonical: PAGE_PATH,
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
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'website',
    url: PAGE_PATH,
  },

  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload the PDF document you want to edit',
  'Enter your header or footer text and choose the available settings',
  'Apply the changes and download your updated PDF',
];

const FEATURES = [
  'Add Custom PDF Headers',
  'Add Custom PDF Footers',
  'Add Page Numbers',
  'Add Dates and Document Information',
  'Customize Header and Footer Text',
  'Apply Headers and Footers to PDF Pages',
];



const RELATED = [
  'add-page-numbers',
  'add-watermark',
  'edit-pdf',
  'pdf-metadata-editor',
];

const SEO_SECTIONS = [
  {
    title: 'Add Header & Footer to PDF Online',
    content: (
      <>
        <p>
          Add a header and footer to your PDF when you need consistent
          information on every page. You can use a header for a document title,
          company name, section name, or other identifying text, while a footer
          can contain page numbers, dates, copyright information, or additional
          document details.
        </p>

        <p>
          This online PDF header and footer tool is designed for quickly
          updating an existing PDF without rebuilding the original document.
          Upload your PDF, enter the information you want to display, apply the
          changes, and download the updated file.
        </p>
      </>
    ),
  },

  {
    title: 'How to Add Header and Footer to PDF',
    content: (
      <>
        <p>
          Adding a header and footer to a PDF can be done in a few simple
          steps:
        </p>

        <ol className="list-decimal space-y-3 pl-6">
          <li>
            <strong>Upload your PDF.</strong> Select the PDF document you want
            to update.
          </li>

          <li>
            <strong>Enter your header or footer.</strong> Add the text or
            document information you want to appear at the top or bottom of
            the page.
          </li>

          <li>
            <strong>Configure the available options.</strong> Adjust the
            available header and footer settings for your document.
          </li>

          <li>
            <strong>Apply the changes.</strong> Generate the updated PDF with
            the new header and footer.
          </li>

          <li>
            <strong>Download the PDF.</strong> Save the finished document to
            your device.
          </li>
        </ol>
      </>
    ),
  },

  {
    title: 'What Can You Put in a PDF Header or Footer?',
    content: (
      <>
        <p>
          A PDF header or footer can contain information that helps readers
          identify and navigate a document. Common examples include:
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>Document titles</li>
          <li>Company or organization names</li>
          <li>Section or chapter names</li>
          <li>Page numbers</li>
          <li>Dates</li>
          <li>Copyright notices</li>
          <li>Confidentiality or document notices</li>
          <li>Other custom text</li>
        </ul>

        <p className="mt-4">
          Using consistent header and footer information can make long PDFs
          easier to identify, navigate, print, and share.
        </p>
      </>
    ),
  },

  {
    title: 'Add Page Numbers, Dates, and Document Information',
    content: (
      <>
        <p>
          Headers and footers are especially useful for reports, academic
          documents, business PDFs, manuals, proposals, invoices, and other
          multi-page files. Page numbers help readers locate specific pages,
          while dates and document titles can make printed or shared copies
          easier to identify.
        </p>

        <p>
          Instead of manually placing text on every page, use the PDF header
          and footer workflow to keep repeated information consistent across
          the document.
        </p>
      </>
    ),
  },

  {
    title: 'Why Add a Header or Footer to a PDF?',
    content: (
      <>
        <p>
          Adding a header or footer can give a PDF a more consistent structure
          and make important information easier to find. A header can identify
          the document or section, while a footer can provide page numbers,
          dates, or other supporting information.
        </p>

        <p>
          For long documents, these repeated elements can improve navigation
          and make printed pages easier to recognize when pages are separated
          from the original file.
        </p>
      </>
    ),
  },
];

const HOW_TO_SCHEMA = {
  '@type': 'HowTo',
  name: 'How to Add Header and Footer to a PDF',
  description:
    'A simple guide for adding custom header and footer information to a PDF.',
  step: [
    {
      '@type': 'HowToStep',
      name: 'Upload your PDF',
      text: 'Upload the PDF document you want to edit.',
    },
    {
      '@type': 'HowToStep',
      name: 'Enter header or footer content',
      text: 'Enter the header or footer text you want to add to the PDF.',
    },
    {
      '@type': 'HowToStep',
      name: 'Configure the available options',
      text: 'Adjust the available header and footer settings for your document.',
    },
    {
      '@type': 'HowToStep',
      name: 'Apply the changes',
      text: 'Apply the header and footer settings to generate the updated PDF.',
    },
    {
      '@type': 'HowToStep',
      name: 'Download the PDF',
      text: 'Download the updated PDF to your device.',
    },
  ],
};

const FAQ_SCHEMA = {
  '@type': 'FAQPage',
  mainEntity: FAQS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: a,
    },
  })),
};

const BREADCRUMB_SCHEMA = {
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'PDF Tools',
      item: '/pdf-tools',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Add Header & Footer to PDF',
    },
  ],
};

const WEBPAGE_SCHEMA = {
  '@type': 'WebPage',
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  url: PAGE_PATH,
  dateModified: '2026-08-11',
  inLanguage: 'en',
  isPartOf: {
    '@type': 'WebSite',
    name: 'PDF Tools',
  },
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    WEBPAGE_SCHEMA,
    BREADCRUMB_SCHEMA,
    HOW_TO_SCHEMA,
    FAQ_SCHEMA,
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />
<PageThemeSync theme={THEME} />
      <main>
        {/* Primary tool section */}
        <section
          aria-labelledby="add-header-footer-title"
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
        >
          <div className="mb-7 text-center">
            <h1
              id="add-header-footer-title"
              className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: THEME.primary }}
            >
              Add Header &amp; Footer to PDF
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
              Add a custom header or footer to your PDF online. Insert document
              titles, page numbers, dates, and other useful information, then
              download your updated PDF.
            </p>
          </div>

          <ToolConverter
            slug="add-header-footer"
            toolOptions={[
              'header_text',
              'footer_text',
              'page_numbers',
              'date',
            ]}
            headline="Add Header & Footer to PDF Online"
            description="Add custom header and footer text to your PDF, including document information, page numbers, and dates when supported."
            icon="Type"
            accept=".pdf"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

  

        {/* How-to component */}
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
   <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="add-header-footer"
          theme={THEME}
        />
        {/* Features */}
        <Features
          features={FEATURES}
          theme={THEME}
        />

        {/* Additional search-intent content */}
        <section className="mx-auto max-w-[960px] px-5 py-10">
          <div className="prose prose-slate max-w-none">
            {SEO_SECTIONS.map((section) => (
              <section
                key={section.title}
                className="mb-10"
              >
                <h2 className="mb-4 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
                  {section.title}
                </h2>

                <div className="space-y-4 text-base leading-7 text-gray-700">
                  {section.content}
                </div>
              </section>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section
          aria-labelledby="pdf-header-footer-faq"
          className="mx-auto max-w-[960px] px-5 py-6"
        >
          <h2
            id="pdf-header-footer-faq"
            className="sr-only"
          >
            Frequently Asked Questions About Adding Header and Footer to PDF
          </h2>

          <FAQ_add_header_footer_to_pdf
            faqs={FAQS}
            theme={THEME}
          />
        </section>

        {/* Related internal tools */}
     

  
      </main>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />

      <SiteFooter theme={THEME} />
    </div>
  );
}