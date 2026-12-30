import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_pdf_to_zip,FAQS } from '@/components/faq/Faqpdf-to-zip';
import { PageThemeSync } from '@/context/theme-context';

export const metadata = {
  title: 'PDF to ZIP Converter — Convert PDF to ZIP Online Free',

  description:
    'Convert PDF to ZIP online free. Upload one or more PDF files and create a ZIP archive for easy sharing, storage, and download—no software required.',

  keywords: [
    'pdf to zip',
    'pdf to zip file',
    'pdf to zip converter',
    'convert pdf to zip',
    'convert pdf to zip file',
    'how to convert pdf to zip file',
    'how to convert a pdf to zip file',
    'how to zip a pdf file',
    'how to zip a pdf',
    'compress pdf to zip',
    'compress pdf to zip file',
    'pdf to zip file converter',
    'pdf to zip free',
    'pdf to zip file free',
    'convert pdf to zip file free',
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: 'PDF to ZIP Converter — Convert PDF to ZIP Online Free',
    description:
      'Convert PDF files to a ZIP archive online. Upload one or more PDFs, create a ZIP file, and download it for easy sharing and storage.',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'PDF to ZIP Converter — Convert PDF to ZIP Online Free',
    description:
      'Convert one or more PDF files into a ZIP archive online for easy sharing, storage, and downloading.',
  },

  alternates: {
    canonical: '/pdf-to-zip',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF', 'ZIP'];

const HOW_TO = [
  'Select one or more PDF files from your device.',
  'Create a ZIP archive containing your selected PDF files.',
  'Download the ZIP file and share or store it as needed.',
];

const FEATURES = [
  'Convert multiple PDF files to one ZIP archive',
  'Preserve your original PDF files inside the ZIP',
  'Simple drag-and-drop PDF file selection',
  'Fast ZIP archive creation',
  'Works online without installing desktop software',
  'Free PDF to ZIP conversion',
];


const RELATED = [
  'compress-pdf',
  'zip-to-pdf',
  'merge-pdf',
  'edit-pdf',
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': '/pdf-to-zip#webpage',
      name: 'PDF to ZIP Converter — Convert PDF to ZIP Online Free',
      description:
        'Convert one or more PDF files into a ZIP archive online for easy sharing, storage, and downloading.',
      url: '/pdf-to-zip',
      inLanguage: 'en',
      isPartOf: {
        '@type': 'WebSite',
        name: 'PDF Tools',
      },
    },

    {
      '@type': 'WebApplication',
      '@id': '/pdf-to-zip#application',
      name: 'PDF to ZIP Converter',
      description:
        'Online tool for packaging one or more PDF files into a ZIP archive.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web Browser',
      browserRequirements: 'Requires a modern web browser with JavaScript enabled.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'PDF to ZIP conversion',
        'Multiple PDF files',
        'ZIP archive creation',
        'Online file processing',
      ],
    },

    {
      '@type': 'BreadcrumbList',
      '@id': '/pdf-to-zip#breadcrumb',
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
          name: 'PDF to ZIP',
          item: '/pdf-to-zip',
        },
      ],
    },

    {
      '@type': 'FAQPage',
      '@id': '/pdf-to-zip#faq',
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
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD),
        }}
      />

      <SiteHeader theme={THEME} />

      {/* Primary tool section */}
      <main className='bg-[#FDF0EC]'>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-to-zip-heading"
        >
          <ToolConverter
            slug="pdf-to-zip"
            headline="PDF to ZIP Converter"
            description="Convert PDF to ZIP online. Upload one or more PDF files and create a single ZIP archive for easy sharing, storage, and downloading."
            icon="Layers"
            accept=".pdf"
            multiple={true}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

      
                    <PageThemeSync theme={THEME} />


        <HowTo steps={HOW_TO} theme={THEME} />
 <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="pdf-to-zip"
          theme={THEME}
        />
         <Features features={FEATURES} theme={THEME} />
  {/* Search-intent supporting content */}
        <section className="mx-auto max-w-[960px] px-5 pb-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h1
              id="pdf-to-zip-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl" style={{ color: THEME.primary }}
            >
              PDF to ZIP — Convert PDF to ZIP File Online
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Need to turn a PDF into a ZIP file? This free PDF to ZIP
              converter lets you package one or multiple PDF documents into a
              single ZIP archive. It is useful when you need to send several
              PDF files together, organize documents for storage, or download a
              group of PDFs as one file.
            </p>

            <p className="mt-4 text-base leading-7 text-slate-600">
              To convert PDF to ZIP, simply select your PDF files, create the
              archive, and download the resulting .zip file. Your PDFs stay
              together inside the archive, making them easier to share and
              manage.
            </p>
          </div>
        </section>
    
        <section className="mx-auto max-w-[960px] px-5 py-12">
          <div className="grid gap-8 md:grid-cols-2">
            <article>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
                How to Convert PDF to ZIP File
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                If you are looking for how to convert PDF to ZIP file, the
                process is simple. Select the PDF document or documents you
                want to package, create the ZIP archive, and download it.
              </p>

              <ol className="mt-5 space-y-3 text-slate-700">
                <li>
                  <strong>1. Select your PDFs:</strong> Choose one or more PDF
                  files from your device.
                </li>

                <li>
                  <strong>2. Create the ZIP:</strong> Start the PDF to ZIP
                  conversion to package the selected documents.
                </li>

                <li>
                  <strong>3. Download the archive:</strong> Save the generated
                  ZIP file to your device.
                </li>
              </ol>
            </article>

            <article>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900"style={{ color: THEME.primary }} >
                Why Convert PDF to ZIP?
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                A ZIP archive is useful when you have several PDF files that
                need to be shared or stored together. Instead of sending
                multiple PDF attachments separately, you can package them into
                one downloadable ZIP file.
              </p>

              <ul className="mt-5 space-y-3 text-slate-700">
                <li>• Combine multiple PDFs into one ZIP archive.</li>
                <li>• Make document sharing more convenient.</li>
                <li>• Keep related PDF files together.</li>
                <li>• Download and transfer multiple documents as one file.</li>
              </ul>
            </article>
          </div>
        </section>

       

        {/* Important semantic clarification */}
        <section className="mx-auto max-w-[960px] px-5 py-12">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
              PDF to ZIP vs. Compressing a PDF
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Converting a PDF to ZIP is primarily a way to package and
              organize PDF files. ZIP compression is lossless, which means the
              original PDF data is preserved when the archive is extracted.
              Because many PDFs already use internal compression, creating a
              ZIP file may not make every PDF substantially smaller.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              If your goal is to reduce the actual size of a PDF for email or
              faster uploading, use a dedicated{' '}
              <a
                href="/compress-pdf"
                className="font-semibold text-blue-700 underline underline-offset-2"
              >
                PDF compression tool
              </a>
              . If your goal is to package multiple PDFs together, this PDF to
              ZIP converter is the better choice.
            </p>
          </div>
        </section>

        {/* Keyword-rich but natural use cases */}
        <section className="mx-auto max-w-[960px] px-5 pb-12">
          <div className="grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900" style={{ color: THEME.primary }}>
                Share Multiple PDFs
              </h2>
              <p className="mt-3 leading-6 text-slate-600">
                Convert multiple PDF documents to one ZIP file when you need
                to send reports, assignments, invoices, or project documents
                together.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900" style={{ color: THEME.primary }}>
                Organize PDF Files
              </h2>
              <p className="mt-3 leading-6 text-slate-600">
                Package related PDFs into a single archive to keep documents
                organized for storage, backup, or transfer.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900" style={{ color: THEME.primary }}>
                Convert PDF to ZIP Free
              </h2>
              <p className="mt-3 leading-6 text-slate-600">
                Use the online converter when you need a quick way to create a
                ZIP archive from PDF files without installing desktop
                software.
              </p>
            </article>
          </div>
        </section>

        <FAQ_pdf_to_zip faqs={FAQS} theme={THEME} />

      

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}