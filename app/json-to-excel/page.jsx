import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_json_to_excel } from '@/components/faq/Faqjson-to-excel';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/json-to-excel`;

export const metadata = {
  title: 'JSON to Excel Converter – Convert JSON to XLSX Free',

  description:
    'Convert JSON to Excel online for free. Upload or paste JSON data and download a formatted XLSX spreadsheet with automatic columns and nested data.',

  alternates: {
    canonical: PAGE_URL,
  },

  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },

  openGraph: {
    title: 'JSON to Excel Converter – Convert JSON to XLSX Free',
    description:
      'Convert JSON to Excel online for free. Upload or paste JSON data and download a formatted XLSX spreadsheet with automatic columns and nested data.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'JSON to Excel Converter – Convert JSON to XLSX Free',
    description:
      'Convert JSON to Excel online for free. Upload or paste JSON data and download a formatted XLSX spreadsheet.',
  },
};

const THEME = {
  primary: '#217346',
  light: '#EBF3ED'
};

const FORMATS = ['JSON', 'XLSX'];

const HOW_TO = [
  'Upload a JSON file or paste your JSON data',
  'Review the detected JSON fields and table structure',
  'Convert the JSON data to Excel',
  'Download your XLSX spreadsheet'
];

const FEATURES = [
  'Convert JSON to XLSX online',
  'Automatically generates Excel columns from JSON keys',
  'Flattens nested JSON objects into readable columns',
  'Preserves numbers, text, booleans, and structured data',
  'Works with JSON files and pasted JSON data',
  'Free online JSON to Excel conversion'
];


const RELATED = [
  {
    href: '/excel-to-json',
    label: 'Excel to JSON Converter',
    description: 'Convert Excel XLS and XLSX spreadsheets into JSON data.'
  },
  {
    href: '/csv-to-excel',
    label: 'CSV to Excel Converter',
    description: 'Convert CSV files into Excel XLSX spreadsheets.'
  },
  {
    href: '/excel-to-csv',
    label: 'Excel to CSV Converter',
    description: 'Convert XLS and XLSX spreadsheets into CSV files.'
  },
  {
    href: '/pdf-to-excel',
    label: 'PDF to Excel Converter',
    description: 'Convert PDF tables and data into Excel spreadsheets.'
  }
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'JSON to Excel Converter – Convert JSON to XLSX Free',
      description:
        'Convert JSON to Excel online for free. Upload or paste JSON data and download a formatted XLSX spreadsheet.',
      isPartOf: {
        '@id': `${SITE_URL}#website`
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`
      },
      mainEntity: {
        '@id': `${PAGE_URL}#converter`
      }
    },

    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: 'FreePDFConvert',
      description: 'Free online document and file conversion tools.'
    },

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#converter`,
      name: 'JSON to Excel Converter',
      url: PAGE_URL,
      description:
        'Free online JSON to Excel converter for converting JSON files and JSON data into XLSX spreadsheets.',
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'JSON to Excel Converter',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript',
      isAccessibleForFree: true,
      featureList: [
        'Convert JSON to Excel',
        'Convert JSON to XLSX',
        'Upload JSON files',
        'Convert pasted JSON data',
        'Flatten nested JSON data',
        'Generate spreadsheet columns from JSON keys'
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
          name: 'JSON to Excel Converter',
          item: PAGE_URL
        }
      ]
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to convert JSON to Excel',
      description:
        'Convert a JSON file or JSON data into an Excel XLSX spreadsheet.',
      totalTime: 'PT2M',
      tool: [
        {
          '@type': 'HowToTool',
          name: 'FreePDFConvert JSON to Excel Converter'
        }
      ],
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload or paste JSON',
          text: 'Upload a JSON file or paste your JSON data into the converter.'
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Review the JSON data',
          text: 'Review the detected JSON fields and spreadsheet structure.'
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Convert JSON to Excel',
          text: 'Start the conversion to transform the JSON data into spreadsheet rows and columns.'
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Download the XLSX file',
          text: 'Download the converted Excel XLSX spreadsheet.'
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

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary conversion/tool section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="json-to-excel-heading"
        >
          <ToolConverter
            slug="json-to-excel"
            headline="JSON to Excel Converter"
            description="Convert JSON to Excel online for free. Upload a JSON file or paste JSON data and turn it into a structured XLSX spreadsheet."
            icon="FileSpreadsheet"
            accept=".json,.txt"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

     

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
     <ToolsGrid
          heading="More File Conversion Tools"
          currentSlug="json-to-excel"
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
        <Features
          features={FEATURES}
          theme={THEME}
        />
  <InternalResourceLinks
  currentSlug="json-to-excel"
