import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_add_text_to_pdf,FAQS} from '@/components/faq/Faqadd-text-to-pdf';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://cryptonewstrend.com';
const PAGE_URL = `${SITE_URL}/add-text-to-pdf`;

export const metadata = {
  title: 'Add Text to PDF Online — Free PDF Text Editor',
  description:
    'Add text to PDF files online for free. Type text, add text boxes, notes, and labels to PDF documents, then download your edited PDF.',
  robots: {
    index: true,
    follow: true,
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

/*
 * Main keyword:
 *   add text to pdf
 *
 * Primary long-tail opportunities:
 *   how to add text to pdf
 *   how do i add text to pdf file
 *   how to add text to pdf file
 *   how to add text to pdf document
 *   how to add text in pdf online
 *
 * Supporting topical terms:
 *   add text box to pdf
 *   type text on pdf
 *   type text on pdf online
 *   add text to pdf document
 *   add text to pdf file
 */

const HOW_TO = [
  'Upload the PDF file you want to edit.',
  'Choose the text tool and click where you want to add text on the PDF page.',
  'Type your text and adjust the text box, font size, and position.',
  'Review the PDF and download the edited PDF file.',
];

const FEATURES = [
  'Add Text Directly to PDF Pages',
  'Add Text Boxes Anywhere',
  'Adjust Text Size and Position',
  'Add Notes, Labels, and Short Comments',
  'Edit Multiple PDF Pages',
  'Download the Updated PDF',
];


/*
 * Structured data.
 *
 * Keep this data consistent with the content that users can actually
 * see on the page. Do not add keywords or claims that are not visible
 * or supported by the tool.
 */
const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#webapplication`,
      name: 'Add Text to PDF',
      url: PAGE_URL,
      description:
        'Free online PDF text editor for adding text, text boxes, notes, and labels to PDF documents.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web Browser',
      browserRequirements: 'Requires a modern web browser with JavaScript enabled.',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Add text to PDF pages',
        'Add text boxes to PDF files',
        'Type text on PDF documents',
        'Position text on PDF pages',
        'Adjust text size',
        'Download edited PDF files',
      ],
    },

    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Add Text to PDF Online — Free PDF Text Editor',
      description:
        'Add text to PDF files online for free. Type text, add text boxes, notes, and labels to PDF documents, then download your edited PDF.',
      isPartOf: {
        '@id': `${SITE_URL}#website`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#webapplication`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
    },

    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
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
          name: 'Add Text to PDF',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Add Text to a PDF',
      description:
        'Learn how to add text to a PDF file online using the PDF text tool.',
      totalTime: 'PT2M',
      step: HOW_TO.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: [
          'Upload your PDF',
          'Choose the text tool',
          'Type and position your text',
          'Download the edited PDF',
        ][index],
        text: step,
      })),
    },

    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      {/* Structured data for search engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />

      <div className='bg-[#FDF0EC]'>
        <SiteHeader theme={THEME} />

        <main>
          {/* Primary tool / search-intent section */}
          <section
            aria-labelledby="add-text-to-pdf-heading"
            className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          >
            <div className="mb-6 text-center">
              <h1
                id="add-text-to-pdf-heading"
                className="text-3xl font-bold  tracking-tight" style={{ color: THEME?.primary  }}
              >
                Add Text to PDF Online
              </h1>

              <p className="mt-3 max-w-3xl text-base  leading-7 text-slate-600">
                Add text to PDF files online for free. Type text, place text
                boxes, add notes or labels, and download your edited PDF
                document.
              </p>
            </div>
<PageThemeSync theme={THEME} />
            <ToolConverter
              slug="add-text-to-pdf"
              toolOptions={[
                'text',
                'page',
                'x',
                'y',
                'font_size',
              ]}
              headline="Add Text to PDF"
              description="Type text directly onto PDF pages, add text boxes, position your text, and download the updated PDF."
              icon="Type"
              accept=".pdf"
              multiple={false}
              theme={THEME}
              formats={FORMATS}
            />
          </section>

          {/* Supporting semantic content */}
          <section
            aria-labelledby="pdf-text-editor-heading"
            className="mx-auto max-w-[960px] px-5 pb-12"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2
                id="pdf-text-editor-heading"
                className="text-2xl font-semibold tracking-tight" style={{ color: THEME.primary }}
              >
                Add Text to a PDF File
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                Need to type something into a PDF? Use the online PDF text
                editor to add text directly to a document. You can place a
                text box where you need it, enter your content, adjust its
                position, and download the finished PDF.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                This is useful for adding labels, short notes, form
                information, corrections, instructions, or other text to an
                existing PDF without recreating the entire document.
              </p>
            </div>
          </section>

   

          {/* Visible how-to section */}
          <section
            aria-labelledby="how-to-add-text-heading"
            className="mx-auto max-w-[960px] px-5"
          >
            <div className="mb-2">
              <h2
                id="how-to-add-text-heading"
                className="sr-only" style={{ color: THEME.primary }}
              >
                How to Add Text to a PDF
              </h2>
            </div>

            <HowTo
              steps={HOW_TO}
              theme={THEME}
            />
          </section>
  <ToolsGrid
            heading="Related PDF Tools"
            currentSlug="add-text-to-pdf"
            theme={THEME}
          />
          {/* Feature section */}
          <section
            aria-labelledby="pdf-text-features-heading"
            className="mx-auto max-w-[960px] px-5"
          >
            <div className="mb-2">
              <h2
                id="pdf-text-features-heading"
                className="sr-only" style={{ color: THEME.primary }}
              >
                PDF Text Editing Features
              </h2>
            </div>

            <Features
              features={FEATURES}
              theme={THEME}
            />
          </section>

          {/* Question / long-tail section */}
          <section
            aria-labelledby="pdf-text-questions-heading"
            className="mx-auto max-w-[960px] px-5 py-10"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2
                id="pdf-text-questions-heading"
                className="text-2xl font-semibold tracking-tight" style={{ color: THEME.primary }}
              >
                Questions About Adding Text to PDF Files
              </h2>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <article>
                  <h3 className="font-semibold" style={{ color: THEME.primary }}>
                    How do I add text to a PDF?
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Upload the PDF, select the text tool, click where you want
                    to type, enter your text, position it, and download the
                    edited PDF.
                  </p>
                </article>

                <article>
                  <h3 className="font-semibold" style={{ color: THEME.primary }}>
                    How do I add text to a PDF file?
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Open the PDF in the editor, add a text box to the required
                    page, type your content, and download the updated document.
                  </p>
                </article>

                <article>
                  <h3 className="font-semibold" style={{ color: THEME.primary }}>
                    Can I add a text box to a PDF?
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Yes. Add a text box anywhere on the PDF page and use it
                    for labels, notes, instructions, or other text.
                  </p>
                </article>

                <article>
                  <h3 className="font-semibold" style={{ color: THEME.primary }}>
                    Can I type text on a PDF online?
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Yes. You can type text on PDF pages directly from a modern
                    web browser without needing a desktop PDF editor.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <FAQ_add_text_to_pdf
            faqs={FAQS}
            theme={THEME}
          />

        

        </main>

        <SiteFooter theme={THEME}/>
      </div>
    </>
  );
}