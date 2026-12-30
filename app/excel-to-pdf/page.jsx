import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import {
  FAQS ,
  FAQ_excel_to_pdf,
} from '@/components/faq/Faqexcel-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';


/* =========================================================
   SEO CONFIG
========================================================= */

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/excel-to-pdf`;

export const metadata = {
  title: 'XLSX to PDF Converter - Convert Excel to PDF Online',

  description:
    'Convert XLSX and XLS Excel files to PDF online for free. Preserve sheets, tables, formatting, and page layouts without installing software.',

  keywords: [
    'xlsx to pdf',
    'xlsx to pdf converter',
    'convert xlsx to pdf',
    'excel to pdf',
    'excel to pdf converter',
    'convert excel to pdf',
    'xls to pdf',
    'xls to pdf converter',
    'convert xls to pdf',
    'save excel as pdf',
    'excel spreadsheet to pdf',
    'excel file to pdf',
  ],

  alternates: {
    canonical: '/excel-to-pdf',
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    title: 'XLSX to PDF Converter - Convert Excel to PDF Online',

    description:
      'Convert XLSX and XLS Excel files to PDF online for free while preserving worksheets, tables, formatting, and page layouts.',

    url: PAGE_URL,

    siteName: 'FreePDFConvert',

    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',

    title: 'XLSX to PDF Converter - Convert Excel to PDF Online',

    description:
      'Convert XLSX and XLS Excel spreadsheets to PDF online for free with preserved formatting and page layouts.',
  },
};


/* =========================================================
   PAGE DATA
========================================================= */

const THEME = {
  primary: '#217346',
  light: '#EBF3ED',
};

const FORMATS = [
  'XLSX',
  'XLS',

];

const HOW_TO = [
  'Upload your XLSX or XLS Excel file',
  'Convert your Excel spreadsheet to PDF',
  'Download your formatted PDF',
];

const FEATURES = [
  'Preserves Excel Formatting',
  'Supports XLS and XLSX',
  'Converts All Sheets',
  'Fast Online Conversion',
  'No Software Installation',
  'Secure File Processing',
];


/* =========================================================
   FAQ
========================================================= */



/* =========================================================
   STRUCTURED DATA
========================================================= */

function StructuredData() {
  const webApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',

    name: 'XLSX to PDF Converter',

    url: PAGE_URL,

    description:
      'Online XLSX and XLS to PDF converter for converting Excel spreadsheets into PDF documents.',

    applicationCategory: 'UtilitiesApplication',

    operatingSystem: 'Any',

    browserRequirements:
      'Requires a modern web browser with JavaScript enabled.',

    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };


  const breadcrumbSchema = {
    '@context': 'https://schema.org',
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
        name: 'Excel to PDF',
        item: PAGE_URL,
      },
    ],
  };


  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',

    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',

      name: faq.q,

      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webApplicationSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}


/* =========================================================
   PAGE
========================================================= */

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <StructuredData />

      <SiteHeader theme={THEME} />

      <main>

        {/* =================================================
            MAIN TOOL
        ================================================= */}

        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="excel-to-pdf-heading"
        >
          <ToolConverter
            slug="excel-to-pdf"

            headline="XLSX to PDF Converter"

            description="Convert XLSX and XLS Excel spreadsheets to PDF online while preserving your spreadsheet layout and formatting."

            icon="FileSpreadsheet"

            accept=".xls,.xlsx"

            multiple={false}

            formats={FORMATS}

            theme={THEME}
          />
        </section>




        {/* =================================================
            HOW TO
        ================================================= */}

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />

    <ToolsGrid
          heading="Related PDF & Document Tools"
          currentSlug="excel-to-pdf"
          theme={THEME}
        />
        {/* =================================================
            FEATURES
        ================================================= */}

        <Features
          features={FEATURES}
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        

  <InternalResourceLinks
  currentSlug="excel-to-pdf"
theme={THEME}
/>
        {/* =================================================
            SEO CONTENT
        ================================================= */}

        <section
          className="mx-auto max-w-[960px] px-5 py-14"
          aria-labelledby="excel-to-pdf-content"
        >
          <div className="prose prose-gray max-w-none">

            <h2
              id="excel-to-pdf-content"
              className="text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}
            >
              Convert XLSX to PDF Online
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Convert XLSX and XLS Excel spreadsheets into PDF documents
              online. This Excel to PDF converter lets you turn
              spreadsheets into a fixed-format PDF that is easier to
              share, print, and view across different devices.
            </p>

            <p className="mt-4 leading-7 text-gray-600">
              Upload your Excel workbook and convert it to PDF without
              installing additional software. The converter supports
              both the modern XLSX format and the older XLS format.
            </p>


            <h2 className="mt-12 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              How to Save an Excel File as PDF
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              You can convert an Excel spreadsheet to PDF in a few
              simple steps. Upload your workbook, select the required
              conversion settings, and download the resulting PDF.
            </p>

            <ol className="mt-5 space-y-3 text-gray-600">
              <li>
                <strong>1. Upload your Excel file.</strong>{' '}
                Select an XLSX or XLS spreadsheet from your device.
              </li>

              <li>
                <strong>2. Choose your PDF settings.</strong>{' '}
                Select the appropriate page orientation and available
                conversion options.
              </li>

              <li>
                <strong>3. Convert Excel to PDF.</strong>{' '}
                Start the conversion and allow the file to be processed.
              </li>

              <li>
                <strong>4. Download your PDF.</strong>{' '}
                Save the converted document to your device.
              </li>
            </ol>


            <h2 className="mt-12 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              XLSX to PDF Conversion
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              XLSX is the modern Excel workbook format used for
              spreadsheets, reports, tables, calculations, and business
              documents. Converting XLSX to PDF creates a fixed-layout
              document that is easier to distribute and print.
            </p>

            <p className="mt-4 leading-7 text-gray-600">
              An XLSX workbook may contain multiple worksheets, tables,
              formulas, charts, and formatting. PDF conversion makes
              the finished spreadsheet easier to share when recipients
              do not need to edit the original workbook.
            </p>


            <h2 className="mt-12 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              Convert XLS to PDF
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              XLS is the older Microsoft Excel spreadsheet format. You
              can convert XLS files to PDF online along with modern XLSX
              workbooks. This is useful for older reports, spreadsheets,
              invoices, schedules, and business documents.
            </p>


            <h2 className="mt-12 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              Why Convert Excel to PDF?
            </h2>

            <ul className="mt-5 space-y-3 text-gray-600">
              <li>
                Keep spreadsheet content in a fixed document format.
              </li>

              <li>
                Make Excel files easier to share and print.
              </li>

              <li>
                Create PDF versions of reports, tables, and worksheets.
              </li>

              <li>
                View spreadsheets without requiring spreadsheet editing
                software.
              </li>

              <li>
                Share documents consistently across computers, phones,
                and tablets.
              </li>
            </ul>


            <h2 className="mt-12 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              XLSX to PDF vs. Excel to PDF
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              XLSX to PDF specifically refers to converting the modern
              XLSX Excel workbook format into PDF. Excel to PDF is a
              broader term that can include both XLSX and the older XLS
              format. This converter supports both formats.
            </p>

          </div>
        </section>


        {/* =================================================
            FAQ
        ================================================= */}

        <FAQ_excel_to_pdf
          faqs={FAQS}
          theme={THEME}
        />


        {/* =================================================
            RELATED TOOLS
        ================================================= */}

    

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}