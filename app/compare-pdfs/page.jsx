import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_compare_pdfs,FAQS } from '@/components/faq/Faqcompare-pdfs';
import { PageThemeSync } from '@/context/theme-context';

/*
|--------------------------------------------------------------------------
| SEO TARGET
|--------------------------------------------------------------------------
| Primary:
|   compare pdfs
|
| Secondary:
|   compare pdfs online
|   compare two pdfs
|   how to compare pdfs
|   how to compare two pdfs
|   compare pdfs for differences
|   compare pdfs online free
|   compare pdfs free
|
| Supporting:
|   can you compare pdfs
|   can you compare two pdfs
|   how to compare 2 pdfs
|   how to compare pdfs for differences
|   compare pdfs for changes
|   how to compare pdfs in adobe
|   how to compare two pdfs in adobe acrobat
|   compare pdfs in bluebeam
|   how to compare two pdfs using ai
|
| IMPORTANT:
| Do not add a <meta name="keywords"> tag.
| Google does not use meta keywords for ranking.
|--------------------------------------------------------------------------
*/

const PAGE_PATH = '/compare-pdfs';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/$/, '');

const PAGE_URL = SITE_URL ? `${SITE_URL}${PAGE_PATH}` : undefined;

export const metadata = {
  title: 'Compare PDFs Online Free — Compare Two PDF Files',

  description:
    'Compare two PDF files online to find text, layout, and version differences. Upload PDFs, review changes side by side, and compare document versions quickly.',

  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },

  openGraph: {
    title: 'Compare PDFs Online Free — Compare Two PDF Files',
    description:
      'Compare two PDF files online to find document differences, revisions, and changes. Review PDF versions quickly and easily.',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Compare PDFs Online Free — Compare Two PDF Files',
    description:
      'Compare two PDF files online and find text, layout, and version differences quickly.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload the original PDF and the revised PDF',
  'Start the PDF comparison to analyze both document versions',
  'Review the differences between the two PDF files',
  'Check the changed pages, text, formatting, and document content',
];

const FEATURES = [
  'Compare two PDF files side by side',
  'Find differences between PDF versions',
  'Review document revisions quickly',
  'Compare text and page content',
  'Useful for contracts, reports, forms, and revisions',
  'Free online PDF comparison workflow',
];


const RELATED = [
  'edit-pdf',
  'redact-pdf',
  'pdf-metadata-editor',
  'merge-pdf',
];

/*
|--------------------------------------------------------------------------
| JSON-LD
|--------------------------------------------------------------------------
| Uses accurate schema.org information.
|
| BreadcrumbList is only generated when NEXT_PUBLIC_SITE_URL exists,
| because Google expects absolute URLs in breadcrumb structured data.
|--------------------------------------------------------------------------
*/

const webPageSchema = {
  '@type': 'WebPage',
  '@id': PAGE_URL ? `${PAGE_URL}#webpage` : undefined,
  url: PAGE_URL,
  name: 'Compare PDFs Online Free — Compare Two PDF Files',
  headline: 'Compare PDFs Online Free — Compare Two PDF Files',
  description:
    'Online PDF comparison tool for comparing two PDF files and reviewing differences between document versions.',
  inLanguage: 'en',
  isPartOf: SITE_URL
    ? {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
      }
    : undefined,
  about: {
    '@type': 'Thing',
    name: 'PDF comparison',
  },
  mainEntity: {
    '@type': 'WebApplication',
    name: 'Compare PDFs',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web browser',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: 0,
      priceCurrency: 'USD',
    },
    featureList: [
      'Compare two PDF files',
      'Compare PDF versions',
      'Find differences between PDFs',
      'Review PDF document changes',
      'Online PDF comparison',
    ],
  },
  keywords: [
    'compare pdfs',
    'compare pdfs online',
    'compare two pdfs',
    'how to compare pdfs',
    'how to compare two pdfs',
    'compare pdfs for differences',
    'compare pdfs online free',
    'compare pdfs free',
    'compare pdfs for changes',
    'can you compare pdfs',
  ],
};

const breadcrumbSchema = SITE_URL
  ? {
      '@type': 'BreadcrumbList',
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
          name: 'Compare PDFs',
          item: PAGE_URL,
        },
      ],
    }
  : null;