theme={THEME}
/>
       {/* SEO content section */}
<section className="mx-auto max-w-[960px] px-5 py-12">
  <article className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert JSON to Excel Online
    </h2>

    <p className="mb-6 leading-7">
      Convert JSON to Excel online with FreePDFConvert. This free
      JSON to Excel converter turns JSON files and structured JSON
      data into downloadable Microsoft Excel XLSX spreadsheets.
      It is useful when JSON records are easier to work with as
      rows and columns in Excel.
    </p>

    <p className="mb-6 leading-7">
      Upload a <strong>.json</strong> file or provide JSON data,
      then convert the records into an organized Excel workbook.
      JSON keys can be used as column names while individual JSON
      objects are represented as spreadsheet rows.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Convert JSON to Excel
    </h2>

    <p className="mb-4 leading-7">
      If you are looking for how to convert JSON to Excel, the
      process is straightforward. Upload your JSON file, review
      the detected structure, start the conversion, and download
      the generated XLSX file.
    </p>

    <ol className="mb-6 list-decimal space-y-2 pl-6">
      <li>Upload your JSON file or paste JSON data.</li>
      <li>Review the detected fields and table structure.</li>
      <li>Convert the JSON data to Excel.</li>
      <li>Download the resulting XLSX spreadsheet.</li>
    </ol>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Open a JSON File in Excel
    </h2>

    <p className="mb-6 leading-7">
      If you want to open a JSON file in Excel, converting the JSON
      data into XLSX is often a convenient option. JSON is commonly
      used for APIs and application data, while Excel is designed
      for viewing, sorting, filtering, and analyzing tabular data.
    </p>

    <p className="mb-6 leading-7">
      Instead of manually copying JSON records into a spreadsheet,
      use the JSON to Excel converter to create an Excel-compatible
      XLSX file from your JSON data.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert JSON Files and Nested JSON Data
    </h2>

    <p className="mb-6 leading-7">
      JSON data can contain objects, arrays, numbers, strings, and
      nested structures. When JSON is converted to Excel, structured
      fields can be represented as spreadsheet columns so the data
      is easier to inspect and analyze.
    </p>

    <p className="mb-6 leading-7">
      This makes the converter useful for API exports, application
      data, database records, product data, reports, and other
      structured JSON datasets that need to be viewed in Excel.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      JSON to Excel for Developers and Data Analysis
    </h2>

    <p className="mb-6 leading-7">
      Developers often receive JSON from APIs and web applications.
      Converting JSON to Excel can make that data easier to review,
      share, filter, and analyze without manually rebuilding a
      spreadsheet.
    </p>

    <p className="leading-7">
      The converter is designed for a simple workflow: JSON input,
      structured spreadsheet output, and an XLSX file that can be
      opened in Microsoft Excel and other compatible spreadsheet
      applications.
    </p>
  </article>
</section>

        <FAQ_json_to_excel
          faqs={FAQS}
          theme={THEME}
        />

        {/* Strong contextual internal linking */}
        <section className="mx-auto max-w-[960px] px-5 py-10">
          <h2 className="mb-6 text-2xl font-bold" style={{ color: THEME.primary }}>
            Related File Conversion Tools
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {RELATED.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="rounded-xl border p-5 transition hover:shadow-md"
              >
                <h3 className="font-semibold" style={{ color: THEME.primary }}>
                  {tool.label}
                </h3>

                <p className="mt-2 text-sm text-gray-600">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

   

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}