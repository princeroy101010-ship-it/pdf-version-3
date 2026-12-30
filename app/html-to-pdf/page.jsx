import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import {
  FAQ_html_to_pdf,
  FAQS,
} from '@/components/faq/Faqhtml-to-pdf';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://freepdfconvert.io';

const PAGE_PATH = '/html-to-pdf';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

export const metadata = {
  title: 'HTML to PDF Converter – Convert HTML Files to PDF',
  description:
    'Convert HTML to PDF online for free. Upload HTML or HTM files and create clean PDF documents while preserving supported text, styling, links, and layout.',
  alternates: {
    canonical: PAGE_PATH,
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
    type: 'website',
    url: PAGE_URL,
    title: 'HTML to PDF Converter – Convert HTML Files to PDF',
    description:
      'Convert HTML and HTM files to clean PDF documents online while preserving supported styling, links, and layout.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HTML to PDF Converter – Convert HTML Files to PDF',
    description:
      'Convert HTML files and HTM documents into PDF files online.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['HTML', 'HTM'];

const HOW_TO = [
  'Upload an HTML or HTM file',
  'Let the converter process the HTML document and its formatting',
  'Download your converted PDF file',
];

const FEATURES = [
  'HTML to PDF file conversion',
  'HTM and HTML document support',
  'CSS and styling support',
  'Hyperlinks preserved when supported by the source document',
  'Clean PDF document output',
  'Fast online HTML to PDF conversion',
  'Free HTML to PDF converter',
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'HTML to PDF Converter – Convert HTML Files to PDF',
      description:
        'Convert HTML to PDF online for free. Upload HTML or HTM files and create PDF documents while preserving supported text, styling, links, and layout.',
      inLanguage: 'en',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: 'FreePDFConvert',
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#converter`,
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
          name: 'HTML to PDF',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#converter`,
      name: 'HTML to PDF Converter',
      url: PAGE_URL,
      description:
        'Online HTML to PDF converter for converting HTML and HTM documents into PDF files.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements:
        'Requires a modern web browser with JavaScript enabled.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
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
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Main Converter */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="html-to-pdf-heading"
        >
          <ToolConverter
            slug="html-to-pdf"
            headline="HTML to PDF Converter"
            description="Convert HTML and HTM files into clean, formatted PDF documents online."
            icon="FileCode"
            accept=".html,.htm"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

      

        {/* How To */}
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
    {/* Related Tools */}
        <ToolsGrid
          heading="Related PDF & HTML Tools"
          currentSlug="html-to-pdf"
          theme={THEME}
        />
        {/* Main SEO Introduction */}

        {/* Features */}
        <Features
          features={FEATURES}
          theme={THEME}
        />
         <InternalResourceLinks
  currentSlug="html-to-pdf"
theme={THEME}
/>
<section
  className="mx-auto max-w-[960px] px-5 pb-12"
  aria-labelledby="html-to-pdf-heading"
>
  <div className="max-w-none">
    <h1
      id="html-to-pdf-heading"
      className="mb-5 text-3xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}
    >
      HTML to PDF Converter
    </h1>

    <p className="mb-5 text-base leading-7 text-slate-600">
      Convert HTML to PDF online with this simple HTML to PDF
      converter. Upload an HTML or HTM file and turn it into a
      PDF document that is easy to share, print, save, or archive.
    </p>

    <p className="text-base leading-7 text-slate-600">
      Convert HTML documents into web-ready PDF files while
      preserving supported content such as text, images, links,
      CSS styling, and document layout.
    </p>
  </div>
</section>
       <section className="mx-auto max-w-[960px] px-5 py-12">
  <div className="max-w-none">

    <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
      How to Convert HTML to PDF
    </h2>

    <p className="mb-5 text-base leading-7 text-slate-600">
      To convert HTML to PDF, upload your HTML or HTM document above,
      start the conversion, and download the generated PDF. The process
      lets you create a PDF from an HTML document without manually
      recreating the content.
    </p>

    <ol className="mb-8 list-decimal space-y-2 pl-6 text-base leading-7 text-slate-600">
      <li>Upload your HTML or HTM file.</li>
      <li>Start the HTML to PDF conversion.</li>
      <li>Download your converted PDF file.</li>
    </ol>

    <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
      Convert HTML File to PDF
    </h2>

    <p className="mb-8 text-base leading-7 text-slate-600">
      Converting an HTML file to PDF is useful when you need a fixed
      document that can be shared, printed, stored, or viewed across
      different devices.
    </p>

    <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
      HTML to PDF Online
    </h2>

    <p className="mb-8 text-base leading-7 text-slate-600">
      This online HTML to PDF converter works with common HTML and HTM
      files. Upload your document and create a PDF directly through
      your browser.
    </p>

    <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
      Convert HTML and HTM Files
    </h2>

    <p className="mb-8 text-base leading-7 text-slate-600">
      HTML and HTM are commonly used file extensions for web documents.
      Both can contain structured content and CSS styling. You can
      upload either file type to convert the document into PDF format.
    </p>

    <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}>
      Save HTML as PDF
    </h2>

    <p className="text-base leading-7 text-slate-600">
      Saving HTML as PDF can make web-based documents easier to share,
      print, archive, and distribute.
    </p>

  </div>
</section>
        {/* FAQ */}
        <FAQ_html_to_pdf
          faqs={FAQS}
          theme={THEME}
        />

    
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}