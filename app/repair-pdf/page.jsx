import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_repair_pdf } from '@/components/faq/Faqrepair-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/repair-pdf`;

export const metadata = {
  title: 'Repair PDF Online Free – Fix Corrupted & Damaged PDFs',
  description:
    'Repair PDF files online for free. Fix corrupted, damaged, or unreadable PDFs and recover as much readable content as possible.',
  keywords: [
    'repair pdf',
    'pdf repair tool',
    'pdf repair',
    'repair pdf online',
    'repair pdf file',
    'repair pdf document',
    'repair pdf damaged',
    'damaged pdf repair',
    'corrupted pdf repair',
    'fix corrupted pdf',
    'fix damaged pdf',
    'how to repair pdf',
    'how to repair pdf file',
    'how to repair a damaged pdf',
    'how to repair corrupted pdf file'
  ],
  alternates: {
    canonical: PAGE_URL
  },
  openGraph: {
    title: 'Repair PDF Online Free – Fix Corrupted & Damaged PDFs',
    description:
      'Repair damaged, corrupted, or unreadable PDF files online with a free PDF repair tool.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'Repair PDF Online Free – Fix Corrupted & Damaged PDFs',
    description:
      'Fix corrupted, damaged, and unreadable PDF files online with FreePDFConvert.'
  }
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA'
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your damaged, corrupted, or unreadable PDF file',
  'Let the PDF repair tool analyze and rebuild the document structure',
  'Download the repaired PDF and check the recovered content'
];

const FEATURES = [
  'Repairs Damaged PDF Files',
  'Helps Fix Corrupted PDF Documents',
  'Repairs Broken PDF Structure',
  'Recovers Readable Text & Graphics',
  'Works Online Without Installing Software',
  'Free PDF Repair Tool'
];



const RELATED = [
  'pdf-optimizer',
  'compress-pdf',
  'unlock-pdf',
  'merge-pdf'
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'FreePDFConvert PDF Repair Tool',
    url: PAGE_URL,
    description:
      'Free online tool for repairing damaged, corrupted, and unreadable PDF files.',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires a modern web browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    }
  },
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Repair a PDF File Online',
    description:
      'Learn how to repair a damaged or corrupted PDF file online.',
    totalTime: 'PT2M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Upload your PDF',
        text:
          'Upload the damaged, corrupted, or unreadable PDF file to the PDF repair tool.'
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Repair the PDF',
        text:
          'Allow the PDF repair tool to analyze the file and rebuild recoverable document structure.'
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Download the repaired PDF',
        text:
          'Download the repaired PDF and verify that the recovered document opens correctly.'
      }
    ]
  },
  {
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
  },
  {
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
        name: 'Repair PDF',
        item: PAGE_URL
      }
    ]
  }
];

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary tool section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="repair-pdf-heading"
        >
          <ToolConverter
            slug="repair-pdf"
            headline="Repair PDF Online – Fix Corrupted & Damaged PDFs"
            description="Repair damaged, corrupted, or unreadable PDF files online. Upload your PDF and download a repaired version when recoverable data is available."
            icon="Wrench"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>


        <HowTo steps={HOW_TO} theme={THEME} />
<ToolsGrid
          heading="Related PDF Tools"
          currentSlug="repair-pdf"
           theme={THEME}

        />
        <Features features={FEATURES} theme={THEME} />
                    <PageThemeSync theme={THEME} />

{/* SEO content */}
<section
  className="mx-auto w-full max-w-[960px] px-5 py-12 sm:px-6 sm:py-14 lg:px-8"
  aria-labelledby="pdf-repair-guide"
>
  <div className="prose prose-slate max-w-none prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base prose-li:leading-7">
    <h2
      id="pdf-repair-guide"
      className="mb-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Repair PDF Files Online
    </h2>

    <p>
      A damaged or corrupted PDF can fail to open, display blank pages, show
      missing content, or produce file errors. Our
      <strong> PDF repair tool </strong>
      helps analyze damaged PDF files and recover readable document data when
      enough valid information remains in the original file.
    </p>

    <p>
      Use this free online tool to{' '}
      <strong>repair PDF files</strong>, fix corrupted PDF documents, and
      recover PDFs that are no longer opening correctly. No desktop PDF
      software is required.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      How to Repair a Damaged PDF
    </h2>

    <p>
      If you need to know <strong>how to repair a PDF file</strong>, start by
      uploading the damaged document above. The repair process analyzes the PDF
      structure and attempts to rebuild recoverable information.
    </p>

    <h3 className="mb-3 mt-7 text-xl font-semibold leading-snug tracking-tight text-slate-900 sm:mt-8">
      1. Upload the damaged PDF
    </h3>

    <p>
      Select the PDF file that is corrupted, damaged, unreadable, or producing
      an error when you try to open it.
    </p>

    <h3 className="mb-3 mt-7 text-xl font-semibold leading-snug tracking-tight text-slate-900 sm:mt-8">
      2. Let the PDF repair tool process the file
    </h3>

    <p>
      The repair process examines the available PDF data and attempts to
      restore a usable document structure.
    </p>

    <h3 className="mb-3 mt-7 text-xl font-semibold leading-snug tracking-tight text-slate-900 sm:mt-8">
      3. Download and check the repaired PDF
    </h3>

    <p>
      After processing, download the repaired PDF and open it to verify that
      the recovered pages, text, and graphics are usable.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Repair Corrupted or Damaged PDF Documents
    </h2>

    <p>
      PDF corruption can happen because of incomplete downloads, interrupted
      file transfers, storage problems, software errors, or damaged document
      data. Depending on the condition of the original file, a PDF repair
      process may recover some or most of the readable content.
    </p>

    <p>
      If you are searching for a <strong>repair PDF online</strong> solution,
      you can try the repair tool above before installing PDF recovery software
      on your computer.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      What Can a PDF Repair Tool Fix?
    </h2>

    <ul>
      <li>Damaged PDF files</li>
      <li>Corrupted PDF documents</li>
      <li>PDF files that fail to open</li>
      <li>Broken PDF document structure</li>
      <li>Unreadable or partially readable PDF files</li>
      <li>PDF files with missing or damaged internal references</li>
    </ul>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      PDF Repair for Damaged Files
    </h2>

    <p>
      There is no guarantee that every corrupted PDF can be completely
      recovered. If important parts of the original file have been permanently
      lost, only the remaining valid data may be recoverable. For that reason,
      always keep an original backup of important documents.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Repair PDF Online Without Installing Software
    </h2>

    <p>
      FreePDFConvert lets you attempt PDF repair directly from your browser.
      This is useful when you need to{' '}
      <strong>repair a PDF document online</strong> without installing a
      desktop PDF application.
    </p>
  </div>
</section>

        <FAQ_repair_pdf faqs={FAQS} theme={THEME} />

        

      
      </main>

      <SiteFooter />
    </div>
  );
}