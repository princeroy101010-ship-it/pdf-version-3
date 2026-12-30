import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_webp_to_pdf, FAQS } from '@/components/faq/Faqwebp-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://freepdfconvert.io';

const PAGE_URL = `${SITE_URL}/webp-to-pdf`;

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

/*
 * Primary keyword:
 *   webp to pdf
 *
 * Secondary keyword cluster:
 *   convert webp to pdf
 *   webp to pdf converter
 *   online webp to pdf converter
 *   multiple webp to pdf
 *   turn webp to pdf
 *
 * Question cluster:
 *   how to convert a webp to pdf
 *   how to change webp to pdf
 *   how to convert webp to pdf
 *   how do you convert webp to pdf
 */

export const metadata = {
  title: 'WEBP to PDF Converter – Convert WEBP to PDF Online',
  
  description:
    'Convert WEBP images to PDF online for free. Upload one or multiple WEBP files, arrange them in order, and create a PDF quickly without installing software.',

  keywords: [
    'webp to pdf',
    'convert webp to pdf',
    'webp to pdf converter',
    'online webp to pdf converter',
    'convert webp to pdf online',
    'multiple webp to pdf',
    'turn webp to pdf',
    'webp to pdf converter free',
    'how to convert a webp to pdf',
    'how to change webp to pdf',
    'how to convert webp to pdf',
  ],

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
    type: 'website',
    url: PAGE_URL,
    title: 'WEBP to PDF Converter – Convert WEBP to PDF Online',
    description:
      'Convert one or multiple WEBP images to PDF online. Arrange your images and create a PDF quickly without installing software.',
    siteName: 'https://freepdfconvert.io',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'WEBP to PDF Converter – Convert WEBP to PDF Online',
    description:
      'Convert WEBP images to PDF online. Upload multiple WEBP files, arrange them, and create your PDF.',
  },
};

const FORMATS = [
  'WEBP',
  
];

const HOW_TO = [
  'Upload one or multiple WEBP images.',
  'Arrange the WEBP files in the order you want them to appear.',
  'Convert the WEBP images to PDF and download your finished document.',
];

const FEATURES = [
  'Convert WEBP to PDF online',
  'Multiple WEBP image support',
  'Combine multiple WEBP files into one PDF',
  'Preserve image quality',
  'Simple browser-based conversion',
  'No software installation required',
];



const RELATED = [
  'pdf-to-webp',
  'jpg-to-pdf',
  'png-to-pdf',
  'webp-to-jpg',
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: 'WEBP to PDF Converter – Convert WEBP to PDF Online',
    description:
      'Convert one or multiple WEBP images to PDF online.',
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: 'https://freepdfconvert.io',
    },
    breadcrumb: {
      '@id': `${PAGE_URL}#breadcrumb`,
    },
    mainEntity: {
      '@id': `${PAGE_URL}#converter`,
    },
  },

  {
    '@context': 'https://schema.org',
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
        name: 'WEBP to PDF',
        item: PAGE_URL,
      },
    ],
  },

  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${PAGE_URL}#converter`,
    name: 'WEBP to PDF Converter',
    url: PAGE_URL,
    description:
      'Online tool for converting one or multiple WEBP images into PDF documents.',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and a modern web browser.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  },

  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${PAGE_URL}#faq`,
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  },
];

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      {/* =========================================================
          PRIMARY TOOL
      ========================================================= */}

      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="webp-to-pdf-heading"
        >
          <ToolConverter
            slug="webp-to-pdf"
            headline="WEBP to PDF Converter"
            description="Convert WEBP images to PDF online. Upload one or multiple WEBP files, arrange them, and create a PDF in seconds."
            icon="Image"
            accept=".webp"
            multiple={true}
            formats={FORMATS}
            theme={THEME}
          />
        </section>


        {/* =======================================================
            HOW TO
        ======================================================= */}

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
    <ToolsGrid
          heading="Related Image & PDF Tools"
          currentSlug="webp-to-pdf"
          theme={THEME}
        />

        {/* =======================================================
            SEO CONTENT
        ======================================================= */}

    

        {/* =======================================================
            FEATURES
        ======================================================= */}

        <Features
          features={FEATURES}
          theme={THEME}
        />
                    <PageThemeSync theme={THEME} />

        {/* =======================================================
            FAQ
        ======================================================= */}
<section
  className="mx-auto max-w-[960px] px-5 py-12"
  aria-labelledby="convert-webp-heading"
>
  <div className="max-w-none">
    <h2
      id="convert-webp-heading"
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Convert WEBP to PDF
    </h2>

    <p className="mb-6 leading-7">
      Need to turn a WEBP image into a PDF? This WEBP to PDF
      converter lets you convert WEBP files directly online.
      Upload your image, arrange your files if you are converting
      multiple images, and create a PDF without installing
      additional software.
    </p>

    <p className="mb-6 leading-7">
      The converter is designed for common WEBP-to-PDF tasks,
      including turning website images, screenshots, graphics,
      and other WEBP files into a shareable PDF document.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert Multiple WEBP Images to One PDF
    </h2>

    <p className="mb-6 leading-7">
      If you have several WEBP images, you can upload multiple
      files and arrange them in the order you want. The images
      can then be combined into a single PDF, which is useful
      for sharing image collections, creating simple documents,
      and organizing screenshots.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      WEBP to PDF Online Without Installing Software
    </h2>

    <p className="mb-6 leading-7">
      An online WEBP to PDF converter can be useful when you
      need a quick way to change an image into a PDF from a
      desktop or mobile browser. Instead of installing a
      dedicated image conversion application, upload the WEBP
      file here and create your PDF online.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Why Convert WEBP Images to PDF?
    </h2>

    <p className="mb-6 leading-7">
      WEBP is optimized for efficient web delivery, while PDF
      is widely used for documents, sharing, printing, and
      archiving. Converting WEBP to PDF can make an image easier
      to include in document-based workflows or share as a
      standard PDF file.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      WEBP vs PDF
    </h2>

    <p className="leading-7">
      WEBP is primarily an image format, whereas PDF is a
      document format that can contain images, text, and other
      content. If your goal is to package one or more WEBP
      images into a document that is easy to share or print,
      converting WEBP to PDF can be a practical option.
    </p>
  </div>
</section>
        <section
          id="faq"
          aria-labelledby="webp-faq-heading"
        >
            <InternalResourceLinks
  currentSlug="webp-to-pdf"
  theme={THEME}
/>
          <FAQ_webp_to_pdf
            faqs={FAQS}
            theme={THEME}
          />
        </section>

        {/* =======================================================
            RELATED TOOLS
        ======================================================= */}

    
      
      </main>

      <SiteFooter theme={THEME}/>

      {/* =========================================================
          JSON-LD
      ========================================================= */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
    </div>
  );
}