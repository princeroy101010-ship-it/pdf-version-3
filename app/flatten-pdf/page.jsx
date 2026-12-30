import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_flatten_pdf } from '@/components/faq/Faqflatten-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/flatten-pdf`;

export const metadata = {
  title: 'Flatten PDF Online Free – Make PDF Uneditable | FreePDFConvert',
  description:
    'Flatten PDF online for free. Make PDF forms, annotations, and layers static and non-interactive. Upload your PDF and download a flattened file in seconds.',
  alternates: {
    canonical: PAGE_URL,
  },
  keywords: [
    'flatten pdf',
    'flatten pdf online',
    'flatten pdf document',
    'how to flatten pdf',
    'how to flatten a pdf',
    'flatten pdf online free',
    'flatten pdf files',
    'flatten a pdf',
    'pdf flattening',
    'what does flatten pdf mean',
    'flatten pdf meaning',
    'how to flatten pdf in adobe',
    'how to flatten pdf in acrobat',
    'should i flatten pdf for printing',
  ],
  openGraph: {
    title: 'Flatten PDF Online Free – Make PDF Uneditable',
    description:
      'Flatten PDF files online for free. Make form fields, annotations, and other interactive PDF elements static.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Flatten PDF Online Free',
    description:
      'Flatten PDF files online for free and make interactive elements static.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA'
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your PDF document with forms, annotations, or other interactive elements.',
  'Review your PDF and choose the Flatten PDF option.',
  'Download your flattened PDF with the selected elements merged into the page content.'
];

const FEATURES = [
  'Flatten PDF Online',
  'Make Form Fields Static',
  'Flatten Annotations',
  'Preserve PDF Page Layout',
  'Fast Browser-Based Processing',
  'Free PDF Flattening Tool'
];



const RELATED = [
  'fill-pdf-form',
  'sign-pdf',
  'protect-pdf',
  'compress-pdf',
  'merge-pdf',
  'split-pdf'
];

/*
 * JSON-LD
 *
 * Important:
 * - Do not add fake ratings/review counts.
 * - Do not claim that flattening makes a PDF impossible to edit.
 * - FAQ schema is useful for semantic understanding even though Google
 *   currently shows FAQ rich results only in limited circumstances.
 */

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${PAGE_URL}#webapplication`,
    name: 'FreePDFConvert Flatten PDF',
    url: PAGE_URL,
    description:
      'Free online tool to flatten PDF forms, annotations, and supported interactive elements into static PDF page content.',
    applicationCategory: 'UtilitiesApplication',
    applicationSubCategory: 'PDF Tool',
    operatingSystem: 'Any',
    browserRequirements: 'Requires a modern web browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    },
    featureList: [
      'Flatten PDF online',
      'Flatten PDF forms',
      'Flatten PDF annotations',
      'Create a static PDF',
      'Free PDF flattening'
    ]
  },

  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: 'Flatten PDF Online Free',
    description:
      'Flatten PDF online for free and convert supported interactive PDF elements into static page content.',
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: 'FreePDFConvert'
    },
    mainEntity: {
      '@id': `${PAGE_URL}#webapplication`
    }
  },

  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${PAGE_URL}#breadcrumb`,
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
        name: 'PDF Tools',
        item: `${SITE_URL}/`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Flatten PDF',
        item: PAGE_URL
      }
    ]
  },

  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${PAGE_URL}#howto`,
    name: 'How to Flatten a PDF Online',
    description:
      'Learn how to flatten a PDF online using FreePDFConvert.',
    totalTime: 'PT2M',
    tool: [
      {
        '@type': 'HowToTool',
        name: 'Web browser'
      }
    ],
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Upload your PDF',
        text: 'Upload the PDF document you want to flatten.'
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Flatten the PDF',
        text: 'Choose the Flatten PDF option to convert supported interactive elements into static page content.'
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Download the flattened PDF',
        text: 'Download the newly flattened PDF document.'
      }
    ]
  },

  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${PAGE_URL}#faq`,
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a
      }
    }))
  }
];

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {/* Structured data */}
      {jsonLd.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema)
          }}
        />
      ))}

      <SiteHeader theme={THEME} />

      {/* Primary tool section */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="flatten-pdf-heading"
        >
                    <PageThemeSync theme={THEME} />
          
          <ToolConverter
            slug="flatten-pdf"
            headline="Flatten PDF Online"
            description="Flatten PDF forms, annotations, and supported interactive elements into static page content. Free and easy to use."
            icon="Layers"
            accept=".pdf"
            multiple={false}
            theme={THEME}
          />
        </section>

     

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
<ToolsGrid
          heading="Related PDF Tools"
          currentSlug="flatten-pdf"
          theme={THEME}
        />
        <Features
          features={FEATURES}
          theme={THEME}
        />

        {/* SEO content */}
        <article className="mx-auto max-w-[960px] px-5 py-12">
          <section aria-labelledby="flatten-pdf-online">
            <h2
              id="flatten-pdf-online"
              className="text-2xl font-bold mb-4" style={{ color: THEME.primary }}
            >
              Flatten PDF Online for Free
            </h2>

            <p className="mb-5 leading-7">
              Use this free <strong>flatten PDF</strong> tool to convert
              supported interactive PDF elements into static page content.
              PDF flattening is useful when you want form fields,
              annotations, and similar elements to appear as part of the
              document instead of remaining separately interactive.
            </p>

            <p className="mb-5 leading-7">
              You can <strong>flatten a PDF online</strong> without installing
              desktop software. Upload your PDF, flatten the document, and
              download the resulting file when processing is complete.
            </p>
          </section>

          <section
            aria-labelledby="what-does-flatten-pdf-mean"
            className="mt-10"
          >
            <h2
              id="what-does-flatten-pdf-mean"
              className="text-2xl font-bold mb-4" style={{ color: THEME.primary }}
            >
              What Does Flatten PDF Mean?
            </h2>

            <p className="mb-5 leading-7">
              <strong>Flattening a PDF</strong> means converting supported
              interactive elements into static content on the PDF pages.
              For example, a fillable form field can become part of the
              visible page rather than remaining an editable form control.
            </p>

            <p className="mb-5 leading-7">
              The term <strong>flatten PDF</strong> is commonly used when
              preparing completed forms, annotations, or other PDF content
              for sharing, archiving, printing, or submission.
            </p>
          </section>

          <section
            aria-labelledby="how-to-flatten-pdf"
            className="mt-10"
          >
            <h2
              id="how-to-flatten-pdf"
              className="text-2xl font-bold mb-4" style={{ color: THEME.primary }}
            >
              How to Flatten a PDF
            </h2>

            <ol className="list-decimal pl-6 space-y-3 leading-7">
              <li>
                <strong>Upload your PDF</strong> to the flatten PDF tool.
              </li>
              <li>
                <strong>Start the flattening process</strong> to convert
                supported interactive elements into static content.
              </li>
              <li>
                <strong>Download your flattened PDF</strong> and use it for
                sharing, printing, or submission.
              </li>
            </ol>
          </section>

          <section
            aria-labelledby="why-flatten-pdf"
            className="mt-10"
          >
            <h2
              id="why-flatten-pdf"
              className="text-2xl font-bold mb-4" style={{ color: THEME.primary }}
            >
              Why Flatten a PDF?
            </h2>

            <p className="mb-5 leading-7">
              PDF flattening can be useful when a document contains completed
              form fields or annotations that should no longer behave as
              separate interactive elements.
            </p>

            <ul className="list-disc pl-6 space-y-2 leading-7">
              <li>Prepare completed PDF forms for submission.</li>
              <li>Preserve the visible appearance of supported annotations.</li>
              <li>Create a more static version of an interactive document.</li>
              <li>Prepare PDF documents for printing or archiving.</li>
              <li>Share a PDF without requiring recipients to fill the original form fields.</li>
            </ul>
          </section>

          <section
            aria-labelledby="flatten-pdf-printing"
            className="mt-10"
          >
            <h2
              id="flatten-pdf-printing"
              className="text-2xl font-bold mb-4" style={{ color: THEME.primary }}
            >
              Should I Flatten a PDF for Printing?
            </h2>

            <p className="leading-7">
              Flattening can be useful before printing when you want supported
              form fields and annotations to become part of the page content.
              It can also help when sending a completed PDF to another person
              or system that should receive the displayed document rather than
              an interactive form.
            </p>
          </section>

          <section
            aria-labelledby="flatten-pdf-adobe"
            className="mt-10"
          >
            <h2
              id="flatten-pdf-adobe"
              className="text-2xl font-bold mb-4" style={{ color: THEME.primary }}
            >
              How to Flatten a PDF in Adobe Acrobat
            </h2>

            <p className="mb-5 leading-7">
              Adobe Acrobat includes workflows for flattening PDF form fields
              and annotations. However, you do not need Adobe Acrobat simply
              to create a flattened PDF. This online tool provides a
              browser-based alternative for supported PDF elements.
            </p>

            <p className="leading-7">
              If your goal is simply to{' '}
              <strong>flatten a PDF online</strong>, upload your document above
              and create a flattened copy without installing additional PDF
              software.
            </p>
          </section>

          <section
            aria-labelledby="flatten-pdf-vs-editable"
            className="mt-10"
          >
            <h2
              id="flatten-pdf-vs-editable" 
              className="text-2xl font-bold mb-4" style={{ color: THEME.primary }}
            >
              Flattened PDF vs. Editable PDF
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr>
                    <th className="border p-3">Feature</th>
                    <th className="border p-3">Interactive PDF</th>
                    <th className="border p-3">Flattened PDF</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-3">Fillable form fields</td>
                    <td className="border p-3">Interactive</td>
                    <td className="border p-3">Static content</td>
                  </tr>
                  <tr>
                    <td className="border p-3">Supported annotations</td>
                    <td className="border p-3">Separate elements</td>
                    <td className="border p-3">Static page content</td>
                  </tr>
                  <tr>
                    <td className="border p-3">Form completion</td>
                    <td className="border p-3">Can be interactive</td>
                    <td className="border p-3">No longer interactive</td>
                  </tr>
                  <tr>
                    <td className="border p-3">Printing/submission</td>
                    <td className="border p-3">May remain interactive</td>
                    <td className="border p-3">Useful for static output</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </article>

        <FAQ_flatten_pdf
          faqs={FAQS}
          theme={THEME}
        />

        

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}