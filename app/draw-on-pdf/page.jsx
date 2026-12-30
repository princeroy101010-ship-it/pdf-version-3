import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_draw_on_pdf,FAQS } from '@/components/faq/Faqdraw_on_pdf';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://freepdfconvert.io';

const PAGE_URL = `${SITE_URL}/draw-on-pdf`;

export const metadata = {
  title: 'Draw on PDF Online Free — Draw & Annotate PDF Files',

  description:
    'Draw on PDF files online for free. Add freehand drawings, lines, arrows, shapes, and annotations to PDF documents, then download your edited file.',

  alternates: {
    canonical: '/draw-on-pdf',
  },

  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },

  openGraph: {
    title: 'Draw on PDF Online Free — Draw & Annotate PDF Files',
    description:
      'Draw on PDF documents online with freehand drawing, lines, arrows, shapes, and annotations. Upload a PDF, draw on it, and download your file.',
    url: PAGE_URL,
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Draw on PDF Online Free — Draw & Annotate PDF Files',
    description:
      'Draw on PDF files online with freehand drawing, lines, arrows, shapes, and annotations.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload the PDF document you want to draw on.',
  'Choose the pen, line, arrow, or shape tool.',
  'Draw directly on the PDF pages and adjust your markings.',
  'Download the PDF with your drawings and annotations.',
];

const FEATURES = [
  'Freehand Drawing on PDF',
  'Lines, Arrows & Shapes',
  'Adjustable Stroke & Drawing Controls',
  'Draw on PDF Documents Online',
];



const RELATED = [
  'highlight-pdf',
  'annotate-pdf',
  'edit-pdf',
  'add-text-to-pdf',
];

const FAQ_SCHEMA = FAQS.map((faq) => ({
  '@type': 'Question',
  name: faq.q,
  acceptedAnswer: {
    '@type': 'Answer',
    text: faq.a,
  },
}));

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Draw on PDF Online Free',
      description:
        'Draw on PDF files online with freehand drawing, lines, arrows, shapes, and annotations.',
      isPartOf: {
        '@id': `${SITE_URL}#website`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#tool`,
      },
    },

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#tool`,
      name: 'Draw on PDF',
      url: PAGE_URL,
      description:
        'Online PDF drawing tool for adding freehand drawings, lines, arrows, and shapes to PDF documents.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires a modern web browser with JavaScript enabled.',
    },

    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Draw on PDF',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQ_SCHEMA,
    },
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD),
        }}
      />

      <SiteHeader theme={THEME} />

      {/* Main tool */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="draw-on-pdf-title"
        >
          <ToolConverter
            slug="draw-on-pdf"
            headline="Draw on PDF Online Free"
            description="Draw directly on PDF files with freehand strokes, lines, arrows, and shapes. Upload a PDF, mark it up online, and download your completed document."
            icon="Edit3"
            accept=".pdf"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

        {/* Introductory SEO content */}
        <section className="mx-auto max-w-[960px] px-5 pb-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <h1
              id="draw-on-pdf-title"
              className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl" style={{ color: THEME.primary }}
            >
              Draw on PDF Files Online
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Need to draw on a PDF document? Use this online PDF drawing tool
              to add freehand marks, lines, arrows, and shapes directly to your
              PDF. You can draw on PDF files online without installing desktop
              software, making it useful for documents, forms, diagrams,
              reviews, and quick PDF markup.
            </p>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Whether you want to draw on PDF documents, mark an important
              section, add an arrow, or sketch a quick idea, upload your PDF
              and start drawing directly on the page.
            </p>
          </div>
        </section>



        <HowTo steps={HOW_TO} theme={THEME} />

      <FAQ_draw_on_pdf faqs={FAQS} theme={THEME} />

    

        <Features features={FEATURES} theme={THEME} />

        {/* Question-focused content */}
        <section className="mx-auto max-w-[960px] px-5 py-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
              How Can I Draw on a PDF?
            </h2>

            <p className="mt-3 text-base leading-7 text-slate-600">
              The easiest way to draw on a PDF is to upload the document to an
              online PDF drawing tool. Select the pen, line, arrow, or shape
              tool, draw directly on the PDF page, and download the finished
              document.
            </p>

            <h3 className="mt-8 text-xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
              How to Draw on PDF Files
            </h3>

            <p className="mt-3 text-base leading-7 text-slate-600">
              You can draw on PDF files for document review, visual notes,
              diagrams, instructions, forms, and annotations. Start with your
              PDF, choose the appropriate drawing tool, place your markings,
              then save the document.
            </p>

            <h3 className="mt-8 text-xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
              Draw on PDF Online on Mac or iPad
            </h3>

            <p className="mt-3 text-base leading-7 text-slate-600">
              If you need to draw on a PDF on Mac or iPad, you can use the
              browser-based editor. On supported touchscreen devices, drawing
              can also be done with touch or a stylus.
            </p>
          </div>
        </section>
    {/* Drawing use cases / topical coverage */}
        <section className="mx-auto max-w-[960px] px-5 pb-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
              Draw on PDF Documents with Lines, Arrows & Shapes
            </h2>

            <p className="mt-3 text-base leading-7 text-slate-600">
              Mark up your PDF exactly where you need to. You can use
              freehand drawing for sketches and notes, straight lines for
              separating content, arrows for pointing to important information,
              and shapes for highlighting areas of a document.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-5">
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Freehand drawing
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Draw directly on PDF pages using freehand strokes for notes,
                  sketches, signatures, or visual markup.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-5">
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Lines and arrows
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Add lines and arrows to point out information, connect
                  sections, or explain a document.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-5">
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Shapes and markup
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Use geometric shapes to mark areas of a PDF document during
                  review, editing, or collaboration.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-5">
                <h3 className="font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Online PDF drawing
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Draw on PDF files online from a supported browser without
                  installing additional PDF editing software.
                </p>
              </div>
            </div>
          </div>
        </section>
      

        <ToolsGrid
          heading="More PDF Tools"
          currentSlug="draw-on-pdf"
          theme={THEME}
        />
          <PageThemeSync theme={THEME} />

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}