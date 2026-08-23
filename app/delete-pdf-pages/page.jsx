import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_delete_pdf } from '@/components/faq/Faqdelete-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const PAGE_URL = 'https://freepdfconvert.io/delete-pdf-pages';

export const metadata = {
  title: 'Delete Pages from PDF Online Free | Remove PDF Pages',
  description:
    'Delete pages from PDF files online for free. Remove unwanted pages from a PDF document, select pages visually, and download the updated PDF instantly.',
  keywords: [
    'delete pages from pdf',
    'delete pages from pdf document',
    'how to delete pages from pdf',
    'delete page from pdf',
    'delete pages from pdf free',
    'remove pages from pdf',
    'delete pages from pdf online',
    'delete pdf pages',
    'how to delete a page from pdf',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Delete Pages from PDF Online Free | Remove PDF Pages',
    description:
      'Delete pages from PDF files online for free. Remove unwanted pages from a PDF document and download the updated file.',
    siteName: 'FreePDFConvert',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delete Pages from PDF Online Free | Remove PDF Pages',
    description:
      'Delete unwanted pages from a PDF document online for free.',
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
  'Upload your PDF document.',
  'Select the pages you want to remove using the page thumbnails.',
  'Review your selected pages and delete them from the PDF.',
  'Download the updated PDF without the unwanted pages.',
];

const FEATURES = [
  'Visual PDF Page Selection',
  'Delete Multiple PDF Pages',
  'Remove Unwanted Pages Quickly',
  'Preserves Remaining PDF Pages',
  'No Watermark Added',
  'Works Online in Your Browser',
];



const RELATED = [
  'extract-pdf-pages',
  'split-pdf',
  'reorder-pdf-pages',
  'rotate-pdf',
];

const FAQ_SCHEMA = FAQS.map((faq) => ({
  '@type': 'Question',
  name: faq.q,
  acceptedAnswer: {
    '@type': 'Answer',
    text: faq.a,
  },
}));

const WEBPAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: 'Delete Pages from PDF Online Free | Remove PDF Pages',
  description:
    'Delete pages from PDF files online for free. Remove unwanted pages from a PDF document and download the updated PDF.',
  isPartOf: {
    '@type': 'WebSite',
    '@id': 'https://freepdfconvert.io/#website',
    name: 'FreePDFConvert',
    url: 'https://freepdfconvert.io/',
  },
  inLanguage: 'en-US',
};

const SOFTWARE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'FreePDFConvert Delete Pages from PDF',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'PDF Editor',
  operatingSystem: 'Web',
  url: PAGE_URL,
  description:
    'Online PDF tool for deleting unwanted pages from PDF documents.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

const HOWTO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Delete Pages from a PDF',
  description:
    'Remove unwanted pages from a PDF document online with FreePDFConvert.',
  totalTime: 'PT2M',
  step: HOW_TO.map((step, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: step,
    text: step,
  })),
};

const FAQPAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_SCHEMA,
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      {/* Primary PDF page deletion tool */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="delete-pdf-pages-heading"
        >
          <ToolConverter
            slug="delete-pdf-pages"
            toolOptions={['pages']}
            headline="Delete Pages from PDF"
            description="Remove unwanted pages from your PDF document online. Select the pages you want to delete and download your updated PDF."
            icon="Trash2"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

     

    

        <HowTo steps={HOW_TO} theme={THEME} />
  <ToolsGrid
          heading="More Free PDF Tools"
          currentSlug="delete-pdf-pages"
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
        <Features features={FEATURES} theme={THEME} />
{/* Main SEO content */}
<section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="prose prose-slate max-w-none">

    <h1
      id="delete-pdf-pages-heading"
      className="text-3xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Delete Pages from PDF Online Free
    </h1>

    <p className="mt-4 text-base leading-7 text-slate-600">
      Need to <strong>delete pages from a PDF</strong>? FreePDFConvert makes
      it easy to remove unwanted pages from a PDF document online. Upload your
      PDF, select the pages you no longer need, delete them, and download the
      updated file.
    </p>

    <p className="mt-4 text-base leading-7 text-slate-600">
      Whether you need to remove a blank page, an incorrect page, or several
      unwanted pages, you can edit the PDF without installing desktop software.
    </p>

    <h2
      className="mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      How to Delete Pages from a PDF
    </h2>

    <ol className="mt-4 space-y-2 pl-6 text-base leading-7 text-slate-600">
      <li>Upload your PDF document.</li>
      <li>Select the unwanted pages from the page thumbnails.</li>
      <li>Remove the selected pages from the PDF.</li>
      <li>Download the updated PDF.</li>
    </ol>

    <h2
      className="mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Remove Unwanted Pages from a PDF
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      Sometimes a PDF contains pages you do not need before you share, print,
      upload, or archive the document. Instead of recreating the file, use the
      page selector above to remove only the pages you want to delete.
    </p>

    <h2
      className="mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Delete a Single Page or Multiple PDF Pages
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      You can remove one page or select multiple unwanted pages before
      processing the document. This is useful for removing blank pages,
      duplicate pages, outdated information, or pages that should not be
      included in the final PDF.
    </p>

    <h2
      className="mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Delete Pages from PDF Online on Mac or Windows
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      FreePDFConvert works directly in a modern web browser, so you can delete
      pages from a PDF on Mac or Windows without installing a separate PDF
      editor. Upload the document, select the pages, and download the updated
      PDF.
    </p>

    <h2
      className="mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Delete Pages from PDF Free
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      You can use this online PDF page deletion tool to remove unwanted pages
      without purchasing desktop PDF editing software. The tool is designed
      for a quick workflow: upload, select, delete, and download.
    </p>

    <h2
      className="mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Why Delete Pages Instead of Recreating the PDF?
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      Removing unwanted pages is usually faster than rebuilding a PDF from the
      original files. It can help when you have a finished PDF but need to
      remove a few pages before sending it to a customer, submitting it
      online, or storing the final version.
    </p>

  

   

  </div>
</section>
        <FAQ_delete_pdf faqs={FAQS} theme={THEME} />

      

      </main>

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(WEBPAGE_SCHEMA),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SOFTWARE_SCHEMA),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(HOWTO_SCHEMA),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQPAGE_SCHEMA),
        }}
      />

      <SiteFooter theme={THEME} />
    </div>
  );
}