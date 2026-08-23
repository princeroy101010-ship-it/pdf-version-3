import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_pdf_to_html, FAQS } from '@/components/faq/Faqpdf-to-html';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const PAGE_URL = '/pdf-to-html';

const PAGE_TITLE = 'PDF to HTML Converter — Convert PDF to HTML Online';

const PAGE_DESCRIPTION =
  'Convert PDF to HTML online for free. Turn PDF documents into structured HTML with text, images, links, and page layout preserved.';

export const metadata = {
  title: PAGE_TITLE,

  description: PAGE_DESCRIPTION,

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
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },

  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF', 'HTML'];

const HOW_TO = [
  'Upload your PDF file to the PDF to HTML converter',
  'Start the PDF to HTML conversion',
  'Download the converted HTML file or HTML package',
];

const FEATURES = [
  'Converts PDF documents to HTML',
  'Preserves text and document structure',
  'Extracts images and hyperlinks',
  'Creates clean HTML output',
  'Works online without installing software',
  'Fast PDF to HTML conversion',
];

/*
 * JSON-LD
 *
 * We use WebPage + BreadcrumbList + FAQPage.
 *
 * FAQPage markup is included because the questions and answers are
 * genuinely visible on the page. Google currently limits FAQ rich
 * results mainly to authoritative government and health sites, so
 * this markup should not be added with the expectation of an FAQ
 * rich-result display on a normal converter website.
 */

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: 'en',
      isPartOf: {
        '@type': 'WebSite',
        name: 'Online File Converter',
      },
      mainEntity: {
        '@type': 'WebApplication',
        name: 'PDF to HTML Converter',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        description:
          'Online tool for converting PDF documents into HTML.',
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
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PDF to HTML',
        },
      ],
    },

    {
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
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <SiteHeader theme={THEME} />

      {/* Primary tool / main search intent */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-to-html-heading"
        >
          <ToolConverter
            slug="pdf-to-html"
            headline="PDF to HTML Converter"
            description="Convert PDF to HTML online and turn PDF documents into structured, editable web content."
            icon="FileCode"
            accept=".pdf"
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
          heading="Related PDF & HTML Tools"
          currentSlug="pdf-to-html"
          theme={THEME}
        />
                    <PageThemeSync theme={THEME} />

        <Features
          features={FEATURES}
          theme={THEME}
        />
         <InternalResourceLinks
  currentSlug="pdf-to-html"
theme={THEME}
/>
   <section className="mx-auto max-w-[960px] px-5 pb-10">
  <div className="max-w-none">
    <h1
      id="pdf-to-html-heading"
      className="mb-4 text-3xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}
    >
      PDF to HTML Converter
    </h1>

    <p className="mb-4 text-base leading-7 text-slate-600">
      Convert PDF to HTML online with this simple PDF to HTML converter.
      Upload a PDF document and turn it into HTML that can be edited,
      reused, or published on the web.
    </p>

    <p className="text-base leading-7 text-slate-600">
      Convert PDF documents into web-ready HTML while preserving useful
      content such as text, images, links, and document structure. This
      PDF to HTML converter is useful for website publishing, content
      reuse, editing, and web development.
    </p>
  </div>
</section>
        <FAQ_pdf_to_html
          faqs={FAQS}
          theme={THEME}
        />
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}