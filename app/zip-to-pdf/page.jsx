import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import {HowTo} from '@/components/how-to';
import {Features} from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_zip_to_pdf,FAQS } from '@/components/faq/Faqzip-to-pdf';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL='https://freepdfconvert.io'
const PAGE_URL = `${SITE_URL}/zip-to-pdf`;

export const metadata = {
  title: 'ZIP to PDF Converter — Convert ZIP to PDF Online Free',
  description:
    'Convert ZIP to PDF online for free. Upload a ZIP file, extract its supported files, and create PDF documents quickly without installing software.',
  keywords: [
    'zip to pdf',
    'convert zip to pdf',
    'zip to pdf converter',
    'how to convert zip to pdf',
    'zip to pdf converter free',
    'zip to pdf online',
    'convert zip to pdf free',
    'zip to pdf converter online',
    'zip to pdf converter online free',
    'how to convert a zip file to pdf',
    'how to turn a zip file into a pdf',
    'how to change zip file to pdf',
    'how to turn zip file into pdf',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'ZIP to PDF Converter — Convert ZIP to PDF Online Free',
    description:
      'Convert ZIP files to PDF online for free. Upload a ZIP archive and turn its supported files into PDF documents.',
    url: PAGE_URL,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZIP to PDF Converter — Convert ZIP to PDF Online Free',
    description:
      'Convert ZIP files to PDF online for free with a simple browser-based converter.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['ZIP'];

const HOW_TO = [
  'Upload your ZIP file to the ZIP to PDF converter',
  'Choose the available PDF output option',
  'Start the conversion and download your PDF files',
];

const FEATURES = [
  'Convert ZIP files to PDF online',
  'Extract supported files from ZIP archives',
  'Create individual or combined PDF output',
  'Simple browser-based PDF conversion',
  'Fast ZIP archive processing',
  'Free online ZIP to PDF converter',
];



const RELATED = [
  'pdf-to-zip',
  'compress-pdf',
  'merge-pdf',
  'batch-pdf-converter',
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'ZIP to PDF Converter — Convert ZIP to PDF Online Free',
      description:
        'Convert ZIP files to PDF online for free. Upload a ZIP archive and convert supported files into PDF documents.',
      isPartOf: {
        '@id': `${SITE_URL}#website`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#software`,
      },
      inLanguage: 'en',
    },

    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      name: 'ZIP to PDF Converter',
      description:
        'Online tool for converting supported files inside ZIP archives into PDF documents.',
      url: PAGE_URL,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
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
          name: 'ZIP to PDF',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Convert ZIP to PDF',
      description:
        'Learn how to convert a ZIP file to PDF online using the ZIP to PDF converter.',
      totalTime: 'PT2M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload your ZIP file',
          text: 'Upload the ZIP archive you want to convert to PDF.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Process the ZIP archive',
          text: 'Let the converter extract the supported files inside the ZIP archive.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Convert to PDF',
          text: 'Choose the available PDF output option and start the conversion.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Download the PDF',
          text: 'Download the resulting PDF files after conversion is complete.',
        },
      ],
    },

    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <SiteHeader theme={THEME} />

      {/* Primary conversion section */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="zip-to-pdf-title"
        >
          <ToolConverter
            slug="zip-to-pdf"
            headline="ZIP to PDF Converter"
            description="Convert ZIP to PDF online for free. Upload a ZIP file and convert supported files inside the archive into PDF documents."
            icon="Layers"
            accept=".zip"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

        {/* Search-intent introduction */}
      
                    <PageThemeSync theme={THEME} />

        <HowTo steps={HOW_TO} theme={THEME} />
   <ToolsGrid
          heading="More PDF & File Conversion Tools"
          currentSlug="zip-to-pdf"
          theme={THEME}
        />
        <Features features={FEATURES} theme={THEME} />

        {/* Additional long-tail search intent */}
        <section className="mx-auto max-w-[960px] px-5 py-12">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
            <h2 className="mb-5 text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
              ZIP to PDF Conversion Questions
            </h2>

            <div className="space-y-5 text-slate-600">
              <div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  How do I turn a ZIP file into a PDF?
                </h3>
                <p className="leading-7">
                  Upload the ZIP archive to the converter, process the files
                  inside it, and download the resulting PDF output.
                </p>
              </div>

              <div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  How do I change a ZIP file to PDF?
                </h3>
                <p className="leading-7">
                  Use the ZIP to PDF converter above. Select your ZIP archive
                  and follow the conversion steps to create PDF output.
                </p>
              </div>

              <div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900" style={{ color: THEME.primary }}>
                  Can I convert ZIP to PDF online?
                </h3>
                <p className="leading-7">
                  Yes. This page provides an online ZIP to PDF conversion
                  workflow directly in your browser.
                </p>
              </div>
            </div>
          </div>
        </section>
<section className="mx-auto w-full max-w-[960px] px-5 pb-12">
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
    <h1
      id="zip-to-pdf-title"
      className="mb-4 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl" style={{ color: THEME.primary }}
    >
      ZIP to PDF Converter
    </h1>

    <p className="mb-4 text-base leading-7 text-slate-600">
      Need to convert ZIP to PDF? Use this online ZIP to PDF converter
      to process supported files inside a ZIP archive and create PDF
      documents without manually extracting and converting each file
      one by one.
    </p>

    <p className="text-base leading-7 text-slate-600">
      Whether you need to{" "}
      <strong className="font-semibold text-slate-900">
        convert a ZIP file to PDF
      </strong>
      , turn a ZIP archive into PDF documents, or use a{" "}
      <strong className="font-semibold text-slate-900">
        ZIP to PDF converter online
      </strong>
      , the process is simple: upload your ZIP file, process the archive,
      and download the available PDF output.
    </p>
  </div>
</section>


{/* Main question-focused content */}
<section className="mx-auto w-full max-w-[960px] px-5 pb-12">
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

    {/* How to Convert */}
    <div>
      <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl" style={{ color: THEME.primary }}>
        How to Convert ZIP to PDF
      </h2>

      <p className="mb-6 text-base leading-7 text-slate-600">
        If you are searching for{" "}
        <strong className="font-semibold text-slate-900">
          how to convert ZIP to PDF
        </strong>{" "}
        or{" "}
        <strong className="font-semibold text-slate-900">
          how to convert a ZIP file to PDF
        </strong>
        , you can complete the process directly with the converter above.
      </p>

      <ol className="mb-6 space-y-3">
        <li className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
            1
          </span>

          <span className="pt-0.5 text-base leading-6 text-slate-700">
            Upload your ZIP file.
          </span>
        </li>

        <li className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
            2
          </span>

          <span className="pt-0.5 text-base leading-6 text-slate-700">
            Allow the ZIP archive to be processed.
          </span>
        </li>

        <li className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
            3
          </span>

          <span className="pt-0.5 text-base leading-6 text-slate-700">
            Choose the available PDF conversion option.
          </span>
        </li>

        <li className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
            4
          </span>

          <span className="pt-0.5 text-base leading-6 text-slate-700">
            Download the converted PDF output.
          </span>
        </li>
      </ol>

      <p className="text-base leading-7 text-slate-600">
        This approach saves time when a ZIP archive contains multiple
        supported files that need to be converted to PDF.
      </p>
    </div>


    {/* Convert ZIP to PDF Online */}
    <div className="mt-12 border-t border-slate-200 pt-10">
      <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl" style={{ color: THEME.primary }}>
        Convert ZIP to PDF Online
      </h2>

      <p className="text-base leading-7 text-slate-600">
        A ZIP file is an archive that can contain multiple files and
        folders. A ZIP to PDF converter extracts supported files from
        the archive and prepares them as PDF documents. This is useful
        when you need PDF files for viewing, printing, sharing, or
        document workflows.
      </p>
    </div>


    {/* Free Online */}
    <div className="mt-12 border-t border-slate-200 pt-10">
      <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl" style={{ color: THEME.primary }}>
        ZIP to PDF Converter Free Online
      </h2>

      <p className="text-base leading-7 text-slate-600">
        You can use this{" "}
        <strong className="font-semibold text-slate-900">
          ZIP to PDF converter free online
        </strong>{" "}
        without installing separate desktop software. Upload the
        archive from your browser and let the conversion process handle
        the supported files inside it.
      </p>
    </div>


    {/* Can You Convert */}
    <div className="mt-12 border-t border-slate-200 pt-10">
      <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl" style={{ color: THEME.primary }}>
        Can You Convert a ZIP File to PDF?
      </h2>

      <p className="text-base leading-7 text-slate-600">
        Yes. A ZIP archive can contain files that are suitable for PDF
        conversion. Instead of manually extracting and converting each
        supported file, a ZIP to PDF converter can streamline the
        workflow by processing the archive in one place.
      </p>
    </div>

  </div>
</section>
        <FAQ_zip_to_pdf faqs={FAQS} theme={THEME} />

     

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}