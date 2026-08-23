import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';  
import { Features } from '@/components/Features-home';
import { FAQ_image_to_text, FAQS } from '@/components/faq/Faqimage-to-text';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/image-to-text`;

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['JPG', 'JPEG', 'PNG', 'WEBP', 'BMP'];

const HOW_TO = [
  'Upload an image, photo, screenshot, or scanned document.',
  'Our OCR technology automatically detects and extracts the text.',
  'Review the extracted text for accuracy.',
  'Copy the text or download it for editing and reuse.',
];

const FEATURES = [
  'Free image to text conversion',
  'Online OCR text extraction',
  'Extract text from photos and screenshots',
  'Convert image to editable text',
  'Supports JPG, JPEG, PNG, WEBP and BMP',
  'Works on desktop, tablet and mobile',
  'Fast automatic text recognition',
  'Copy extracted text with one click',
];



const RELATED = [
  'ocr-image',
  'ocr-pdf',
  'pdf-to-txt',
  'handwriting-ocr',
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: 'FreePDFConvert',
      description:
        'Free online tools for converting, compressing, and processing documents and images.',
    },

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#application`,
      name: 'Image to Text Converter',
      alternateName: [
        'Image to Text',
        'Image Text Extractor',
        'Image to Text OCR',
      ],
      url: PAGE_URL,
      description:
        'Free online image to text converter that extracts editable text from photos, screenshots, and scanned images using OCR.',
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'OCR',
      operatingSystem: 'Windows, macOS, Linux, Android, iOS',
      browserRequirements: 'Requires a modern web browser',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: FEATURES,
    },

    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Image to Text Converter — Extract Text from Images Online',
      description:
        'Convert image to text online for free. Extract editable text from photos, screenshots, JPG, PNG and other images using OCR.',
      isPartOf: {
        '@id': `${SITE_URL}#website`,
      },
      about: {
        '@id': `${PAGE_URL}#application`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#application`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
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
          name: 'Image to Text',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Convert an Image to Text',
      description:
        'Learn how to convert an image, photo, screenshot, or scanned document into editable text online.',
      totalTime: 'PT1M',
      step: HOW_TO.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: `Step ${index + 1}`,
        text: step,
      })),
    },

    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: a,
        },
      })),
    },
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: 'Image to Text Converter – Extract Text from Images Online',

  description:
    'Convert image to text online for free. Extract editable text from photos, screenshots, JPG, PNG and scanned images with OCR.',

  keywords: [
    'image to text',
    'image to text converter',
    'convert image to text',
    'image to text online',
    'free image to text',
    'image text extractor',
    'image to text OCR',
    'OCR image to text',
    'extract text from image',
    'extract text from photo',
    'convert photo to text',
    'image to editable text',
    'image to text AI',
    'how to convert image to text',
    'how can I convert image to text',
    'how do I convert an image to text',
    'how to convert an image to text in Word',
  ],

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
    siteName: 'FreePDFConvert',
    locale: 'en_US',
    title: 'Image to Text Converter – Extract Text from Images Online',
    description:
      'Convert image to text online for free. Extract editable text from photos, screenshots, JPG, PNG and scanned images with OCR.',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Image to Text Converter – Extract Text from Images Online',
    description:
      'Free image to text converter. Extract editable text from photos, screenshots and scanned images using OCR.',
  },
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* =========================================================
            PRIMARY TOOL
        ========================================================== */}

        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="image-to-text-heading"
        >
          <ToolConverter
            slug="image-to-text"
            toolOptions={['language']}
            headline="Image to Text Converter"
            description="Convert image to text online for free. Extract editable text from photos, screenshots, JPG, PNG and scanned images."
            icon="FileText"
            accept=".jpg,.jpeg,.png,.bmp,.webp"
            multiple={false}
            theme={THEME}
          />
        </section>

    

        {/* =========================================================
            HOW TO
        ========================================================== */}

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
     <ToolsGrid
          heading="More Image and OCR Tools"
          currentSlug="image-to-text"
          theme={THEME}
        />
        {/* =========================================================
            SEO CONTENT
        ========================================================== */}

   

        {/* =========================================================
            FEATURES
        ========================================================== */}

        <Features
          features={FEATURES}
          theme={THEME}
        />
