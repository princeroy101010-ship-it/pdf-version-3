import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_remove_watermark,FAQS } from '@/components/faq/Faqremove-watermark';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://cryptonewstrend.com';
const PAGE_URL = `${SITE_URL}/remove-watermark`;

export const metadata = {
  title: 'Remove Watermark from PDF Online Free',
  description:
    'Remove watermark from PDF online with our free PDF watermark remover. Clean text watermarks, draft stamps, and background overlays from PDF files.',

  openGraph: {
    title: 'Remove Watermark from PDF Online Free',
    description:
      'Remove watermark from PDF online with a free PDF watermark remover. Clean text watermarks, stamps, and background overlays.',
    url: PAGE_URL,
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Remove Watermark from PDF Online Free',
    description:
      'Remove watermark from PDF online with a free PDF watermark remover.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

/*
 * Primary SEO target:
 * remove watermark from pdf
 *
 * Secondary targets:
 * remove watermark from pdf free
 * remove watermark from pdf online
 * how to remove watermark from pdf
 * how to remove a watermark from a pdf
 * how to remove a watermark from a pdf document
 * how do I remove a watermark from a pdf
 * how to remove watermarks from a pdf
 * pdf watermark remover
 */

const HOW_TO = [
  'Upload the PDF file that contains the watermark.',
  'Select or detect the watermark you want to remove.',
  'Review the PDF and remove the watermark from the selected pages.',
  'Download your clean PDF without the unwanted watermark.',
];

const FEATURES = [
  'Remove text watermarks from PDF pages',
  'Clean draft and confidential stamps',
  'Remove background watermark overlays',
  'Preserve the main PDF page content',
  'Works as an online PDF watermark remover',
  'Fast PDF cleanup without desktop software',
];


const RELATED = [
  'add-watermark',
  'edit-pdf',
  'redact-pdf',
  'compress-pdf',
];

const HOW_TO_SCHEMA = {
  '@type': 'HowTo',
  name: 'How to Remove a Watermark from a PDF',
  description:
    'Learn how to remove a watermark from a PDF online using a PDF watermark remover.',
  totalTime: 'PT2M',
  step: HOW_TO.map((text, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: [
      'Upload your PDF',
      'Select the watermark',
      'Process the PDF',
      'Download the clean PDF',
    ][index],
    text,
    url: PAGE_URL,
  })),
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
      name: 'Home',
      item: SITE_URL,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Remove Watermark from PDF',
      item: PAGE_URL,
    },
  ],
};

const SOFTWARE_SCHEMA = {
  '@type': 'SoftwareApplication',
  name: 'Remove Watermark from PDF',
  description:
    'Online PDF watermark remover for removing supported text watermarks, stamps, and background overlays from PDF documents.',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  url: PAGE_URL,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    SOFTWARE_SCHEMA,
    HOW_TO_SCHEMA,
    FAQ_SCHEMA,
    BREADCRUMB_SCHEMA,
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {/* JSON-LD: SoftwareApplication + HowTo + FAQPage + BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary search intent / tool section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="remove-watermark-title"
        >
          <div className="mb-7 text-center">
            <h1
              id="remove-watermark-title"
              className="text-3xl font-bold tracking-tight md:text-4xl" style={{ color: THEME?.primary  }}
            >
              Remove Watermark from PDF Online
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-gray-600">
              Remove watermark from PDF files online with our free PDF
              watermark remover. Clean supported text watermarks, draft
              stamps, confidential labels, and background overlays from your
              PDF documents.
            </p>
          </div>

          <ToolConverter
            slug="remove-watermark"
            headline="Remove Watermark from PDF"
            description="Remove supported text watermarks, stamps, and background overlays from your PDF document."
            icon="Trash2"
            accept=".pdf"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

        {/* Search-intent content */}
        <section className="mx-auto max-w-[960px] px-5 pb-10">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
            <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
              How to Remove Watermark from a PDF
            </h2>

            <p className="mt-4 leading-7 text-gray-700">
              Need to remove a watermark from a PDF document? Our online PDF
              watermark remover lets you upload a PDF, select or detect a
              supported watermark, process the document, and download a clean
              PDF. It is designed for common text watermarks, stamps, and
              background overlays.
            </p>

            <p className="mt-4 leading-7 text-gray-700">
              If you are looking for how to remove watermark from PDF online,
              you can complete the process directly in your browser without
              installing desktop PDF software. Upload your document, remove
              the supported watermark, review the result, and download your
              cleaned PDF.
            </p>

            <h3 className="mt-7 text-xl font-semibold" style={{ color: THEME.primary }}>
              Remove Watermark from PDF Free
            </h3>

            <p className="mt-3 leading-7 text-gray-700">
              You can use this online PDF watermark remover to clean supported
              watermarks from PDF files for free. The tool is useful when you
              need to remove unwanted draft labels, confidential stamps,
              repeated background text, or similar watermark elements.
            </p>
          </div>
        </section>

                      <PageThemeSync theme={THEME} />
  

        <HowTo steps={HOW_TO} theme={THEME} />
  <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="remove-watermark"
          theme={THEME}
        />
        {/* Additional question-focused SEO content */}
        <section className="mx-auto max-w-[960px] px-5 py-10">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-xl font-bold" style={{ color: THEME.primary }}>
                Remove PDF Watermark Online
              </h2>

              <p className="mt-3 leading-7 text-gray-700">
                An online PDF watermark remover can be useful when you need to
                clean a document quickly without installing additional PDF
                software. Upload your file, remove the supported watermark,
                and download the processed PDF.
              </p>
            </article>

            <article className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-xl font-bold" style={{ color: THEME.primary }}>
                How Do I Remove a Watermark from a PDF?
              </h2>

              <p className="mt-3 leading-7 text-gray-700">
                Start by uploading your PDF above. Select or detect the
                watermark, process the document, and then download the clean
                PDF. Always check the final document because watermark
                removal depends on how the original PDF was created.
              </p>
            </article>
          </div>
        </section>

        <Features features={FEATURES} theme={THEME} />

        <section className="mx-auto max-w-[960px] px-5 py-10">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
            <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
              PDF Watermark Remover for Text and Stamps
            </h2>

            <p className="mt-4 leading-7 text-gray-700">
              Use the tool to work with supported PDF watermark elements such
              as repeated background text, draft stamps, and confidential
              labels. The goal is to remove the unwanted watermark while
              keeping the main document content intact.
            </p>

            <p className="mt-4 leading-7 text-gray-700">
              For the best result, review the processed PDF before sharing or
              publishing it. Some watermarks are embedded directly into page
              content and may require different processing depending on the
              structure of the original PDF.
            </p>
          </div>
        </section>

        <FAQ_remove_watermark faqs={FAQS} theme={THEME} />

      

    
      </main>

      <SiteFooter theme={THEME} />
    </div>
  );
}