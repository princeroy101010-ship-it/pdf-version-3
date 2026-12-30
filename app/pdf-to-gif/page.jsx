import { SiteHeader } from '@/components/site-header';
import {SiteFooter} from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_pdf_to_gif, FAQS } from '@/components/faq/Faqpdf-to-gif';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://freepdfconvert.io';

const PAGE_URL = `${SITE_URL}/pdf-to-gif`;

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['PDF', 'GIF'];

const HOW_TO = [
  'Upload your PDF file to the PDF to GIF converter.',
  'Choose the PDF pages and GIF conversion settings you need.',
  'Convert the PDF pages into GIF images.',
  'Download your GIF files when the conversion is complete.',
];

const FEATURES = [
  'Convert PDF to GIF online',
  'Convert PDF pages to GIF images',
  'Create animated GIFs from PDF pages',
  'Works with modern browsers',
  'Simple drag-and-drop PDF upload',
  'No desktop software required',
  'Fast browser-based conversion',
  'Free online PDF to GIF converter',
];



const RELATED = [
  'pdf-to-jpg',
  'pdf-to-png',
  'convert-images',
  'ppt-to-images',
];

const JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: 'PDF to GIF Converter',
    description:
      'Convert PDF pages to GIF images online. Create GIF files from PDF pages, including animated GIFs when supported.',
    inLanguage: 'en',
    isPartOf: {
      '@type': 'WebSite',
      url: SITE_URL,
    },
    breadcrumb: {
      '@id': `${PAGE_URL}#breadcrumb`,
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
        name: 'PDF to GIF',
        item: PAGE_URL,
      },
    ],
  },

  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${PAGE_URL}#application`,
    name: 'PDF to GIF Converter',
    url: PAGE_URL,
    description:
      'Online PDF to GIF converter for converting PDF pages into GIF images and animated GIFs.',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires a modern web browser',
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

export const metadata = {
  title: 'PDF to GIF Converter: Convert PDF to GIF Online Free',
  description:
    'Convert PDF to GIF online for free. Turn PDF pages into GIF images or create an animated GIF from PDF pages. Fast, simple and browser-based.',
  alternates: {
    canonical: '/pdf-to-gif',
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
    title: 'PDF to GIF Converter: Convert PDF to GIF Online Free',
    description:
      'Convert PDF pages to GIF images online. Create animated GIFs from PDF pages with an easy browser-based converter.',
    siteName: 'Your Website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'PDF to GIF Converter: Convert PDF to GIF Online Free',
    description:
      'Convert PDF pages to GIF images or create an animated GIF online.',
  },
};

function JsonLd() {
  return (
    <>
      {JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      ))}
    </>
  );
}

export default function Page() {
  return (
    <>
      <JsonLd />

      <div className='bg-[#FDF0EC]'>
        <SiteHeader theme={THEME} />

        <main>
          {/* MAIN TOOL */}
          <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
            <div className="mb-8 text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: THEME.primary }}>
                PDF to GIF Converter
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-gray-600">
                Convert PDF to GIF online for free. Turn PDF pages into GIF
                images or create an animated GIF from multiple PDF pages.
              </p>
            </div>

            <ToolConverter
              slug="pdf-to-gif"
              headline="PDF to GIF Converter"
              description="Convert PDF pages to GIF images online. Create static or animated GIFs from your PDF."
              icon="Image"
              accept=".pdf"
              multiple={false}
              formats={FORMATS}
              theme={THEME}
            />
          </section>

      {/* SHORT ANSWER / SEARCH INTENT */}
<section className="mx-auto max-w-[900px] px-5 pb-12">
  <div className="rounded-2xl border bg-white p-6 shadow-sm">
    <h2
      className="text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to convert PDF to GIF
    </h2>

    <p className="mt-3 leading-7 text-gray-600">
      To convert PDF to GIF, upload your PDF file above, choose the
      pages or conversion settings you need, and start the
      conversion. Each PDF page can be converted into a GIF image,
      while multiple pages can be combined into an animated GIF
      where supported.
    </p>

    <ol className="mt-5 list-decimal space-y-2 pl-6 text-gray-700">
      <li>Upload your PDF file.</li>
      <li>Select the pages and GIF settings.</li>
      <li>Convert the PDF pages to GIF.</li>
      <li>Download your GIF image files.</li>
    </ol>
  </div>
</section>

        

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
          
                    <PageThemeSync theme={THEME} />

             <ToolsGrid
                heading="Related Tools"
                currentSlug="pdf-to-gif"
                theme={THEME}
              />

        {/* SEO CONTENT */}
<section className="mx-auto max-w-[900px] px-5 py-12">
  <article className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert PDF to GIF online
    </h2>

    <p className="mb-6 leading-7">
      Need to convert a PDF into GIF images? Our PDF to GIF converter
      lets you convert PDF pages into GIF files directly from your
      browser. You can use it when you need individual GIF images
      from a document or want to turn multiple PDF pages into an
      animated GIF.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      PDF to GIF format
    </h2>

    <p className="mb-6 leading-7">
      PDF and GIF are different file formats. PDF is primarily used
      for documents and page layouts, while GIF is an image format
      commonly used for simple graphics and animations. When you
      convert PDF to GIF, each selected PDF page is rendered as a GIF
      image.
    </p>

    <p className="mb-6 leading-7">
      Converting PDF to GIF format can be useful for website
      graphics, previews, tutorials, presentations, documentation,
      social media content and other situations where an image is
      easier to use than a PDF document.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert PDF to animated GIF
    </h2>

    <p className="mb-6 leading-7">
      If your PDF contains multiple pages, those pages can be used as
      frames for an animated GIF. A PDF-to-animated-GIF workflow is
      useful when you want to show several pages as a simple
      slideshow or looping animation.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      PDF to GIF converter online
    </h2>

    <p className="mb-6 leading-7">
      An online PDF to GIF converter is convenient when you do not
      want to install desktop software. You can open the converter in
      a modern browser, upload your PDF, convert the required pages
      and download the GIF output.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      PDF to GIF on Windows and Mac
    </h2>

    <p className="mb-6 leading-7">
      You can convert PDF to GIF on Windows or Mac using a modern web
      browser. The conversion process does not require a separate
      Windows or Mac application. Upload the PDF and use the
      conversion tool above.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      When should you convert PDF to GIF?
    </h2>

    <ul className="mb-6 list-disc space-y-2 pl-6">
      <li>Creating GIF previews of PDF pages</li>
      <li>Sharing document pages as images</li>
      <li>Creating simple animated page previews</li>
      <li>Using PDF pages in web content</li>
      <li>Creating visual demonstrations from documents</li>
      <li>Turning a multi-page PDF into an animated sequence</li>
    </ul>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      PDF to GIF vs GIF to PDF
    </h2>

    <p className="leading-7">
      PDF to GIF converts document pages into GIF images. GIF to PDF
      does the opposite by placing GIF images into a PDF document.
      Choose the conversion direction based on the file you have and
      the format you need.
    </p>
  </article>
</section>

          <Features
            features={FEATURES}
            theme={THEME}
          />

          {/* FAQ */}
          <section className="mx-auto max-w-[900px] px-5 py-12">
        

            <FAQ_pdf_to_gif
              faqs={FAQS}
              theme={THEME}
            />
          </section>

    

        </main>

        <SiteFooter theme={THEME}/>
      </div>
    </>
  );
}