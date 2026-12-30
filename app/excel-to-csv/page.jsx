import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_excel_to_csv } from '@/components/faq/Faqexcel-to-csv';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';


const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/excel-to-csv`;

export const metadata = {
  title: 'Excel to CSV Converter Online Free – XLS & XLSX to CSV',
  description:
    'Convert Excel to CSV online for free. Convert XLS and XLSX files to CSV format quickly, preserve spreadsheet data, and download your CSV file.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Excel to CSV Converter Online Free – XLS & XLSX to CSV',
    description:
      'Convert Excel XLS and XLSX files to CSV online for free. Export spreadsheet data to a clean CSV file quickly.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Excel to CSV Converter Online Free',
    description:
      'Convert XLS and XLSX files to CSV online for free with FreePDFConvert.',
  },
};

const THEME = {
  primary: '#217346',
  light: '#EBF3ED',
};

const FORMATS = ['XLS', 'XLSX', 'CSV'];

const HOW_TO = [
  'Upload your Excel XLS or XLSX file',
  'Select the worksheet or sheets you want to export',
  'Convert Excel to CSV',
  'Download your CSV file',
];

const FEATURES = [
  'Supports XLS and XLSX files',
  'Fast Excel to CSV conversion',
  'UTF-8 CSV output for special characters',
  'Clean comma-separated CSV formatting',
  'Works online without installing software',
  'Free Excel to CSV conversion',
];



const RELATED = [
  'csv-to-excel',
  'excel-to-pdf',
  'excel-to-json',
  'pdf-to-excel',
];

const SEO_CONTENT = {
  intro: (
    <>
      <p>
        Convert <strong>Excel to CSV</strong> online with FreePDFConvert.
        Upload an XLS or XLSX spreadsheet and quickly convert Excel data into
        a clean CSV file that you can download and use in other applications.
      </p>

      <p>
        This <strong>Excel to CSV converter</strong> is useful when you need to
        export spreadsheet data as comma-separated values for databases,
        reporting tools, scripts, data analysis, or applications that support
        CSV files.
      </p>
    </>
  ),
};

const FAQ_JSON_LD = FAQS.map((faq) => ({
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
      name: 'Excel to CSV Converter Online Free – XLS & XLSX to CSV',
      description:
        'Convert Excel XLS and XLSX files to CSV online for free.',
      isPartOf: {
        '@id': `${SITE_URL}#website`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#application`,
      },
    },

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#application`,
      name: 'Excel to CSV Converter',
      url: PAGE_URL,
      description:
        'Online tool for converting Microsoft Excel XLS and XLSX files into CSV format.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Windows, macOS, Linux, Android, iOS',
      browserRequirements: 'Requires JavaScript and a modern web browser',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Convert XLS to CSV',
        'Convert XLSX to CSV',
        'Convert Excel to CSV online',
        'Export Excel worksheets to CSV',
        'UTF-8 CSV output',
      ],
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
          name: 'Excel to CSV Converter',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to convert Excel to CSV',
      description:
        'Convert an XLS or XLSX Excel file to CSV online.',
      totalTime: 'PT2M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload your Excel file',
          text: 'Upload an XLS or XLSX Excel workbook.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Select a worksheet',
          text: 'Choose the worksheet or sheets you want to export.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Convert Excel to CSV',
          text: 'Start the Excel to CSV conversion.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Download the CSV file',
          text: 'Download the converted CSV file.',
        },
      ],
    },

    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQ_JSON_LD,
    },
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary conversion tool */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="excel-to-csv-heading"
        >
          <ToolConverter
            slug="excel-to-csv"
            headline="Excel to CSV Converter"
            description="Convert Excel XLS and XLSX files to CSV online for free."
            icon="FileSpreadsheet"
            accept=".xls,.xlsx"
            multiple={false}
            theme={THEME}
          />
        </section>

        {/* Short SEO introduction */}
       <section className="mx-auto max-w-[960px] px-5 pb-10">
  <div className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Excel to CSV Converter Online
    </h2>

    <div className="leading-7">
      {SEO_CONTENT.intro}
    </div>
  </div>
</section>

     

        {/* How to convert */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="how-to-convert-excel-to-csv"
        >
          

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>

      <ToolsGrid
            heading="Related Excel and File Conversion Tools"
            currentSlug="excel-to-csv"
            theme={THEME}
          />
                    <PageThemeSync theme={THEME} />
          
        
        {/* Features */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="excel-to-csv-features"
        >
          <h2 id="excel-to-csv-features">
            Excel to CSV Converter Features
          </h2>

          <Features
            features={FEATURES}
            theme={THEME}
          />
        </section>
  <InternalResourceLinks
  currentSlug="excel-to-json"
theme={THEME}
/>
          
{/* Search-intent content */}
<section className="mx-auto max-w-[960px] px-5 py-10">
  <div className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert XLS and XLSX to CSV
    </h2>

    <p className="mb-6 leading-7">
      You can use this online Excel to CSV converter to convert both
      older <strong>XLS</strong> workbooks and modern{' '}
      <strong>XLSX</strong> files into CSV format. CSV files are
      commonly used for importing spreadsheet data into databases,
      software applications, data-analysis tools, and other systems.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      Convert Excel XLSX to CSV
    </h3>

    <p className="mb-6 leading-7">
      To convert an XLSX file to CSV, upload your Excel workbook,
      select the worksheet you need, and start the conversion. The
      resulting CSV file contains the spreadsheet data in
      comma-separated values format.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      Convert Excel XLS to CSV
    </h3>

    <p className="mb-6 leading-7">
      Older XLS spreadsheets can also be converted to CSV. Upload the
      XLS file and download the converted CSV output after processing.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      Why convert Excel to CSV?
    </h3>

    <p className="leading-7">
      CSV is a simple, widely supported format for transferring
      tabular data between applications. Converting Excel to CSV can
      make spreadsheet data easier to import, process, analyze, or
      transfer between systems.
    </p>
  </div>
</section>
     
        {/* FAQ */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="excel-to-csv-faq"
        >
          <h2 id="excel-to-csv-faq">
            Frequently Asked Questions About Excel to CSV
          </h2>

          <FAQ_excel_to_csv
            faqs={FAQS}
            theme={THEME}
          />
        </section>

        {/* Related internal links */}
       
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}