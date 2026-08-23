import { SiteHeader } from '@/components/site-header';
import {SiteFooter} from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_ocr_image, FAQS } from '@/components/faq/Faqocr-image';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://freepdfconvert.io';

const PAGE_URL = `${SITE_URL}/ocr-image`;

export const metadata = {
  title: 'OCR Image to Text Online Free | Convert Image to Text',
  description:
    'Convert JPG, PNG, WEBP and TIFF images to editable text online with OCR. Extract text from photos, scans and screenshots quickly and for free.',
  alternates: {
    canonical: '/ocr-image'
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: 'OCR Image to Text Online Free',
    description:
      'Extract text from JPG, PNG, WEBP and TIFF images with our free online OCR image to text converter.',
    url: PAGE_URL,
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OCR Image to Text Online Free',
    description:
      'Extract editable text from images, photos and scans with online OCR.'
  }
};

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA'
};

const FORMATS = [
  'JPG',
  'JPEG',
  'PNG',
  'WEBP',
  'TIFF'
];

const HOW_TO = [
  'Upload a JPG, PNG, WEBP or TIFF image',
  'Select the language used in the image',
  'Start OCR to extract text from the image',
  'Copy or download the extracted text'
];

const FEATURES = [
  'Extract text from images',
  'Convert JPG and PNG images to text',
  'OCR photos, scans and screenshots',
  'Multiple language recognition',
  'Fast online OCR processing',
  'Download editable text',
  'Free image to text conversion',
  'Works with common image formats'
];



const RELATED = [
  'image-to-text',
  'ocr-pdf',
  'handwriting-ocr',
  'scanned-pdf-to-searchable',
  'pdf-to-svg'
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#app`,
      name: 'OCR Image to Text',
      url: PAGE_URL,
      description:
        'Free online OCR tool for extracting editable text from JPG, PNG, WEBP and TIFF images.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires a modern web browser',
      featureList: [
        'Image to text OCR',
        'JPG to text',
        'PNG to text',
        'OCR image scanner',
        'Photo to text',
        'Multiple language OCR'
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
          item: SITE_URL
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'OCR Image to Text',
          item: PAGE_URL
        }
      ]
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: a
        }
      }))
    }
  ]
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData)
        }}
      />

      <SiteHeader theme={THEME} />

      <main className='bg-[#FDF0EC]'>
        {/* Primary tool section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="ocr-image-heading"
        >
          <ToolConverter
            slug="ocr-image"
            toolOptions={['language']}
            headline="OCR Image to Text Online"
            description="Extract text from JPG, PNG, WEBP and TIFF images with our online OCR image to text converter. Upload an image, recognize the text and copy or download the editable result."
            icon="Search"
            accept=".jpg,.jpeg,.png,.webp,.tiff,.tif"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

        {/* Supporting SEO content */}
     


        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
      <ToolsGrid
          heading="Related PDF, Image & OCR Tools"
          currentSlug="ocr-image"
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
        <Features
          features={FEATURES}
          theme={THEME}
        />
<section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="max-w-none">
    <h1
      id="ocr-image-heading"
      className="mb-6 text-3xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      OCR Image to Text Online
    </h1>

    <p className="mb-6 text-base leading-7 text-gray-600">
      Convert an image to text online with OCR. This free OCR image
      tool extracts readable text from JPG, JPEG, PNG, WEBP and TIFF
      images, including photos, screenshots, scanned documents and
      other image files.
    </p>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Extract Text From Images With OCR
    </h2>

    <p className="mb-6 text-base leading-7 text-gray-600">
      Image OCR uses optical character recognition to detect characters
      and words inside an image and turn them into editable text.
      Instead of manually typing text from a photo or scanned page,
      upload the image and let OCR recognize the content for you.
    </p>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      What Can You Use Image OCR For?
    </h2>

    <ul className="mb-6 list-disc space-y-2 pl-6 text-base leading-7 text-gray-600">
      <li>Extract text from photos</li>
      <li>Convert JPG images to text</li>
      <li>Convert PNG images to text</li>
      <li>Read text from screenshots</li>
      <li>Extract text from scanned documents</li>
      <li>Copy text from receipts and forms</li>
      <li>Convert photographed pages into editable text</li>
      <li>Process image-based documents with OCR</li>
    </ul>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      How to Extract Text From an Image
    </h2>

    <ol className="mb-6 list-decimal space-y-2 pl-6 text-base leading-7 text-gray-600">
      <li>Upload your image.</li>
      <li>Select the language of the text.</li>
      <li>Run OCR to recognize the image.</li>
      <li>Review the extracted text.</li>
      <li>Copy or download the result.</li>
    </ol>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      What Is OCR Image Recognition?
    </h2>

    <p className="mb-6 text-base leading-7 text-gray-600">
      OCR, or optical character recognition, is technology that
      identifies printed or typed characters inside images. It is
      commonly used to turn scanned documents, photographs and
      screenshots into searchable and editable text.
    </p>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      How to Get Better OCR Results
    </h2>

    <ul className="mb-6 list-disc space-y-2 pl-6 text-base leading-7 text-gray-600">
      <li>Use a clear, high-resolution image.</li>
      <li>Keep the text properly oriented.</li>
      <li>Avoid blurry or heavily compressed images.</li>
      <li>Use good lighting for photographed documents.</li>
      <li>Choose the correct recognition language.</li>
      <li>Crop unnecessary areas when possible.</li>
    </ul>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Image OCR vs. Manually Typing Text
    </h2>

    <p className="mb-6 text-base leading-7 text-gray-600">
      OCR can save time when you need to extract text from long
      documents, photos, receipts, screenshots or scanned pages.
      Instead of retyping the content, OCR converts the visible
      characters into digital text that you can edit and reuse.
    </p>
  </div>
</section>
        <FAQ_ocr_image
          faqs={FAQS}
          theme={THEME}
        />

  

      </main>

      <SiteFooter theme={THEME}/>
    </>
  );
}