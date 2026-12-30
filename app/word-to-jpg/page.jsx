import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_word_to_jpg } from '@/components/faq/Faqword-to-jpg';
import { ToolsGrid } from '@/components/tools-grid';
import Script from 'next/script';
import { PageThemeSync } from '@/context/theme-context';



const PAGE_URL = 'https://freepdfconvert.io/word-to-jpg';

const TITLE = 'Word to JPG Converter – Convert DOCX to JPG Free';

const DESCRIPTION =
  'Convert Word to JPG online for free. Turn DOC and DOCX documents into high-quality JPG images while preserving pages, text, fonts, and formatting.';

const THEME = {
  primary: '#2B579A',
  light: '#EFF4FB'
};

const FORMATS = ['DOC', 'DOCX'];

const HOW_TO = [
  'Upload your Word document (.doc or .docx).',
  'Start the Word to JPG conversion.',
  'Download your JPG images when the conversion is complete.'
];

const FEATURES = [
  'Convert Word documents to JPG images online',
  'Supports DOC and DOCX files',
  'Converts each document page into a JPG image',
  'Preserves text, fonts, images, and page formatting',
  'High-resolution JPG output',
  'No Microsoft Word installation required',
  'Free online Word to JPG converter',
  'Simple and secure document conversion'
];



const RELATED = [
  'word-to-pdf',
  'pdf-to-jpg',
  'pdf-to-html',
  'jpg-to-pdf'
];


const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#webapplication`,
      name: 'Word to JPG Converter',
      url: PAGE_URL,
      description: DESCRIPTION,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      featureList: [
        'Convert DOC to JPG',
        'Convert DOCX to JPG',
        'Convert Word to JPG online',
        'Convert Word document pages to JPG images',
        'Free online document conversion'
      ]
    },

    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://freepdfconvert.io/'
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Word to JPG',
          item: PAGE_URL
        }
      ]
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Convert Word to JPG',
      description:
        'Convert a Word document to JPG images online in three simple steps.',
      totalTime: 'PT2M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload your Word document',
          text: 'Upload a DOC or DOCX Word document to the Word to JPG converter.'
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Convert Word to JPG',
          text: 'Start the conversion to turn the Word document pages into JPG images.'
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Download the JPG images',
          text: 'Download the converted JPG images after the conversion finishes.'
        }
      ]
    },

    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a
        }
      }))
    }
  ]
};


export const metadata = {
  title: TITLE,
  description: DESCRIPTION,

  alternates: {
    canonical: PAGE_URL
  },

  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: 'FreePDFConvert'
  },

  twitter: {
    card: 'summary',
    title: TITLE,
    description: DESCRIPTION
  },

  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1
  }
};


export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />
      <PageThemeSync theme={THEME} />

      {/* Structured data */}
      <Script
        id="word-to-jpg-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
        }}
      />

      {/* Main converter */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="word-to-jpg-heading"
        >
          <ToolConverter
            slug="word-to-jpg"
            headline="Word to JPG Converter"
            description="Convert DOC and DOCX Word documents to high-quality JPG images online for free."
            icon="FileType2"
            accept=".doc,.docx"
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
          heading="Related PDF & Document Tools"
          currentSlug="word-to-jpg"
           theme={THEME}
        />
        <Features
          features={FEATURES}
          theme={THEME}
        />

    {/* SEO content section */}
<section
  className="mx-auto max-w-[960px] px-5 py-12"
  aria-labelledby="word-to-jpg-guide"
>
  <div className="max-w-none">

    <h2
      id="word-to-jpg-guide"
      className="mb-4 text-2xl font-bold leading-tight"
      style={{ color: THEME.primary }}
    >
      Word to JPG Converter Online
    </h2>

    <p className="mb-6 text-base leading-7">
      Convert Word to JPG online with this free Word document
      converter. Upload a DOC or DOCX file and turn its pages into
      high-quality JPG images without installing Microsoft Word.
    </p>

    <p className="mb-8 text-base leading-7">
      This Word to JPG converter is useful when you need to share a
      Word document as an image, publish document pages online, or
      preserve the visual appearance of a document in JPG format.
      Each page can be rendered as a separate image for easy
      downloading and sharing.
    </p>

    <h2
      className="mb-4 mt-8 text-2xl font-bold leading-tight"
      style={{ color: THEME.primary }}
    >
      Convert DOCX to JPG
    </h2>

    <p className="mb-8 text-base leading-7">
      If your document uses the modern DOCX format, you can convert
      DOCX to JPG directly. The conversion is designed to retain the
      text, images, fonts, and page layout of the original Word
      document as closely as possible.
    </p>

    <h2
      className="mb-4 mt-8 text-2xl font-bold leading-tight"
      style={{ color: THEME.primary }}
    >
      Convert DOC to JPG
    </h2>

    <p className="mb-8 text-base leading-7">
      Older Microsoft Word documents using the DOC format are also
      supported. Upload your DOC file and convert the Word document
      pages into JPG images online.
    </p>

    <h2
      className="mb-4 mt-8 text-2xl font-bold leading-tight"
      style={{ color: THEME.primary }}
    >
      How to Convert Word to JPG
    </h2>

    <p className="mb-5 text-base leading-7">
      To convert a Word document to JPG, upload your DOC or DOCX file,
      start the conversion, and download the resulting JPG images.
      The process is designed to be quick and simple, with no desktop
      Word software required.
    </p>

    <ol className="mb-8 list-decimal space-y-2 pl-6 text-base leading-7">
      <li>Upload your DOC or DOCX Word document.</li>
      <li>Start the Word to JPG conversion.</li>
      <li>Wait for the document to finish processing.</li>
      <li>Download the converted JPG images.</li>
    </ol>

    <h2
      className="mb-4 mt-8 text-2xl font-bold leading-tight"
      style={{ color: THEME.primary }}
    >
      Why Convert Word Documents to JPG?
    </h2>

    <p className="mb-8 text-base leading-7">
      JPG images are convenient for sharing document pages through
      messaging apps, websites, presentations, image galleries, and
      other platforms that do not directly support Word documents.
      Converting Word to JPG can also make the document appearance
      easier to view consistently across different devices.
    </p>

    <h2
      className="mb-4 mt-8 text-2xl font-bold leading-tight"
      style={{ color: THEME.primary }}
    >
      Word to JPG Converter for DOC and DOCX Files
    </h2>

    <p className="text-base leading-7">
      Whether you have a DOC file or a DOCX document, this online Word
      to JPG converter provides a simple way to convert Word pages
      into JPG images. You can use it from a modern web browser without
      installing additional conversion software.
    </p>

  </div>
</section>

        <FAQ_word_to_jpg
          faqs={FAQS}
          theme={THEME}
        />

     

      
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}