import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_pda_converter,FAQS } from '@/components/faq/Faqpdf-a-converter';
import { PageThemeSync } from '@/context/theme-context';

export const metadata = {
  title: 'PDF/A Converter – Convert PDF to PDF/A Online',
  description:
    'Use our free PDF/A converter to convert PDF to PDF/A online. Convert PDF to PDF/A-1b, PDF/A-2b, or PDF/A-3b for long-term document archiving.',
  robots: {
    index: true,
    follow: true,
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF', 'PDF/A'];

const HOW_TO = [
  'Upload your PDF file to the PDF/A converter.',
  'Choose the PDF/A conformance level, such as PDF/A-1b, PDF/A-2b, or PDF/A-3b.',
  'Convert the PDF and download your PDF/A file for long-term archiving.',
];

const FEATURES = [
  'Convert PDF to PDF/A online',
  'PDF/A-1b, PDF/A-2b & PDF/A-3b options',
  'Preserve document content for archiving',
  'Font and document-resource checks',
  'Fast browser-based PDF conversion',
  'Free online PDF/A conversion',
];



const RELATED = [
  'merge-pdf',
  'compress-pdf',
  'pdf-metadata-editor',
  'print-ready-pdf',
];

const SITE_URL='https://freepdfconvert.io'
const PAGE_URL = `${SITE_URL}/pdf-a-converter`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'PDF/A Converter – Convert PDF to PDF/A Online',
      description:
        'Free online PDF/A converter for converting PDF documents to PDF/A archival format.',
      inLanguage: 'en',
      isPartOf: {
        '@id': `${SITE_URL}#website`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
    },

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#application`,
      name: 'PDF/A Converter',
      url: PAGE_URL,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web',
      description:
        'Online PDF/A converter for converting PDF documents to PDF/A archival format.',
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
          name: 'PDF/A Converter',
          item: PAGE_URL,
        },
      ],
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
    <div className='bg-[#FDF0EC]'>
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <SiteHeader theme={THEME} />

      {/* Main PDF/A converter */}
      <main>
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <ToolConverter
            slug="pdf-a-converter"
            toolOptions={['pdfa_level']}
            headline="PDF/A Converter – Convert PDF to PDF/A Online"
            description="Convert PDF to PDF/A online for long-term document archiving. Choose PDF/A-1b, PDF/A-2b, or PDF/A-3b and download your converted file."
            icon="FileCheck"
            accept=".pdf"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

       
          <PageThemeSync theme={THEME} />


        <HowTo steps={HOW_TO} theme={THEME} />

        <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="pdf-a-converter"
          theme={THEME}
        />

        <Features features={FEATURES} theme={THEME} />


{/* SEO-focused introductory content */}
<section className="mx-auto max-w-[960px] px-5 pb-10">
  <div className="max-w-none">
    <h2 className="mb-4 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      PDF/A Converter for Online PDF to PDF/A Conversion
    </h2>

    <p className="mb-6 text-base leading-7">
      Convert PDF to PDF/A online with this free PDF/A converter.
      Upload a standard PDF document, choose the required PDF/A
      conformance level, and download a document prepared for
      long-term digital archiving.
    </p>

    <p className="mb-8 text-base leading-7">
      A PDF/A converter is useful when documents need to remain
      accessible and reliably rendered for long-term storage. PDF/A
      places additional requirements on document resources and
      embedded information compared with ordinary PDF files.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      How to Convert PDF to PDF/A
    </h2>

    <p className="mb-6 text-base leading-7">
      If you are looking for how to convert PDF to PDF/A, the process
      is simple: upload your PDF, select a supported PDF/A level, run
      the conversion, and download the resulting PDF/A document.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight" style={{ color: THEME.primary }}>
      1. Upload your PDF
    </h3>

    <p className="mb-6 text-base leading-7">
      Select the PDF document you want to convert to the PDF/A
      archival format.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight" style={{ color: THEME.primary }}>
      2. Choose the PDF/A format
    </h3>

    <p className="mb-6 text-base leading-7">
      Select the PDF/A conformance level that matches your archival,
      business, legal, or organizational requirements.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight" style={{ color: THEME.primary }}>
      3. Convert PDF to PDF/A
    </h3>

    <p className="mb-6 text-base leading-7">
      Start the conversion and allow the PDF/A converter to process
      the document.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight" style={{ color: THEME.primary }}>
      4. Download your PDF/A file
    </h3>

    <p className="mb-8 text-base leading-7">
      Download the converted PDF/A document and use it for long-term
      digital document storage or archival workflows.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      PDF/A-1b, PDF/A-2b and PDF/A-3b
    </h2>

    <p className="mb-6 text-base leading-7">
      Different PDF/A conformance levels are designed for different
      archival requirements. PDF/A-1b is commonly associated with
      basic visual preservation, while PDF/A-2b supports a newer PDF
      specification. PDF/A-3b can be useful when archival workflows
      require associated files.
    </p>

    <p className="mb-8 text-base leading-7">
      Always select the PDF/A level required by your organization,
      archive, government agency, or document-management workflow.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Why Convert PDF to PDF/A?
    </h2>

    <ul className="list-disc space-y-2 pl-6 text-base leading-7">
      <li>Prepare documents for long-term digital archiving.</li>
      <li>Improve consistency for future document rendering.</li>
      <li>Use an archival-focused PDF standard.</li>
      <li>Prepare documents for institutional storage workflows.</li>
      <li>Convert ordinary PDF files into a PDF/A-compatible format.</li>
    </ul>
  </div>
</section>
        <FAQ_pda_converter faqs={FAQS} theme={THEME} />

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}