const faqSchema = {
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    webPageSchema,
    ...(breadcrumbSchema ? [breadcrumbSchema] : []),
    faqSchema,
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      {/* ================================================================
          PRIMARY TOOL / MAIN SEARCH INTENT
          ================================================================ */}

      <main>
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <ToolConverter
            slug="compare-pdfs"
            headline="Compare PDFs Online Free"
            description="Compare two PDF files to find differences between document versions, including text, page content, and supported visual changes."
            icon="Eye"
            accept=".pdf"
            multiple={true}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

        {/* ================================================================
            SEO INTRO
            ================================================================ */}

        <section
          aria-labelledby="compare-pdfs-intro"
          className="mx-auto max-w-[960px] px-5 pb-12"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2
              id="compare-pdfs-intro"
              className="mb-4 text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}
            >
              Compare Two PDFs and Find the Differences
            </h2>

            <div className="space-y-4 text-[16px] leading-7 text-slate-600">
              <p>
                Need to compare PDFs to see what changed between two document
                versions? This online PDF comparison tool lets you upload an
                original PDF and a revised PDF so you can review the
                differences between them.
              </p>

              <p>
                Use it to compare two PDF files when reviewing contracts,
                reports, proposals, forms, manuals, academic documents, or
                other revised files. Instead of checking every page manually,
                compare the document versions in one place and focus on the
                changes that matter.
              </p>

              <p>
                If you are looking for a way to compare PDFs online, compare
                two PDFs for differences, or check whether a PDF was changed,
                upload both versions above to get started.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================
            SUPPORTED FORMAT
            ================================================================ */}


        {/* ================================================================
            HOW TO COMPARE TWO PDFS
            ================================================================ */}


        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
 <ToolsGrid
          heading="More PDF Tools"
          currentSlug="compare-pdfs"
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
        <section
          aria-labelledby="how-to-compare-pdfs"
          className="mx-auto max-w-[960px] px-5 pt-12"
        >
          <div className="mb-4">
            <h2
              id="how-to-compare-pdfs"
              className="text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}
            >
              How to Compare Two PDFs
            </h2>

            <p className="mt-2 text-slate-600">
              Compare two PDF versions in a few simple steps and review the
              differences between the original and revised document.
            </p>
          </div>
        </section>
        {/* ================================================================
            DIFFERENCES / SEARCH INTENT CONTENT
            ================================================================ */}

        <section
          aria-labelledby="compare-pdfs-differences"
          className="mx-auto max-w-[960px] px-5 py-12"
        >
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
            <h2
              id="compare-pdfs-differences"
              className="text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}
            >
              Compare PDFs for Differences and Changes
            </h2>

            <p className="mt-3 text-[16px] leading-7 text-slate-600">
              PDF comparison is useful whenever you have two versions of the
              same document and need to understand what changed. Compare the
              original and revised files to make document review faster and
              easier.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl bg-white p-5">
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Contract revisions
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Compare different versions of contracts, agreements, and
                  legal documents before approving a revision.
                </p>
              </div>

              <div className="rounded-xl bg-white p-5">
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Reports and proposals
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Check updated reports, proposals, presentations, and business
                  documents for changes.
                </p>
              </div>

              <div className="rounded-xl bg-white p-5">
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Forms and applications
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Review updated forms and application documents when you need
                  to verify changes between versions.
                </p>
              </div>

              <div className="rounded-xl bg-white p-5" style={{ color: THEME.primary }}>
                <h3 className="font-semibold text-slate-900">
                  Academic and technical documents
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Compare revised papers, manuals, specifications, and other
                  multi-page PDF documents.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            FEATURES
            ================================================================ */}

        <Features
          features={FEATURES}
          theme={THEME}
        />

        {/* ================================================================
            SUPPORTING QUESTION INTENT
            ================================================================ */}

        <section
          aria-labelledby="pdf-comparison-guide"
          className="mx-auto max-w-[960px] px-5 py-12"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <h2
              id="pdf-comparison-guide"
              className="text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}
            >
              How Does PDF Comparison Work?
            </h2>

            <div className="mt-5 space-y-5 text-[16px] leading-7 text-slate-600">
              <div>
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Compare the original and revised PDF
                </h3>
                <p className="mt-1">
                  Start with the earlier version of the document and the newer
                  version you want to review. Keeping the two versions together
                  makes it easier to identify changes.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Review differences between PDF versions
                </h3>
                <p className="mt-1">
                  PDF comparison helps you identify changes between the two
                  files so you can review the document without manually opening
                  and checking every page separately.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Compare PDFs without desktop software
                </h3>
                <p className="mt-1">
                  If you simply need to compare two PDF files, an online
                  workflow can be more convenient than opening a desktop PDF
                  application. Upload both documents and begin the comparison
                  directly from your browser.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            FAQ
            ================================================================ */}

        <section
          aria-labelledby="compare-pdfs-faq"
          className="mx-auto max-w-[960px] px-5"
        >
          <div className="mb-4">
            <h2
              id="compare-pdfs-faq"
              className="text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}
            >
              Compare PDFs — Frequently Asked Questions
            </h2>

            <p className="mt-2 text-slate-600">
              Answers to common questions about comparing two PDF files,
              finding document differences, and reviewing PDF revisions.
            </p>
          </div>
        </section>

        <FAQ_compare_pdfs
          faqs={FAQS}
          theme={THEME}
        />

        {/* ================================================================
            RELATED TOOLS
            ================================================================ */}

       

      </main>

      {/* ================================================================
          STRUCTURED DATA
          ================================================================ */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <SiteFooter theme={THEME}/>
    </div>
  );
}