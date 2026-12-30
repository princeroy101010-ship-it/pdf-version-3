import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_excel_to_json } from '@/components/faq/Faqexcel-to-json';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';



const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/excel-to-json`;

export const metadata = {
  title: 'Excel to JSON Converter – Convert XLS & XLSX to JSON Online',
  description:
    'Convert Excel to JSON online for free. Convert XLS and XLSX files into structured JSON data quickly without installing software.',
  alternates: {
    canonical: PAGE_URL,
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
    title: 'Excel to JSON Converter – Convert XLS & XLSX to JSON Online',
    description:
      'Convert Excel XLS and XLSX files to JSON online for free. Fast, simple and easy to use.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Excel to JSON Converter – Convert XLS & XLSX to JSON Online',
    description:
      'Convert Excel XLS and XLSX files to structured JSON online for free.',
    creator: '@freepdfconvert',
  },
};


const THEME = {
  primary: '#217346',
  light: '#EBF3ED',
};


const FORMATS = ['XLS', 'XLSX', 'JSON'];


const HOW_TO = [
  'Upload your Excel XLS or XLSX file.',
  'Select the worksheet and configure the header row if needed.',
  'Convert the Excel spreadsheet to JSON.',
  'Download or copy the generated JSON data.',
];


const FEATURES = [
  'Convert XLS and XLSX files to JSON',
  'Online Excel to JSON conversion',
  'Structured JSON objects from spreadsheet rows',
  'Uses spreadsheet headers as JSON keys',
  'UTF-8 compatible text output',
  'Fast browser-based conversion',
  'No Excel installation required',
  'Free online Excel to JSON converter',
];




const FEATURES_TEXT = [
  {
    title: 'Convert Excel to JSON online',
    text:
      'Turn Excel spreadsheet data into structured JSON directly from your browser. The converter supports common XLS and XLSX files and is designed for quick online conversion.',
  },
  {
    title: 'XLS and XLSX to JSON',
    text:
      'Convert both older XLS spreadsheets and modern XLSX workbooks into JSON data without manually copying rows and columns.',
  },
  {
    title: 'Useful for developers and data workflows',
    text:
      'JSON is commonly used by web applications, APIs and software systems. Converting spreadsheet data to JSON can make tabular Excel information easier to work with in development workflows.',
  },
];


function JsonLd() {
  const webApplication = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Excel to JSON Converter',
    url: PAGE_URL,
    description:
      'Free online Excel to JSON converter for converting XLS and XLSX spreadsheet files into structured JSON data.',
    applicationCategory: 'UtilitiesApplication',
    applicationSubCategory: 'File Conversion',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and a modern web browser.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: {
      '@type': 'Organization',
      name: 'FreePDFConvert',
      url: SITE_URL,
    },
  };


  const breadcrumb = {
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
        name: 'Excel to JSON Converter',
        item: PAGE_URL,
      },
    ],
  };


  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to convert Excel to JSON',
    description:
      'Convert an XLS or XLSX Excel spreadsheet into JSON data online.',
    totalTime: 'PT2M',
    tool: [
      {
        '@type': 'HowToTool',
        name: 'Web browser',
      },
    ],
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Upload Excel file',
        text: 'Upload your XLS or XLSX spreadsheet to the Excel to JSON converter.',
        url: PAGE_URL,
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Choose spreadsheet settings',
        text: 'Select the worksheet and configure the header row settings if available.',
        url: PAGE_URL,
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Convert Excel to JSON',
        text: 'Start the conversion to generate structured JSON data from the spreadsheet.',
        url: PAGE_URL,
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Download or copy JSON',
        text: 'Download the generated JSON file or copy the JSON data for use in your application.',
        url: PAGE_URL,
      },
    ],
  };


  const faqPage = {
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
          __html: JSON.stringify(webApplication),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howTo),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPage),
        }}
      />
    </>
  );
}


export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <JsonLd />

      <SiteHeader theme={THEME} />

      <main>
        {/* PRIMARY TOOL / HERO */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="excel-to-json-heading"
        >
          <ToolConverter
            slug="excel-to-json"
            headline="Excel to JSON Converter"
            description="Convert Excel XLS and XLSX files to JSON online for free. Turn spreadsheet rows into structured JSON data."
            icon="FileCode"
            accept=".xls,.xlsx"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>




        {/* HOW TO CONVERT EXCEL TO JSON */}
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />

    {/* RELATED TOOLS */}
        <ToolsGrid
          heading="Related Excel & Data Conversion Tools"
          currentSlug="excel-to-json"
          theme={THEME}
        />
        {/* FEATURES */}
        <Features
          features={FEATURES}
          theme={THEME}
        />
  <InternalResourceLinks
  currentSlug="excel-to-json"
theme={THEME}
/>
          <PageThemeSync theme={THEME} />

    {/* SEO CONTENT */}
<section className="mx-auto max-w-[960px] px-5 py-10">
  <div className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Excel to JSON Converter Online
    </h2>

    <p className="mb-6 leading-7">
      Convert Excel to JSON online with FreePDFConvert. Upload an
      XLS or XLSX spreadsheet and turn your spreadsheet data into
      structured JSON that can be downloaded or copied for use in
      applications, APIs and development workflows.
    </p>

    <p className="mb-6 leading-7">
      This free Excel to JSON converter is designed to make
      spreadsheet-to-JSON conversion simple. Instead of manually
      copying rows and columns, you can upload your Excel file and
      generate JSON data from the spreadsheet.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Convert Excel to JSON
    </h2>

    <p className="mb-4 leading-7">
      Converting an Excel spreadsheet to JSON only takes a few steps:
    </p>


    <ol className="mb-6 list-decimal space-y-2 pl-6">
      <li>Upload your XLS or XLSX Excel file.</li>
      <li>Select the worksheet and header settings if needed.</li>
      <li>Start the Excel to JSON conversion.</li>
      <li>Download or copy the generated JSON data.</li>
    </ol>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert XLSX to JSON
    </h2>

    <p className="mb-6 leading-7">
      XLSX is the modern Excel workbook format and is widely used for
      storing spreadsheet data. You can convert XLSX files to JSON
      online without manually recreating the spreadsheet data as
      JSON objects.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert XLS to JSON
    </h2>

    <p className="mb-6 leading-7">
      Older XLS Excel files can also be converted to JSON. Upload the
      XLS workbook and use the converter to create structured JSON
      data from the spreadsheet.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Why Convert Excel Data to JSON?
    </h2>

    <p className="mb-6 leading-7">
      JSON is commonly used for web applications, APIs and software
      development. Converting Excel data to JSON can make spreadsheet
      information easier to transfer, process and use in applications
      that work with structured data.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Excel to JSON for Developers
    </h2>

    <p className="mb-6 leading-7">
      Developers often work with JSON when exchanging structured data
      between applications and APIs. Converting spreadsheet rows into
      JSON objects can provide a convenient way to move tabular Excel
      data into development workflows.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Excel to JSON Converter FAQ
    </h2>
  </div>
</section>

        {/* FAQ */}
        <FAQ_excel_to_json
          faqs={FAQS}
          theme={THEME}
        />


    


      
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}