import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_ods_to_pdf, FAQS } from '@/components/faq/Faqods-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/ods-to-pdf`;

export const metadata = {
  title: 'ODS to PDF Converter – Convert ODS to PDF Online Free',
  description:
    'Convert ODS files to PDF online for free. Turn OpenOffice and LibreOffice spreadsheets into clean PDF documents while preserving tables, sheets, formatting and layout.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'ODS to PDF Converter – Convert ODS to PDF Online Free',
    description:
      'Free online ODS to PDF converter. Convert OpenOffice and LibreOffice spreadsheet files to PDF while preserving sheets, tables and formatting.',
    url: PAGE_URL,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'ODS to PDF Converter – Convert ODS to PDF Online Free',
    description:
      'Convert ODS spreadsheets to PDF online for free while preserving tables, sheets and formatting.',
  },
};

const THEME = {
  primary: '#1565C0',
  light: '#EBF2FB'
};

const FORMATS = ["ODS", "PDF"];

const HOW_TO = [
  "Upload your ODS spreadsheet file.",
  "Click Convert to PDF to start the conversion.",
  "Download your converted PDF file."
];

const FEATURES = [
  "Free ODS to PDF conversion",
  "Works with OpenOffice and LibreOffice ODS files",
  "Preserves spreadsheet tables and sheet formatting",
  "Online conversion with no desktop software required"
];


const RELATED = [
  "excel-to-pdf",
  "openoffice-to-pdf",
  "odt-to-pdf",
  "ods-to-xlsx",
  "excel-to-csv"
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#application`,
      "name": "ODS to PDF Converter",
      "url": PAGE_URL,
      "description":
        "Free online tool for converting ODS OpenDocument Spreadsheet files to PDF.",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Windows, macOS, Linux, Android, iOS",
      "browserRequirements": "Requires a modern web browser",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Convert ODS to PDF",
        "Convert ODS files online",
        "Free ODS to PDF conversion",
        "OpenOffice ODS support",
        "LibreOffice ODS support",
        "Spreadsheet to PDF conversion"
      ]
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      "url": PAGE_URL,
      "name": "ODS to PDF Converter – Convert ODS to PDF Online Free",
      "description":
        "Convert ODS files to PDF online for free. Convert OpenOffice and LibreOffice spreadsheets while preserving tables, sheets and formatting.",
      "isPartOf": {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        "url": SITE_URL
      },
      "about": {
        "@id": `${PAGE_URL}#application`
      },
      "breadcrumb": {
        "@id": `${PAGE_URL}#breadcrumb`
      },
      "mainEntity": {
        "@id": `${PAGE_URL}#application`
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": SITE_URL
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "ODS to PDF",
          "item": PAGE_URL
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      "mainEntity": FAQS.map(({ q, a }) => ({
        "@type": "Question",
        "name": q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": a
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
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="ods-to-pdf-heading"
        >
          <h1
            id="ods-to-pdf-heading"
            className="sr-only"
          >
            ODS to PDF Converter – Convert ODS to PDF Online Free
          </h1>

          <ToolConverter
            slug="ods-to-pdf"
            headline="ODS to PDF Converter"
            description="Convert ODS spreadsheets to PDF online for free. Upload an OpenOffice or LibreOffice ODS file and download a clean PDF."
            icon="FileSpreadsheet"
            accept=".ods"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

                 <PageThemeSync theme={THEME} />
       

  

        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="how-convert-ods"
        >
       <h2
  id="how-convert-ods"
  className="mb-4 mt-8 text-2xl font-bold leading-tight"
  style={{ color: THEME.primary }}
>
  How to Convert ODS File to PDF
</h2>

<p className="text-base leading-7">
  Converting an ODS file to PDF takes three simple steps:
</p>

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>
 <ToolsGrid
            heading="Related Tools"
            currentSlug="ods-to-pdf"
            theme={THEME}
          />
        <section
          className="mx-auto max-w-[960px] px-5 pb-10"
          aria-labelledby="ods-pdf-benefits"
        >
        

          <Features
            features={FEATURES}
            theme={THEME}
          />
        </section>
          <InternalResourceLinks
  currentSlug="ods-to-pdf"
theme={THEME}
/>
<section
  className="mx-auto max-w-[960px] px-5 pb-10"
  aria-labelledby="ods-pdf-intro"
>
  <h2
    id="ods-pdf-intro"
    className="mb-4 text-2xl font-bold leading-tight"
    style={{ color: THEME.primary }}
  >
    Convert ODS to PDF Online
  </h2>

  <p className="mb-6 text-base leading-7">
    Convert ODS files to PDF online with our free ODS to PDF
    converter. Upload an OpenDocument Spreadsheet file created with
    OpenOffice or LibreOffice and convert it into a PDF that is easy
    to share, print and view.
  </p>

  <p className="text-base leading-7">
    This online ODS converter is useful when you need to turn
    spreadsheet tables, worksheets and formatted data into a
    portable PDF document without installing desktop software.
  </p>
</section>
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="ods-pdf-help"
        >
          <h2 id="ods-pdf-help" style={{ color: THEME.primary }}>
            ODS to PDF Questions
          </h2>

          <p>
            Find answers to common questions about converting ODS
            spreadsheets to PDF online.
          </p>

          <FAQ_ods_to_pdf
            faqs={FAQS}
            theme={THEME}
          />
        </section>

      </main>



      <SiteFooter theme={THEME}/>
    </div>
  );
}