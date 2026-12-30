import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_annotate_pdf,FAQS } from '@/components/faq/Faqannotate-pdf';
import { PageThemeSync } from '@/context/theme-context';

export const metadata = {
  title: 'Annotate PDF Online Free — Add Notes, Comments & Markup',
  description:
    'Annotate PDF files online for free. Add notes, comments, highlights, text markup, drawings, and stamps to PDF documents without installing software.',
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1
  },
  openGraph: {
    title: 'Annotate PDF Online Free — Add Notes, Comments & Markup',
    description:
      'Free online PDF annotator for adding notes, comments, highlights, drawings, text markup, and stamps to PDF documents.',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Annotate PDF Online Free — Add Notes, Comments & Markup',
    description:
      'Annotate PDF files online for free with notes, comments, highlights, drawings, and stamps.'
  }
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA'
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload the PDF document you want to annotate.',
  'Choose the annotation tool you need, such as notes, text, highlights, drawings, or stamps.',
  'Add your comments or markup to the PDF and review the annotated pages.',
  'Download the annotated PDF when you are finished.'
];

const FEATURES = [
  'Add PDF Notes and Comments',
  'Highlight, Underline, and Strike Through Text',
  'Draw and Add Text Markup to PDF Pages',
  'Add Review and Approval Stamps',
  'Free Online PDF Annotation',
  'Works in Modern Desktop and Mobile Browsers'
];



const RELATED = [
  'edit-pdf',
  'highlight-pdf',
  'add-text-to-pdf',
  'draw-on-pdf'
];

/*
 * Structured data
 *
 * The structured data describes the actual page and the visible
 * FAQ content. It does not attempt to stuff every keyword variation
 * into schema markup.
 */
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': '#webapplication',
      name: 'Annotate PDF',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'PDF Annotation Tool',
      operatingSystem: 'Windows, macOS, Linux, Android, iOS',
      browserRequirements: 'Requires a modern web browser',
      description:
        'Online PDF annotation tool for adding notes, comments, highlights, drawings, text markup, and stamps to PDF documents.',
      featureList: [
        'Annotate PDF documents',
        'Add PDF notes and comments',
        'Highlight PDF content',
        'Underline and strike through PDF text',
        'Draw on PDF pages',
        'Add text markup',
        'Add PDF stamps'
      ],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': '#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: '/'
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PDF Tools',
          item: '/pdf-tools'
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Annotate PDF'
        }
      ]
    },
    {
      '@type': 'FAQPage',
      '@id': '#faq',
      mainEntity: FAQS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: a
        }
      }))
    }
  ]
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData)
        }}
      />
<PageThemeSync theme={THEME} />
      <SiteHeader theme={THEME} />

      <main>
        {/* Primary tool section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="annotate-pdf-heading"
        >
          <ToolConverter
            slug="annotate-pdf"
            headline="Annotate PDF Online Free"
            description="Use this free online PDF annotator to add notes, comments, highlights, text markup, drawings, and stamps to your PDF documents."
            icon="Edit3"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
            toolOptions={['text', 'page', 'x', 'y', 'font_size']}
          />
        </section>

        {/* Supported file format */}
    

        {/* SEO content / topical explanation */}
      

        {/* Process */}
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
    <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="annotate-pdf"
          theme={THEME}
        />
        {/* Features */}
        <Features
          features={FEATURES}
          theme={THEME}
        />

        {/* FAQ */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="annotate-pdf-faq-heading"
        >
       
<section className="mx-auto w-full max-w-[960px] px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
  <div className="prose prose-slate max-w-none prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base prose-li:leading-7">
    <h1
      id="annotate-pdf-heading"
      className="mb-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
      style={{ color: THEME.primary }}
    >
      Annotate PDF Online Free
    </h1>

    <p>
      Need to <strong>annotate a PDF</strong> without installing
      software? Use this online PDF annotator to add notes, comments,
      highlights, drawings, text markup, and stamps directly to your
      PDF document.
    </p>

    <p>
      Whether you are reviewing a business document, marking up a
      school assignment, adding comments to a contract, or preparing
      a document for approval, you can annotate PDF files directly
      from your browser.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      How to Annotate a PDF
    </h2>

    <p>
      To <strong>annotate a PDF</strong>, upload your document above,
      select the annotation feature you need, make your changes, and
      download the finished PDF.
    </p>

    <ol>
      <li>Upload the PDF you want to annotate.</li>
      <li>
        Choose notes, comments, highlights, text markup, drawing, or
        stamps.
      </li>
      <li>
        Review your annotations and make any necessary adjustments.
      </li>
      <li>
        Download your annotated PDF document.
      </li>
    </ol>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      What Is PDF Annotation?
    </h2>

    <p>
      <strong>PDF annotation</strong> is the process of adding
      comments, notes, highlights, underlines, strikeouts, drawings,
      or other markup to a PDF. Annotations are useful for document
      review, collaboration, studying, proofreading, approvals, and
      feedback.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Free PDF Annotator for Notes, Comments and Markup
    </h2>

    <p>
      This <strong>free PDF annotator</strong> is designed for common
      document-review tasks. You can add useful markup to a PDF while
      keeping the workflow simple and browser-based.
    </p>

    <ul>
      <li>Add notes and comments to PDF pages.</li>
      <li>Highlight important PDF content.</li>
      <li>Underline or strike through text.</li>
      <li>Add text and drawing markup.</li>
      <li>Use stamps for document review and approval.</li>
      <li>Download the annotated PDF after editing.</li>
    </ul>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Annotate PDF Online on Mac, Windows, iPad and Chrome
    </h2>

    <p>
      You can use a modern browser to annotate PDF documents on
      supported devices, including Mac and Windows computers and
      supported mobile or tablet browsers. This makes it useful when
      you need to annotate a PDF online without installing a separate
      application.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      When Should You Annotate a PDF?
    </h2>

    <p>
      PDF annotation is useful when you need to review or explain
      information inside a document. Common examples include:
    </p>

    <ul>
      <li>Reviewing contracts and business documents</li>
      <li>Adding comments for colleagues or clients</li>
      <li>Highlighting important information</li>
      <li>Proofreading documents</li>
      <li>Studying and marking educational PDFs</li>
      <li>Adding approval or review stamps</li>
      <li>Marking up documents before signing</li>
    </ul>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Annotate PDF Without Installing Software
    </h2>

    <p>
      If you only need to add comments, notes, highlights, or markup,
      a browser-based PDF annotation workflow can be more convenient
      than installing a desktop PDF application. Upload your document,
      make the required annotations, and download the result when you
      are done.
    </p>
  </div>
</section>
          <FAQ_annotate_pdf
            faqs={FAQS}
            theme={THEME}
          />
        </section>

        {/* Related internal tools */}
    

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}