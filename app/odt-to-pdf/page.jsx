import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_odt_to_pdf, FAQS } from '@/components/faq/Faqodt-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL='https://freepdfconvert.io'

export const metadata = {
  title: 'ODT to PDF Converter – Convert ODT to PDF Online Free',
  description:
    'Convert ODT to PDF online for free. Change OpenOffice or LibreOffice ODT files to PDF while preserving text, images, tables, formatting, and page layout.',
  keywords: [
    'odt to pdf',
    'convert odt to pdf',
    'odt format to pdf',
    '.odt to pdf',
    'odt to pdf converter',
    'change odt to pdf',
    'transform odt to pdf',
    'odt to pdf conversion'
  ],
  alternates: {
    canonical: `${SITE_URL}/odt-to-pdf`
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  openGraph: {
    title: 'ODT to PDF Converter – Convert ODT to PDF Online Free',
    description:
      'Convert ODT files to PDF online for free. Fast conversion from OpenOffice and LibreOffice documents to PDF.',
    url: `${SITE_URL}/odt-to-pdf`,
    type: 'website',
    siteName: 'https://freepdfconvert.io'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ODT to PDF Converter – Convert ODT to PDF Online Free',
    description:
      'Convert ODT files to PDF online for free while preserving document formatting.'
  }
};

const THEME = {
  primary: '#1565C0',
  light: '#EBF2FB'
};

const FORMATS = ['ODT', 'PDF'];

const HOW_TO = [
  'Upload your ODT document from OpenOffice or LibreOffice.',
  'Click the Convert to PDF button to start the ODT to PDF conversion.',
  'Download your converted PDF file when processing is complete.'
];

const FEATURES = [
  'Free online ODT to PDF conversion',
  'Compatible with OpenOffice and LibreOffice',
  'Preserves text, images, tables, margins, and document styles',
  'No OpenOffice or LibreOffice installation required',
  'Fast cloud-based document conversion',
  'Works on Windows, Mac, Linux, and mobile browsers'
];



const RELATED = [
  'word-to-pdf',
  'openoffice-to-pdf',
  'ods-to-pdf',
  'odp-to-pdf'
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/odt-to-pdf#application`,
      name: 'ODT to PDF Converter',
      url: `${SITE_URL}/odt-to-pdf`,
      description:
        'Free online ODT to PDF converter for converting OpenOffice and LibreOffice ODT documents into PDF files.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires a modern web browser',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      featureList: [
        'Convert ODT to PDF',
        'Convert ODT files online',
        'OpenOffice compatible',
        'LibreOffice compatible',
        'PDF document conversion'
      ]
    },

    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/odt-to-pdf#breadcrumb`,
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
          name: 'ODT to PDF',
          item: `${SITE_URL}/odt-to-pdf`
        }
      ]
    },

    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/odt-to-pdf#faq`,
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a
        }
      }))
    }
  ]
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
        }}
      />

      {/* Main converter */}
      <main>
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <ToolConverter
            slug="odt-to-pdf"
            headline="ODT to PDF Converter"
            description="Convert ODT to PDF online for free. Upload an OpenOffice or LibreOffice ODT document and download a PDF while preserving your document formatting."
            icon="FileText"
            accept=".odt"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

    


        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
  <ToolsGrid
          heading="Related Document Converters"
          currentSlug="odt-to-pdf"
          theme={THEME}
        />
        <Features
          features={FEATURES}
          theme={THEME}
        />
     <InternalResourceLinks
  currentSlug="odt-to-pdf"
theme={THEME}
/>
          <PageThemeSync theme={THEME} />

     <section className="mx-auto max-w-[960px] px-5 pb-10">
  <div className="max-w-none">
    <h2 className="mb-4 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Convert ODT to PDF Online
    </h2>

    <p className="mb-6 text-base leading-7">
      Convert ODT to PDF quickly with our free online ODT to PDF
      converter. Upload an <strong>.odt</strong> file created with
      OpenOffice or LibreOffice and convert it into a portable PDF
      document without installing desktop software.
    </p>

    <p className="mb-8 text-base leading-7">
      This ODT to PDF converter is useful when you need to share,
      print, archive, or submit an OpenDocument Text file as a PDF.
      The conversion is designed to preserve text, images, tables,
      margins, and document formatting.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      How to Change ODT to PDF
    </h2>

    <p className="mb-5 text-base leading-7">
      If you are looking for how to change ODT to PDF, the process is
      simple. Upload your ODT document above, start the conversion,
      and download the PDF file. You do not need OpenOffice or
      LibreOffice installed to use the online converter.
    </p>

    <ol className="mb-8 list-decimal space-y-2 pl-6 text-base leading-7">
      <li>Upload your ODT file.</li>
      <li>Click Convert to PDF.</li>
      <li>Wait for the conversion to finish.</li>
      <li>Download your PDF document.</li>
    </ol>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      ODT Format to PDF Conversion
    </h2>

    <p className="mb-6 text-base leading-7">
      ODT is the OpenDocument Text format commonly used by
      OpenOffice and LibreOffice. PDF is a widely supported document
      format designed to preserve the appearance of a document across
      devices and operating systems.
    </p>

    <p className="mb-8 text-base leading-7">
      Converting ODT to PDF makes documents easier to share, print,
      upload, and view without requiring the recipient to have an ODT
      editor installed.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Convert ODT to PDF Without OpenOffice
    </h2>

    <p className="mb-8 text-base leading-7">
      You do not need to install OpenOffice or LibreOffice just to
      convert an ODT file. This online ODT converter lets you upload
      the document directly from your browser and create a PDF.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Convert ODT to PDF on Windows, Mac, or Linux
    </h2>

    <p className="mb-8 text-base leading-7">
      The converter works through a modern web browser, so you can
      convert ODT documents on Windows, macOS, Linux, and supported
      mobile devices without installing additional document software.
    </p>

 
  </div>
</section>
        <FAQ_odt_to_pdf
          faqs={FAQS}
          theme={THEME}
        />

      

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}