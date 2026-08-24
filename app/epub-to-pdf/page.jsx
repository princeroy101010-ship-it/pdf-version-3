import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_epub_to_pdf, FAQS } from '@/components/faq/Faqepub-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const PAGE_URL = '/epub-to-pdf';

export const metadata = {
  title: 'EPUB to PDF Converter – Free EPUB to PDF Online',
  description:
    'Convert EPUB to PDF online for free. Change EPUB books to PDF in seconds while preserving text, images, chapters, and readable page layouts.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'EPUB to PDF Converter – Free EPUB to PDF Online',
    description:
      'Convert EPUB books to PDF online for free. Fast, simple conversion with readable layouts, images, and chapter structure preserved.',
    type: 'website',
    url: PAGE_URL,
  },
  twitter: {
    card: 'summary',
    title: 'EPUB to PDF Converter – Free EPUB to PDF Online',
    description:
      'Convert EPUB books to PDF online for free with a fast, simple EPUB to PDF converter.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const THEME = {
  primary: '#E67E22',
  light: '#FDF5EB',
};

const FORMATS = ['EPUB'];

const HOW_TO = [
  'Upload your EPUB eBook file.',
  'Click Convert to PDF to change the EPUB into a PDF.',
  'Download your converted PDF file.',
];

const FEATURES = [
  'Free EPUB to PDF conversion',
  'Fast online EPUB conversion',
  'Readable PDF page layouts',
  'EPUB images and illustrations preserved',
  'Chapter structure and bookmarks preserved',
  'Works on desktop, tablet, and mobile devices',
  'No software installation required',
  'Simple browser-based conversion',
];


const RELATED = [
  'pdf-to-epub',
  'mobi-to-pdf',
  'ebooks-to-pdf',
  'txt-to-pdf',
];

const SEO_CONTENT = {
  intro: `
    Convert EPUB to PDF online with a simple, fast EPUB to PDF converter.
    Upload an EPUB eBook, convert it to a readable PDF document, and download
    the finished file without installing desktop conversion software.
  `,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'EPUB to PDF Converter – Free EPUB to PDF Online',
      description:
        'Convert EPUB books to PDF online for free with a fast EPUB to PDF converter.',
      inLanguage: 'en-US',
      isPartOf: {
        '@type': 'WebSite',
        name: 'https://freepdfconvert.io',
        url: '/',
      },
    },

    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#application`,
      name: 'EPUB to PDF Converter',
      description:
        'Online tool for converting EPUB eBooks into PDF documents.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to convert EPUB to PDF',
      description:
        'Convert an EPUB eBook into a PDF document online in a few steps.',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload your EPUB file',
          text: 'Upload the EPUB eBook you want to convert.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Choose PDF settings',
          text: 'Select your preferred PDF page or paper settings when available.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Convert EPUB to PDF',
          text: 'Click the Convert to PDF button to start the conversion.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Download the PDF',
          text: 'Download the converted PDF eBook.',
        },
      ],
    },

    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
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
          name: 'EPUB to PDF',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Main conversion tool */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="epub-to-pdf-heading"
        >
          <div className="mb-8 text-center">
            <h1
              id="epub-to-pdf-heading"
              className="text-3xl font-bold tracking-tight md:text-4xl"style={{ color: THEME.primary }}
            >
              Free EPUB to PDF Converter
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8">
              Convert EPUB to PDF online for free. Change an EPUB eBook into a
              readable PDF in seconds without installing software.
            </p>
          </div>

          <ToolConverter
            slug="epub-to-pdf"
            headline="Convert EPUB to PDF"
            description="Upload an EPUB eBook and convert it to a PDF document online."
            icon="FileText"
            accept=".epub"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

       



        <HowTo steps={HOW_TO} theme={THEME} />

        <ToolsGrid
          heading="Related eBook & PDF Tools"
          currentSlug="epub-to-pdf"
          theme={THEME}
        />
     
        <Features features={FEATURES} theme={THEME} />
          <InternalResourceLinks
  currentSlug="epub-to-pdf"
theme={THEME}
/>
          <PageThemeSync theme={THEME} />

    {/* Search-intent explanation */}
        <section className="mx-auto max-w-[960px] px-5 pb-12">
          <div className="rounded-2xl border p-6 md:p-8">
            <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
              How to convert EPUB to PDF
            </h2>

            <p className="mt-4 leading-7">
              If you need to change EPUB to PDF for printing, sharing, or
              reading on a device that works better with PDF files, this online
              EPUB to PDF converter provides a simple solution. Upload your
              EPUB book, start the conversion, and download the PDF.
            </p>

            <p className="mt-4 leading-7">
              You can convert an EPUB to PDF without installing a desktop
              application. The resulting PDF is designed to make your eBook
              easier to open, share, print, and read across supported devices.
            </p>
          </div>
        </section>
        {/* Additional keyword-relevant content */}
        <section className="mx-auto max-w-[960px] px-5 py-12">
          <div className="grid gap-8 md:grid-cols-2">
            <article>
              <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
                Change EPUB to PDF online
              </h2>

              <p className="mt-4 leading-7" >
                Changing an EPUB file to PDF is useful when you want a fixed
                document format for printing, sharing, archiving, or reading.
                An EPUB uses a reflowable eBook layout, while PDF provides a
                fixed page layout.
              </p>
            </article>

            <article>
              <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
                Convert EPUB books to PDF for free
              </h2>

              <p className="mt-4 leading-7">
                This free EPUB to PDF converter lets you convert an EPUB eBook
                through your browser. Upload your file, convert it, and
                download the PDF without needing a separate EPUB conversion
                program.
              </p>
            </article>
          </div>
        </section>

        <FAQ_epub_to_pdf faqs={FAQS} theme={THEME} />

    


      
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}