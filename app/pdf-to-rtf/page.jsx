import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_pdf_to_rtf } from '@/components/faq/Faqpdf-to-rtf';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

export const metadata = {
  title: 'PDF to RTF Converter – Convert PDF to RTF Online Free',

  description:
    'Convert PDF to RTF online for free. Change PDF files to editable RTF format while preserving text formatting, fonts and paragraphs.',

  alternates: {
    canonical: 'https://freepdfconvert.io/pdf-to-rtf',
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: 'PDF to RTF Converter – Convert PDF to RTF Online Free',
    description:
      'Convert PDF files to RTF online for free. Change PDF documents into editable Rich Text Format files.',
    url: 'https://freepdfconvert.io/pdf-to-rtf',
    siteName: 'FreePDFConvert',
    type: 'website',
  },

  twitter: {
    card: 'summary',
    title: 'PDF to RTF Converter – Convert PDF to RTF Online Free',
    description:
      'Convert PDF to RTF online for free with FreePDFConvert.',
    creator: '@freepdfconvert',
  },
};

const THEME = {
  primary: '#2B579A',
  light: '#EFF4FB'
};

const FORMATS = ['PDF', 'RTF'];

const HOW_TO = [
  'Upload your PDF file',
  'Click Convert to RTF',
  'Download your converted RTF document'
];

const FEATURES = [
  'Convert PDF to editable RTF format',
  'Preserve text formatting and paragraph structure',
  'Support for common PDF documents',
  'Fast online PDF to RTF conversion'
];



const RELATED = [
  'rtf-to-pdf',
  'pdf-to-word',
  'pdf-to-txt',
  'word-to-pdf'
];

/*
 * Structured data
 *
 * Important:
 * Do not add fake ratings, review counts or other claims here.
 * The structured data should describe what is actually visible/true
 * on the page.
 */

const SOFTWARE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'PDF to RTF Converter',
  url: 'https://freepdfconvert.io/pdf-to-rtf',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires a modern web browser',
  description:
    'Online PDF to RTF converter for converting PDF documents into Rich Text Format files.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD'
  },
  publisher: {
    '@type': 'Organization',
    name: 'FreePDFConvert',
    url: 'https://freepdfconvert.io'
  }
};

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://freepdfconvert.io/'
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'PDF to RTF Converter',
      item: 'https://freepdfconvert.io/pdf-to-rtf'
    }
  ]
};

const HOWTO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to convert PDF to RTF',
  description:
    'Learn how to convert a PDF document to RTF format online.',
  totalTime: 'PT2M',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Upload your PDF file',
      text: 'Select and upload the PDF document you want to convert to RTF.'
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Convert PDF to RTF',
      text: 'Start the PDF to RTF conversion.'
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Download the RTF file',
      text: 'Download the converted Rich Text Format document.'
    }
  ]
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a
    }
  }))
};

const STRUCTURED_DATA = [
  SOFTWARE_SCHEMA,
  BREADCRUMB_SCHEMA,
  HOWTO_SCHEMA,
  FAQ_SCHEMA
];

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {STRUCTURED_DATA.map((schema, index) => (
        <script
          key={`structured-data-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema)
          }}
        />
      ))}

      <SiteHeader theme={THEME} />

      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-to-rtf-heading"
        >
          <ToolConverter
            slug="pdf-to-rtf"
            headline="PDF to RTF Converter"
            description="Convert PDF files to RTF online and download an editable Rich Text Format document."
            icon="FileText"
            accept=".pdf,application/pdf"
            multiple={false}
            format={FORMATS}
            theme={THEME}
          />
        </section>

        <section className="mx-auto max-w-[960px] px-5 pb-10">
          <h1
            id="pdf-to-rtf-heading"
            className="text-2xl font-semibold"style={{ color: THEME.primary }}
          >
            PDF to RTF Converter
          </h1>

          <p className="mt-3 leading-7">
            Convert PDF to RTF online with FreePDFConvert. Use this free
            PDF to RTF converter to change a PDF document into Rich Text
            Format for editing in compatible word-processing applications.
          </p>

          <p className="mt-3 leading-7">
            Upload your PDF, convert it to RTF, and download the resulting
            document in just a few steps.
          </p>
        </section>

      

        <section className="mx-auto max-w-[960px] px-5 py-10">
          <h2 className="text-2xl font-semibold" style={{ color: THEME.primary }}>
            How to Convert PDF to RTF
          </h2>

          <p className="mt-3 leading-7">
            Converting PDF to RTF is simple. Upload your PDF document,
            start the conversion, and download the converted RTF file.
          </p>

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>

                    <PageThemeSync theme={THEME} />

  <ToolsGrid
            heading="Related Tools"
            currentSlug="pdf-to-rtf"
            theme={THEME}
          />
        <section className="mx-auto max-w-[960px] px-5 py-10">
          <h2 className="text-2xl font-semibold" style={{ color: THEME.primary }}>
            PDF to RTF Converter Features
          </h2>

          <Features
            features={FEATURES}
            theme={THEME}
          />
        </section>

        <section className="mx-auto max-w-[960px] px-5 py-10">
          <h2 className="text-2xl font-semibold" style={{ color: THEME.primary }}>
            PDF to RTF Converter FAQ
          </h2>

          <FAQ_pdf_to_rtf
            faqs={FAQS}
            theme={THEME}
          />
        </section>


      </main>

      <SiteFooter theme={THEME} />
    </div>
  );
}