import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_highlight_pdf,FAQS } from '@/components/faq/Faqhighlight-pdf';
import { PageThemeSync } from '@/context/theme-context';

const SITE_NAME = 'https://freepdfconvert.io';
const PAGE_URL = '/highlight-pdf';

export const metadata = {
  title: 'Highlight PDF Online — Free PDF Highlighter',
  description:
    'Highlight text in PDF files online for free. Add colorful highlights, mark important passages, and download your highlighted PDF in seconds.',

  keywords: [
    'highlight pdf',
    'how do you highlight pdf',
    'how can you highlight pdf files',
    'how to highlight pdf',
    'highlight pdf document',
    'highlight pdf online',
    'how to highlight pdf in chrome',
    'how to highlight pdf on chrome',
    'how to change color highlight pdf',
    'how to highlight pdf on mac',
    'how to highlight pdf files',
    'pdf highlighter',
    'highlight text in pdf',
    'free pdf highlighter',
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    title: 'Highlight PDF Online — Free PDF Highlighter',
    description:
      'Highlight text in PDF files online for free. Mark important passages with colorful highlights and download your highlighted PDF.',
    type: 'website',
    url: PAGE_URL,
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Highlight PDF Online — Free PDF Highlighter',
    description:
      'Highlight text in PDF files online for free and download your highlighted document.',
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
  'Upload your PDF file to the free PDF highlighter.',
  'Select the highlight tool and choose a highlight color.',
  'Highlight the important text, sentences, or sections in your PDF.',
  'Download your highlighted PDF document.',
];

const FEATURES = [
  'Highlight important PDF text',
  'Multiple highlight colors',
  'Easy text selection and markup',
  'Works with PDF documents online',
  'Review and mark important passages',
  'Download your highlighted PDF',
];



const RELATED = [
  'annotate-pdf',
  'draw-on-pdf',
  'edit-pdf',
  'add-text-to-pdf',
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Highlight PDF Online',
    url: PAGE_URL,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires a modern web browser',
    description:
      'Free online PDF highlighter for highlighting important text and sections in PDF documents.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      'Highlight text in PDF',
      'Highlight PDF documents online',
      'Multiple highlight colors',
      'Mark important PDF sections',
      'Download highlighted PDF',
    ],
  },

  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Highlight a PDF',
    description:
      'Learn how to highlight text and important sections in a PDF online.',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Upload your PDF',
        text: 'Upload the PDF document you want to highlight.',
      },
      {
        '@type': 'HowToStep',
        name: 'Choose the highlight tool',
        text: 'Select the highlighter and choose your preferred highlight color.',
      },
      {
        '@type': 'HowToStep',
        name: 'Highlight the PDF',
        text: 'Select or mark the important text and sections in your PDF.',
      },
      {
        '@type': 'HowToStep',
        name: 'Download the highlighted PDF',
        text: 'Download your completed highlighted PDF document.',
      },
    ],
  },

  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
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
        item: '/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Highlight PDF',
        item: PAGE_URL,
      },
    ],
  },
];

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {/* Structured data */}
      {jsonLd.map((schema, index) => (
        <script
          key={`highlight-pdf-schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}

      <SiteHeader theme={THEME} />

      {/* Main PDF highlighting tool */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="highlight-pdf-heading"
        >
                    <PageThemeSync theme={THEME} />
          
          <ToolConverter
            slug="highlight-pdf"
             toolOptions={[
    'search_text',
    'pages',
    'color',

    'case_sensitive',
  ]}
            headline="Highlight PDF Online — Highlight Text in PDF"
            description="Highlight text in PDF files online for free. Mark important sentences, paragraphs, and sections with colorful highlights, then download your highlighted PDF."
            icon="Highlighter"
            accept=".pdf"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

        {/* Primary topical content */}
        <section
          className="mx-auto max-w-[960px] px-5 pb-12"
          aria-labelledby="about-highlight-pdf"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <h1
              id="about-highlight-pdf"
              className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl" style={{ color: THEME.primary }}
            >
              Highlight PDF Online
            </h1>

            <div className="mt-4 space-y-4 text-[16px] leading-7 text-slate-600">
              <p>
                <strong>Highlight PDF</strong> files online to make important
                information easier to find. Use the PDF highlighter to mark
                important text, sentences, paragraphs, and sections with
                different highlight colors.
              </p>

              <p>
                Whether you are reviewing a document, studying a PDF, checking
                a report, or preparing a file for review, you can highlight
                your PDF directly in your browser without installing desktop
                software.
              </p>

              <p>
                Upload your PDF, choose a highlight color, mark the content you
                need, and download the highlighted PDF document when you are
                finished.
              </p>
            </div>
          </div>
        </section>


        {/* How-to section targeting question searches */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="how-to-highlight-pdf"
        >
          <div className="mb-6">
            <h2
              id="how-to-highlight-pdf"
              className="text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}
            >
              How to Highlight a PDF
            </h2>

            <p className="mt-2 text-slate-600">
              Learn how to highlight PDF files quickly and easily online.
            </p>
          </div>

          <HowTo steps={HOW_TO} theme={THEME} />
        </section>
  <ToolsGrid
          heading="More PDF Tools"
          currentSlug="highlight-pdf"
          theme={THEME}
        />
        {/* Feature section */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="highlight-pdf-features"
        >
          <div className="mb-6">
            <h2
              id="highlight-pdf-features"
              className="text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}
            >
              PDF Highlighting Features
            </h2>

            <p className="mt-2 text-slate-600">
              Mark important information in your PDF with simple highlighting
              and document markup tools.
            </p>
          </div>

          <Features features={FEATURES} theme={THEME} />
        </section>

        {/* Question-focused supporting content */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="pdf-highlighting-help"
        >
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
            <h2
              id="pdf-highlighting-help"
              className="text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}
            >
              How Can I Highlight PDF Files?
            </h2>

            <div className="mt-5 space-y-5 text-[16px] leading-7 text-slate-600">
              <div>
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  How do you highlight PDF text?
                </h3>
                <p className="mt-1">
                  Upload the PDF, select the highlighter, choose a color, and
                  mark the text you want to emphasize. This makes important
                  information easier to review later.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  How can I highlight a PDF document online?
                </h3>
                <p className="mt-1">
                  An online PDF highlighter lets you work directly from your
                  browser. Upload the document, highlight the required content,
                  and download the finished PDF.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Can I highlight a PDF in Chrome or on Mac?
                </h3>
                <p className="mt-1">
                  Yes. You can open the tool in a supported browser such as
                  Chrome on a computer or Mac, upload your PDF, highlight the
                  content, and save the result.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Can I use different highlight colors?
                </h3>
                <p className="mt-1">
                  Yes. Different colors can help separate important points,
                  references, review items, and other information in a PDF.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="highlight-pdf-faq"
        >
          <div className="mb-6">
            <h2
              id="highlight-pdf-faq"
              className="text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}
            >
              Highlight PDF FAQs
            </h2>

            <p className="mt-2 text-slate-600">
              Answers to common questions about highlighting PDF files online.
            </p>
          </div>

          <FAQ_highlight_pdf faqs={FAQS} theme={THEME} />
        </section>

        {/* Related internal links */}
      

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}