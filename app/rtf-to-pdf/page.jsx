import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_rtf_to_pdf } from '@/components/faq/Faqrtf-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const PAGE_URL = 'https://freepdfconvert.io/rtf-to-pdf';

export const metadata = {
  title: 'RTF to PDF Converter – Free Online RTF to PDF',
  description:
    'Convert RTF to PDF online for free. Change Rich Text Format files to PDF while preserving text formatting, fonts, colors, and images.',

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
    type: 'website',
    url: PAGE_URL,
    title: 'RTF to PDF Converter – Free Online RTF to PDF',
    description:
      'Convert RTF files to PDF online for free while preserving text formatting, fonts, colors, and images.',
    siteName: 'FreePDFConvert',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'RTF to PDF Converter – Free Online RTF to PDF',
    description:
      'Convert RTF to PDF online for free. Preserve formatting, fonts, colors, and images.',
    creator: '@freepdfconvert',
  },
};

const THEME = {
  primary: '#2B579A',
  light: '#EFF4FB',
};

const FORMATS = ['RTF', 'PDF'];

const HOW_TO = [
  'Upload your RTF file',
  'Click Convert to PDF',
  'Download your converted PDF',
];

const FEATURES = [
  'Preserves Text Formatting',
  'Keeps Fonts, Colors & Styles',
  'Retains Embedded Images',
  'Fast Online RTF to PDF Conversion',
  'No Microsoft Word Required',
  'Free to Use',
];



const RELATED = [
  'pdf-to-rtf',
  'word-to-pdf',
  'odt-to-pdf',
  'txt-to-pdf',
];

/*
 * Structured data
 *
 * Important:
 * Do not add fake ratings, review counts, prices, or other
 * claims that are not actually displayed/verified on the page.
 */

const WEB_APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  '@id': `${PAGE_URL}#webapp`,
  name: 'RTF to PDF Converter',
  url: PAGE_URL,
  description:
    'Free online RTF to PDF converter for converting Rich Text Format documents into PDF files.',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires JavaScript. Requires a modern web browser.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  featureList: [
    'Convert RTF to PDF online',
    'Convert Rich Text Format to PDF',
    'Preserve text formatting',
    'Preserve fonts and colors',
    'Retain embedded images',
  ],
};

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://freepdfconvert.io/',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'RTF to PDF',
      item: PAGE_URL,
    },
  ],
};

const HOW_TO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to convert RTF to PDF',
  description:
    'Convert an RTF document to PDF online in three simple steps.',
  totalTime: 'PT2M',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Upload your RTF file',
      text: 'Select and upload the RTF document you want to convert to PDF.',
      url: `${PAGE_URL}#converter`,
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Convert RTF to PDF',
      text: 'Start the RTF to PDF conversion.',
      url: `${PAGE_URL}#converter`,
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Download the PDF',
      text: 'Download the converted PDF document.',
      url: `${PAGE_URL}#converter`,
    },
  ],
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: a,
    },
  })),
};

const SCHEMAS = [
  WEB_APP_SCHEMA,
  BREADCRUMB_SCHEMA,
  HOW_TO_SCHEMA,
  FAQ_SCHEMA,
];

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {/* Structured Data */}
      {SCHEMAS.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}

      <SiteHeader theme={THEME} />

      <main>
        {/* =========================
            HERO / CONVERTER
        ========================== */}
        <section
          id="converter"
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
        >
          <ToolConverter
            slug="rtf-to-pdf"
            headline="RTF to PDF Converter"
            description="Convert RTF to PDF online for free. Turn Rich Text Format documents into PDF while preserving text formatting, fonts, colors, and images."
            icon="FileText"
            accept=".rtf"
            formats={FORMATS}
            multiple={false}
            theme={THEME}
          />
        </section>

 

        {/* =========================
            HOW TO
        ========================== */}
        <section>
          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>
   <ToolsGrid
          heading="Related PDF & Document Tools"
          currentSlug="rtf-to-pdf"
          theme={THEME}
        />
        {/* =========================
            FEATURES
        ========================== */}
        <section>
          <Features
            features={FEATURES}
            theme={THEME}
          />
        </section>
                    <PageThemeSync theme={THEME} />

 <InternalResourceLinks
  currentSlug="rtf-to-pdf"
theme={THEME}
/>
        {/* =========================
            SEO CONTENT
        ========================== */}
      <section className="mx-auto max-w-[960px] px-5 py-10">
  <article className="max-w-none">
    <h2 className="mb-4 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      RTF to PDF Converter Online
    </h2>

    <p className="mb-6 text-base leading-7">
      Need to convert an RTF file to PDF? FreePDFConvert provides a
      simple online <strong>RTF to PDF converter</strong> that lets
      you convert Rich Text Format documents into PDF files without
      installing desktop software.
    </p>

    <p className="mb-8 text-base leading-7">
      Upload your RTF document, start the conversion, and download
      your PDF. The conversion is designed to retain important
      document formatting, including text styles, fonts, colors, and
      embedded images.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      How to Convert RTF to PDF
    </h2>

    <p className="mb-5 text-base leading-7">
      If you are looking for <strong>how to convert RTF to PDF</strong>,
      the process is straightforward:
    </p>

    <ol className="mb-8 list-decimal space-y-2 pl-6 text-base leading-7">
      <li>
        <strong>Upload your RTF file</strong> using the converter
        above.
      </li>
      <li>
        <strong>Convert the RTF document to PDF</strong> by starting
        the conversion.
      </li>
      <li>
        <strong>Download your PDF</strong> when the conversion is
        complete.
      </li>
    </ol>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      How to Change RTF to PDF Format
    </h2>

    <p className="mb-6 text-base leading-7">
      To <strong>change RTF to PDF format</strong>, you do not need to
      manually recreate your document. An RTF file can be converted
      into a PDF so that it is easier to share, print, archive, and
      view across different devices.
    </p>

    <p className="mb-8 text-base leading-7">
      This online RTF converter is useful when you need to turn a
      Rich Text Format document into a PDF without opening the file in
      Microsoft Word or another document editor.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Convert RTF to PDF Online for Free
    </h2>

    <p className="mb-8 text-base leading-7">
      FreePDFConvert is designed for quick <strong>RTF to PDF online
      </strong> conversion. You can convert your document from a web
      browser and download the resulting PDF without installing a
      separate RTF converter application.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      What Is RTF?
    </h2>

    <p className="mb-8 text-base leading-7">
      RTF stands for <strong>Rich Text Format</strong>. It is a
      document format that supports formatted text, fonts, colors,
      and other basic styling. RTF files can be opened by many
      document applications, but PDF is often more convenient when
      sharing or printing a finished document.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Why Convert RTF to PDF?
    </h2>

    <ul className="mb-8 list-disc space-y-2 pl-6 text-base leading-7">
      <li>PDF is convenient for sharing documents.</li>
      <li>PDF files are widely supported across devices.</li>
      <li>PDF is suitable for printing and archiving.</li>
      <li>PDF helps preserve the appearance of a finished document.</li>
      <li>You can share a PDF without requiring the recipient to use the same document editor.</li>
    </ul>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      RTF to PDF Frequently Asked Questions
    </h2>

    <div className="not-prose">
      <FAQ_rtf_to_pdf
        faqs={FAQS}
        theme={THEME}
      />
    </div>
  </article>
</section>

        {/* =========================
            RELATED TOOLS
        ========================== */}
     

       
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}