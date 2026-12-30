import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_odp_to_pdf, FAQS } from '@/components/faq/Faqodp-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const PAGE_URL = '/odp-to-pdf';

export const metadata = {
  title: 'ODP to PDF Converter - Free Online ODP to PDF',
  description:
    'Convert ODP files to PDF online for free. Convert OpenOffice and LibreOffice Impress presentations to PDF while preserving slide layouts, images, fonts, and formatting.',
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
    title: 'ODP to PDF Converter - Free Online ODP to PDF',
    description:
      'Convert ODP files to PDF online for free. Preserve presentation layouts, images, fonts, and formatting.',
    type: 'website',
    url: PAGE_URL,
  },
  twitter: {
    card: 'summary',
    title: 'ODP to PDF Converter - Free Online ODP to PDF',
    description:
      'Convert ODP presentations to PDF online for free.',
  },
};

const THEME = {
  primary: '#1565C0',
  light: '#EBF2FB',
};

const FORMATS = ['ODP', 'PDF'];

const HOW_TO = [
  'Upload your ODP presentation file.',
  'Click Convert to PDF to start the conversion.',
  'Download your converted PDF presentation.',
];

const FEATURES = [
  'Preserves slide layouts and formatting',
  'Supports OpenOffice and LibreOffice Impress files',
  'Preserves images, text, fonts, and presentation graphics',
  'Fast online ODP to PDF conversion',
  'Works across desktop and mobile devices',
  'No OpenOffice or LibreOffice installation required',
  'Free online ODP to PDF converter',
  'Secure file processing',
];



const RELATED = [
  'powerpoint-to-pdf',
  'openoffice-to-pdf',
  'odt-to-pdf',
  'pdf-to-powerpoint',
];

const faqSchema = FAQS.map((faq) => ({
  '@type': 'Question',
  name: faq.q,
  acceptedAnswer: {
    '@type': 'Answer',
    text: faq.a,
  },
}));

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'ODP to PDF Converter',
    description:
      'Free online ODP to PDF converter for OpenOffice and LibreOffice Impress presentations.',
    url: PAGE_URL,
    inLanguage: 'en-US',
    breadcrumb: {
      '@type': 'BreadcrumbList',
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
          name: 'ODP to PDF',
          item: PAGE_URL,
        },
      ],
    },
  },

  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'ODP to PDF Converter',
    description:
      'Online converter for converting ODP presentation files to PDF.',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Windows, macOS, Linux, Android, iOS',
    browserRequirements: 'Requires a modern web browser',
    url: PAGE_URL,
    featureList: [
      'ODP to PDF conversion',
      'Online ODP converter',
      'OpenOffice presentation conversion',
      'LibreOffice Impress conversion',
      'PDF presentation export',
    ],
  },

  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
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
        name: 'ODP to PDF',
        item: PAGE_URL,
      },
    ],
  },

  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqSchema,
  },
];

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      {/* Structured data */}
      {jsonLd.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}

      {/* Main converter / primary keyword target */}
      <main>
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <ToolConverter
            slug="odp-to-pdf"
            headline="ODP to PDF Converter"
            description="Convert ODP files to PDF online for free. Upload an OpenOffice or LibreOffice Impress presentation and download a PDF while preserving your slide layout and formatting."
            icon="Presentation"
            accept=".odp"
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
          heading="Related PDF Converters"
          currentSlug="odp-to-pdf"
            theme={THEME}

        />
                  <PageThemeSync theme={THEME} />
        
        <Features
          features={FEATURES}
          theme={THEME}
        />
          <InternalResourceLinks
  currentSlug="odp-to-pdf"
theme={THEME}
/>
{/* Supporting SEO content */}
<section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="max-w-none">
    <h2 className="mb-4 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Convert ODP to PDF Online
    </h2>

    <p className="mb-6 text-base leading-7">
      Need to convert an ODP file to PDF? Use this free online ODP to
      PDF converter to turn OpenOffice and LibreOffice Impress
      presentations into easy-to-share PDF documents.
    </p>

    <p className="mb-8 text-base leading-7">
      An ODP file is commonly used by OpenOffice Impress and
      LibreOffice Impress. Converting ODP to PDF makes your
      presentation easier to view, share, print, and open on devices
      that do not have presentation software installed.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Free ODP to PDF Converter
    </h2>

    <p className="mb-8 text-base leading-7">
      This online ODP to PDF converter lets you convert an ODP
      presentation without installing OpenOffice or LibreOffice.
      Upload your ODP file, start the conversion, and download the
      resulting PDF.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      How to Convert an ODP File to PDF
    </h2>

    <ol className="mb-8 list-decimal space-y-2 pl-6 text-base leading-7">
      <li>Upload your ODP presentation file.</li>
      <li>Start the ODP to PDF conversion.</li>
      <li>Wait for the conversion to finish.</li>
      <li>Download your PDF presentation.</li>
    </ol>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Convert OpenOffice and LibreOffice ODP Files
    </h2>

    <p className="mb-8 text-base leading-7">
      ODP is the OpenDocument Presentation format used by applications
      such as OpenOffice Impress and LibreOffice Impress. Converting
      ODP to PDF creates a portable document that is easier to share
      and print while keeping the presentation content in a fixed
      layout.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight"style={{ color: THEME.primary }}>
      Why Convert ODP to PDF?
    </h2>

    <ul className="list-disc space-y-2 pl-6 text-base leading-7">
      <li>Share presentations without requiring Impress.</li>
      <li>Make slides easier to view on different devices.</li>
      <li>Create a print-friendly presentation document.</li>
      <li>Preserve presentation pages in a fixed PDF format.</li>
      <li>Send presentations to users who do not have OpenOffice.</li>
    </ul>
  </div>
</section>
        <FAQ_odp_to_pdf
          faqs={FAQS}
          theme={THEME}
        />

      

    
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}