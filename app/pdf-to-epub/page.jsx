import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import {HowTo} from '@/components/how-to';
import {Features} from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_pdf_to_epub,FAQS } from '@/components/faq/Faqpdf-to-epub';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';


const SITE_URL='https://freepdfconvert.io'

export const metadata = {
  title: 'PDF to EPUB Converter – Convert PDF to EPUB Free Online',
  description:
    'Convert PDF to EPUB online for free. Use our PDF to EPUB converter to turn PDF books and documents into reflowable EPUB eBooks for Apple Books, Kobo, Nook and other e-readers.',
  alternates: {
    canonical: '/pdf-to-epub',
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  openGraph: {
    title: 'PDF to EPUB Converter – Convert PDF to EPUB Free Online',
    description:
      'Convert PDF files to EPUB eBooks online for free. Create reflowable EPUB files for reading on phones, tablets and e-readers.',
    type: 'website',
    url: '/pdf-to-epub',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PDF to EPUB Converter – Convert PDF to EPUB Free Online',
    description:
      'Convert PDF to EPUB online for free with our fast PDF to EPUB converter.',
  },
};

const THEME = {
  primary: '#E67E22',
  light: '#FDF5EB',
};

const FORMATS = ['PDF', 'EPUB'];

const HOW_TO = [
  'Upload your PDF file or PDF book.',
  'Choose your EPUB conversion options if available.',
  'Start the PDF to EPUB conversion.',
  'Download your converted EPUB eBook.',
];

const FEATURES = [
  'Free PDF to EPUB converter',
  'Reflowable EPUB eBook output',
  'Preserves headings and document structure',
  'Works with books and standard PDF documents',
  'Optimized for phones, tablets and e-readers',
  'No registration required',
];



const RELATED = [
  'epub-to-pdf',
  'pdf-to-mobi',
  'mobi-to-pdf',
  'pdf-to-txt',
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/pdf-to-epub#webpage`,
      url: `${SITE_URL}/pdf-to-epub`,
      name: 'PDF to EPUB Converter – Convert PDF to EPUB Free Online',
      description:
        'Free online PDF to EPUB converter for converting PDF books and documents into reflowable EPUB eBooks.',
      isPartOf: {
        '@id': `${SITE_URL}/#website`,
      },
      mainEntity: {
        '@id': `${SITE_URL}/pdf-to-epub#software`,
      },
    },

    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/pdf-to-epub#software`,
      name: 'PDF to EPUB Converter',
      url: `${SITE_URL}/pdf-to-epub`,
      description:
        'Online PDF to EPUB converter for converting PDF documents and books into EPUB eBook format.',
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'Document Converter',
      operatingSystem: 'Any',
      browserRequirements: 'Requires a modern web browser',
      featureList: [
        'Convert PDF to EPUB',
        'PDF to EPUB converter',
        'Convert PDF books to EPUB',
        'Create reflowable EPUB eBooks',
      ],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },

    {
      '@type': 'HowTo',
      '@id': `${SITE_URL}/pdf-to-epub#howto`,
      name: 'How to Convert PDF to EPUB',
      description:
        'Follow these steps to convert a PDF document or book to EPUB format.',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Upload your PDF',
          text: 'Upload the PDF document or book you want to convert.',
        },
        {
          '@type': 'HowToStep',
          name: 'Choose EPUB',
          text: 'Select EPUB as the output format if conversion options are provided.',
        },
        {
          '@type': 'HowToStep',
          name: 'Convert PDF to EPUB',
          text: 'Start the PDF to EPUB conversion.',
        },
        {
          '@type': 'HowToStep',
          name: 'Download the EPUB',
          text: 'Download the converted EPUB eBook.',
        },
      ],
    },

    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/pdf-to-epub#faq`,
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },

    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/pdf-to-epub#breadcrumbs`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PDF to EPUB Converter',
          item: `${SITE_URL}/pdf-to-epub`,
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
          __html: JSON.stringify(structuredData),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary SEO / converter section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-to-epub-title"
        >
          <ToolConverter
            slug="pdf-to-epub"
            headline="PDF to EPUB Converter"
            description="Convert PDF to EPUB online for free. Turn PDF books and documents into reflowable EPUB eBooks for reading on phones, tablets and compatible e-readers."
            icon="FileText"
            accept=".pdf,application/pdf"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

      

        <HowTo steps={HOW_TO} theme={THEME} />
  <ToolsGrid
          heading="Related File Conversion Tools"
          currentSlug="pdf-to-epub"
           theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
        <Features features={FEATURES} theme={THEME} />
        <InternalResourceLinks
  currentSlug="pdf-to-epub"
theme={THEME}
/>
{/* Search-intent content */}
<section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="max-w-none">
    <h1
      id="pdf-to-epub-title"
      className="mb-4 text-3xl font-bold leading-tight" style={{ color: THEME.primary }}
    >
      PDF to EPUB Converter – Convert PDF to EPUB Online
    </h1>

    <p className="mb-8 text-base leading-7">
      Need to convert PDF to EPUB? Use this free PDF to EPUB converter
      to turn supported PDF documents and books into EPUB eBooks.
      EPUB uses a reflowable format that can make reading more
      comfortable across phones, tablets and compatible e-readers.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Convert PDF to EPUB Online
    </h2>

    <p className="mb-8 text-base leading-7">
      Our PDF to EPUB converter is designed for a simple conversion
      workflow: upload a PDF, start the conversion, and download the
      resulting EPUB file. You can use it for PDF books, documents and
      other supported files that you want to read in an EPUB-compatible
      application.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      How to Convert PDF to EPUB
    </h2>

    <ol className="mb-8 list-decimal space-y-2 pl-6 text-base leading-7">
      <li>Upload your PDF file or PDF book.</li>
      <li>Select EPUB as the output format when available.</li>
      <li>Start the PDF to EPUB conversion.</li>
      <li>Download your converted EPUB eBook.</li>
    </ol>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Why Convert PDF to EPUB?
    </h2>

    <p className="mb-8 text-base leading-7">
      PDF is usually designed around a fixed page layout, while EPUB
      is designed for reflowable reading. Converting a PDF to EPUB can
      make text more adaptable to different screen sizes and reading
      environments.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      PDF to EPUB Converter Features
    </h2>

    <ul className="mb-8 list-disc space-y-2 pl-6 text-base leading-7" >
      <li>Convert PDF files to EPUB format.</li>
      <li>Create reflowable EPUB eBooks.</li>
      <li>Convert supported PDF books and documents.</li>
      <li>Read converted EPUB files on compatible applications.</li>
      <li>Use the converter without creating an account.</li>
    </ul>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      PDF to EPUB vs. Other eBook Formats
    </h2>

    <p className="text-base leading-7">
      EPUB is widely used for reflowable digital books. If you need a
      different output format, you can also use the related conversion
      tools on this website.
    </p>
  </div>
</section>
        <FAQ_pdf_to_epub faqs={FAQS} theme={THEME} />

      

   
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}