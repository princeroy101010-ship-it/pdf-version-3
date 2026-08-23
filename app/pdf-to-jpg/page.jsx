import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_pdf_to_jpg } from '@/components/faq/Faqpdf-to-jpg';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://resourcepool-pool.shop';

export const metadata = {
  title: 'PDF to JPG Converter Free Online | Convert PDF to JPG',
  description:
    'Convert PDF to JPG online for free. Turn PDF pages into high-quality JPG images, extract images from PDFs, and download your files quickly.',
  keywords: [
    'pdf to jpg converter',
    'pdf to jpg',
    'pdf to jpg converter free',
    'pdf to jpg converter online',
    'pdf to jpg converter free online',
    'convert pdf to jpg',
    'convert pdf to jpg online',
    'pdf to jpg online',
    'convert pdf pages to jpg',
    'pdf pages to jpg',
    'pdf to jpg images',
  ],
  alternates: {
    canonical: `${SITE_URL}/pdf-to-jpg`,
  },
  openGraph: {
    title: 'PDF to JPG Converter Free Online',
    description:
      'Convert PDF pages to high-quality JPG images online for free. Fast, simple, and easy to use.',
    url: `${SITE_URL}/pdf-to-jpg`,
    siteName: 'ResourcePool',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'PDF to JPG Converter Free Online',
    description:
      'Convert PDF pages to JPG images online for free.',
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
};

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['PDF', 'JPG', 'JPEG'];

const HOW_TO = [
  'Upload your PDF document',
  'Choose the pages or images you want to convert',
  'Convert your PDF pages into JPG images',
  'Download your JPG images or ZIP archive',
];

const FEATURES = [
  'High-quality JPG image rendering',
  'Convert individual PDF pages',
  'Convert entire PDF documents',
  'Extract images from PDF files',
  'Fast JPG conversion',
  'Download multiple images as a ZIP file',
];



const RELATED = [
  'jpg-to-pdf',
  'pdf-to-png',
  'pdf-to-webp',
  'convert-images',
];

/*
 * Structured data
 *
 * Keep the structured data consistent with what is actually visible
 * and what the tool really does.
 */

const softwareApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'PDF to JPG Converter',
  url: `${SITE_URL}/pdf-to-jpg`,
  description:
    'Online PDF to JPG converter for converting PDF pages into JPG images.',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Windows, macOS, Linux, Android, iOS',
  browserRequirements: 'Requires a modern web browser',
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
      name: 'PDF Tools',
      item: `${SITE_URL}/pdf-tools`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'PDF to JPG Converter',
      item: `${SITE_URL}/pdf-to-jpg`,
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

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to convert PDF to JPG online',
  description:
    'Convert PDF pages into JPG images online using the PDF to JPG converter.',
  step: HOW_TO.map((step, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: step,
  })),
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplicationSchema),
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howToSchema),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary tool section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-to-jpg-heading"
        >
          <ToolConverter
            slug="pdf-to-jpg"
            headline="PDF to JPG Converter Free Online"
            description="Convert PDF pages to high-quality JPG images online for free. Convert individual pages, entire PDF files, or extract images from your PDF."
            icon="Image"
            accept=".pdf"
            multiple={false}
            theme={THEME}
          />
        </section>

       

    

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
                            <PageThemeSync theme={THEME} />
        
 <ToolsGrid
          heading="Related PDF & Image Tools"
          currentSlug="pdf-to-jpg"
          theme={THEME}
        />
        <Features
          features={FEATURES}
          theme={THEME}
        />



 
       <section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="max-w-none">
    <h2 className="mb-4 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Convert PDF to JPG Online
    </h2>

    <p className="mb-6 text-base leading-7">
      Use our <strong>PDF to JPG converter</strong> to turn PDF pages
      into JPG images online. Upload a PDF, select the pages you need,
      and convert them into easy-to-share JPG files.
    </p>

    <p className="mb-8 text-base leading-7">
      This online PDF converter is useful when you need to{' '}
      <strong>convert PDF to JPG</strong> for sharing, presentations,
      websites, documents, printing, or image-based workflows.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      PDF to JPG Converter Features
    </h2>

    <ul className="mb-8 list-disc space-y-2 pl-6 text-base leading-7">
      <li>Convert PDF pages into JPG images.</li>
      <li>
        Convert individual PDF pages when you do not need the entire file.
      </li>
      <li>
        Convert multiple PDF pages into separate JPG files.
      </li>
      <li>
        Extract embedded images from supported PDF documents.
      </li>
      <li>
        Download converted images individually or as a ZIP archive.
      </li>
      <li>
        Use the converter online from a modern web browser.
      </li>
    </ul>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      PDF to JPG for Windows and Mac
    </h2>

    <p className="mb-8 text-base leading-7">
      You can use this online PDF to JPG converter from Windows or Mac
      without installing a desktop PDF conversion program. Open the
      converter in your browser, upload your PDF, choose your desired
      pages, and download the resulting JPG images.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Convert Specific PDF Pages to JPG
    </h2>

    <p className="text-base leading-7">
      If you only need a few pages from a PDF, you do not necessarily
      need to convert the complete document. Select the pages you need
      and convert those PDF pages into separate JPG images.
    </p>
  </div>
</section>

        <FAQ_pdf_to_jpg
          faqs={FAQS}
          theme={THEME}
        />

       

     
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}