<section className="mx-auto max-w-[960px] px-5 py-10">
  <article className="prose prose-slate max-w-none">

    <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
      Image to Text Converter Online
    </h2>

    <p className="text-base leading-7 mt-5 text-slate-600" style={{ color: THEME.primary }}>
      Need to <strong>convert image to text</strong>? This free
      <strong> image to text converter</strong> lets you extract
      editable text from photos, screenshots, scanned documents,
      JPG files, PNG images and other supported image formats.
    </p>

    <p className="text-base leading-7 text-slate-600">
      Upload an image and our OCR technology analyzes the visible
      characters and converts them into text that you can copy,
      edit and reuse. It is useful for extracting information from
      screenshots, notes, documents, receipts, forms and other
      text-based images.
    </p>

    <h2 className="text-2xl mt-5  font-bold" style={{ color: THEME.primary }}>
      How to Convert an Image to Text
    </h2>

    <p className="text-base  leading-7 text-slate-600">
      You can <strong>convert an image to text online</strong> in
      just a few steps:
    </p>

    <ol className="text-base leading-7 text-slate-600">
      <li>Upload your image, photo or screenshot.</li>
      <li>Wait while the OCR system detects the text.</li>
      <li>Review the extracted text.</li>
      <li>Copy or download the converted text.</li>
    </ol>

    <h2 className="text-2xl mt-5  font-bold" style={{ color: THEME.primary }}>
      Extract Text from Images with OCR
    </h2>

    <p className="text-base leading-7 text-slate-600">
      <strong>Image to text OCR</strong> uses optical character
      recognition to identify letters, numbers and words inside
      an image. Instead of manually typing the content, you can
      extract the text automatically and use it in documents,
      emails, notes or other applications.
    </p>

    <h2 className="text-2xl mt-5  font-bold" style={{ color: THEME.primary }}>
      Convert Photos and Screenshots to Text
    </h2>

    <p className="text-base leading-7 text-slate-600">
      You can use the converter to <strong>extract text from a
      photo</strong> or screenshot. This can be helpful when text
      is stored inside an image and cannot be selected or copied
      normally.
    </p>

    <p className="text-base leading-7 text-slate-600">
      For the best OCR results, use a clear image with readable
      text, good contrast and minimal blur. Extremely small,
      distorted, handwritten or heavily compressed text may require
      additional review after extraction.
    </p>

    <h2 className="text-2xl mt-5  font-bold" style={{ color: THEME.primary }}>
      Free Image to Text Converter
    </h2>

    <p className="text-base leading-7 text-slate-600">
      This is a <strong>free image to text converter</strong> that
      works directly in your web browser. You do not need to
      install desktop OCR software just to extract text from a
      supported image.
    </p>

    <h2 className="text-2xl mt-5  font-bold" style={{ color: THEME.primary }}>
      Convert Image to Text on Mobile
    </h2>

    <p className="text-base leading-7 text-slate-600">
      You can <strong>convert image to text on a phone</strong>
      using a modern mobile browser. Upload a photo or screenshot
      from your device, let the OCR process detect the text, and
      then copy the extracted result.
    </p>

    <h2 className="text-2xl mt-5  font-bold" style={{ color: THEME.primary }}>
      Convert Image to Text in Word
    </h2>

    <p className="text-base leading-7 text-slate-600">
      If you need to use text from an image in Microsoft Word,
      first extract the text with the image to text converter.
      Then copy the result and paste it into your Word document
      for editing and formatting.
    </p>

    <h2 className="text-2xl mt-5  font-bold" style={{ color: THEME.primary }}>
      Image to Text vs. Text to Image
    </h2>

    <p className="text-base leading-7 text-slate-600">
      <strong>Image to text</strong> means extracting existing text
      from an image using OCR. <strong>Text to image</strong> is
      different: it creates or generates an image from text.
      This tool is designed specifically for extracting text that
      already appears inside an image.
    </p>

    <h2 className="text-2xl mt-5 font-bold" style={{ color: THEME.primary }}>
      What Images Can Be Converted to Text?
    </h2>

    <p className="text-base leading-7 text-slate-600">
      You can extract text from many common image types, including
      JPG, JPEG, PNG, WEBP and BMP files. Common use cases include
      screenshots, scanned pages, photographs of documents,
      receipts, forms, signs and other images containing readable
      text.
    </p>

  </article>
</section>
        {/* =========================================================
            FAQ
        ========================================================== */}

        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="image-to-text-faq"
        >
          <h2
            id="image-to-text-faq"
            className="mb-6 text-2xl font-bold" style={{ color: THEME.primary }}
          >
            Image to Text Converter FAQs
          </h2>

          <FAQ_image_to_text
            faqs={FAQS}
            theme={THEME}
          />
        </section>

        {/* =========================================================
            RELATED TOOLS
        ========================================================== */}

   

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}