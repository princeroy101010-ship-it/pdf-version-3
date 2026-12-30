import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_csv_to_excel } from '@/components/faq/Faqcsv-to-excel';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';


/**
 * CSV TO EXCEL
 *
 * Primary keyword:
 *   csv to excel
 *
 * Secondary keyword cluster:
 *   csv to excel converter
 *   convert csv to excel
 *   csv file to excel
 *   convert csv file to excel
 *   csv to xlsx
 *   csv to excel online
 *
 * Question cluster:
 *   how to convert csv to excel
 *   how do I convert a csv file to excel
 *   how to change csv to excel
 *   how to open csv file in excel
 *   how to import csv into excel
 *   how to save excel as csv
 *
 * Target:
 *   Young domain + realistic long-tail/medium-KD opportunities
 */

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/csv-to-excel`;

export const metadata = {
  title: 'CSV to Excel Converter Online Free | Convert CSV to XLSX',
  description:
    'Convert CSV to Excel online for free. Turn CSV files into XLSX spreadsheets with automatic delimiter detection, preserved data, and easy downloads.',
  keywords: [
    'csv to excel',
    'csv to excel converter',
    'convert csv to excel',
    'csv file to excel',
    'convert csv file to excel',
    'csv to xlsx',
    'convert csv to xlsx',
    'csv to excel online',
    'change csv to excel',
    'excel file from csv',
    'how to convert csv to excel',
    'how to import csv into excel',
    'how to open csv file in excel'
  ],
  alternates: {
    canonical: PAGE_URL
  },
  openGraph: {
    title: 'CSV to Excel Converter Online Free | Convert CSV to XLSX',
    description:
      'Convert CSV files to Excel XLSX spreadsheets online for free. Detect delimiters, preserve data and download your Excel file.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'CSV to Excel Converter Online Free',
    description:
      'Convert CSV to Excel XLSX online for free with automatic delimiter detection and easy downloads.'
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1
  }
};

const THEME = {
  primary: '#217346',
  light: '#EBF3ED'
};

const FORMATS = [
  'CSV',
  'XLSX'
];

const HOW_TO = [
  'Upload your CSV file',
  'Choose or confirm the delimiter such as comma, semicolon, tab, or pipe',
  'Review the detected CSV data and spreadsheet columns',
  'Convert the CSV file to an Excel XLSX spreadsheet',
  'Download your Excel file'
];

const FEATURES = [
  'Free CSV to Excel conversion',
  'Automatic comma, semicolon, tab and pipe delimiter detection',
  'CSV to XLSX spreadsheet conversion',
  'Preserves leading zeros and text values where possible',
  'Keeps rows and columns organized',
  'Works online without installing Excel software',
  'Fast browser-based file conversion',
  'Easy Excel XLSX download'
];



const RELATED = [
  'excel-to-csv',
  'excel-to-json',
  'excel-to-pdf',
  'json-to-excel',
  'pdf-to-excel'
];

/**
 * JSON-LD
 *
 * Keep structured data accurate and consistent with visible content.
 * Do not add fake ratings/reviews.
 */
function CsvToExcelJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'CSV to Excel Converter Online Free | Convert CSV to XLSX',
        description:
          'Convert CSV files to Excel XLSX spreadsheets online for free.',
        isPartOf: {
          '@id': `${SITE_URL}#website`
        },
        about: {
          '@id': `${PAGE_URL}#tool`
        },
        breadcrumb: {
          '@id': `${PAGE_URL}#breadcrumb`
        }
      },

      {
        '@type': 'WebApplication',
        '@id': `${PAGE_URL}#tool`,
        name: 'CSV to Excel Converter',
        url: PAGE_URL,
        description:
          'Free online CSV to Excel converter for converting CSV files into XLSX spreadsheets.',
        applicationCategory: 'UtilitiesApplication',
        applicationSubCategory: 'File Conversion',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript and a modern web browser',
        isAccessibleForFree: true,
        featureList: [
          'CSV to Excel conversion',
          'CSV to XLSX conversion',
          'Delimiter detection',
          'Comma-separated value conversion',
          'Spreadsheet conversion',
          'Online file conversion'
        ],
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        }
      },

      {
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
            name: 'CSV to Excel Converter',
            item: PAGE_URL
          }
        ]
      },

      {
        '@type': 'HowTo',
        '@id': `${PAGE_URL}#howto`,
        name: 'How to convert CSV to Excel',
        description:
          'Convert a CSV file into an Excel XLSX spreadsheet online.',
        totalTime: 'PT2M',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Upload your CSV file',
            text: 'Upload the CSV file you want to convert.'
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Confirm the delimiter',
            text: 'Confirm the delimiter used by the CSV file, such as comma, semicolon, tab or pipe.'
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Convert CSV to Excel',
            text: 'Start the conversion to create an XLSX Excel spreadsheet.'
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Download the Excel file',
            text: 'Download the converted XLSX spreadsheet.'
          }
        ]
      },

      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a
          }
        }))
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd)
      }}
    />
  );
}

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <CsvToExcelJsonLd />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary search intent: CSV to Excel */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="csv-to-excel-heading"
        >
          <ToolConverter
            slug="csv-to-excel"
            headline="CSV to Excel Converter"
            description="Convert CSV files to Excel XLSX spreadsheets online for free. Upload a CSV file, confirm the delimiter, and download an organized Excel workbook."
            icon="FileSpreadsheet"
            accept=".csv,text/csv"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

    

        {/* How-to / question-intent coverage */}
        <section aria-label="How to convert CSV to Excel">
          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>

    {/* Internal topical authority */}
        <ToolsGrid
          heading="Related Excel & File Conversion Tools"
          currentSlug="csv-to-excel"
          theme={THEME}
        />
        {/* Semantic feature coverage */}
        <Features
          features={FEATURES}
          theme={THEME}
        />
 <InternalResourceLinks
  currentSlug="csv-to-excel"
theme={THEME}
/>
          <PageThemeSync theme={THEME} />

        {/* FAQ / long-tail question coverage */}
          <FAQ_csv_to_excel
            faqs={FAQS}
            theme={THEME}
          />
       

    

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}