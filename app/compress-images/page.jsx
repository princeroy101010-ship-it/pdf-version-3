import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_compress_images, FAQS } from '@/components/faq/Faqcompress_images';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/compress-images`;

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['JPG', 'JPEG', 'PNG', 'WEBP'];

const HOW_TO = [
  'Upload one or more JPG, PNG, or WebP images.',
  'Choose your preferred compression level.',
  'Start the image compression process.',
  'Download your smaller compressed images.',
];

const FEATURES = [
  'Compress images online for free',
  'Reduce JPG, PNG and WebP file size',
  'Batch compress multiple images',
  'Preserve image quality while reducing file size',
  'Fast browser-based image compression',
  'No software installation required',
];



const RELATED = [
  'resize-images',
  'rotate-images',
  'crop-images',
  'convert-images',
  'remove-background',
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: 'FreePDFConvert',
    },

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#webapp`,
      name: 'Free Image Compressor',
      url: PAGE_URL,
      description:
        'Free online image compressor for reducing JPG, PNG, JPEG and WebP file sizes.',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Web Browser',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Compress images online',
        'Compress JPG images',
        'Compress PNG images',
        'Compress WebP images',
        'Batch image compression',
        'Reduce image file size',
      ],
    },

    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Compress Images Online Free – Reduce Image File Size',
      description:
        'Compress images online for free. Reduce JPG, PNG, JPEG and WebP file sizes while keeping your images clear and usable.',
      isPartOf: {
        '@id': `${SITE_URL}#website`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#webapp`,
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
          name: 'Compress Images',
          item: PAGE_URL,
        },
      ],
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
  title: 'Compress Images Online Free – Reduce Image File Size',
  description:
    'Compress images online for free. Reduce JPG, PNG, JPEG and WebP file sizes quickly while keeping your photos and images clear.',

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
    title: 'Compress Images Online Free – Reduce Image File Size',
    description:
      'Compress JPG, PNG, JPEG and WebP images online for free and reduce image file size quickly.',
    siteName: 'FreePDFConvert',
    locale: 'en_US',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Compress Images Online Free – Reduce Image File Size',
    description:
      'Compress images online for free and reduce JPG, PNG, JPEG and WebP file sizes.',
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
        {/* Primary image compression tool */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="compress-images-heading"
        >
          <ToolConverter
            slug="compress-images"
            toolOptions={['compression_level']}
            headline="Compress Images Online"
            description="Compress JPG, PNG, JPEG and WebP images online and reduce image file size quickly."
            icon="Minimize2"
            accept="image/jpeg,image/png,image/webp"
            formats={FORMATS}
            multiple={true}
            theme={THEME}
          />
        </section>


        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />

    <ToolsGrid
          heading="More Image Tools"
          currentSlug="compress-images"
          theme={THEME}
        />
          <PageThemeSync theme={THEME} />

        <Features
          features={FEATURES}
          theme={THEME}
        />
{/* Main SEO content */}
<section className="mx-auto max-w-[960px] px-5 py-10">
  <article className="max-w-none">
    <h1
      id="compress-images-heading"
      className="mb-4 text-3xl font-bold"
      style={{ color: THEME.primary }}
    >
      Compress Images Online
    </h1>

    <p className="mb-6 leading-7">
      Need to <strong>compress images</strong> before uploading,
      emailing, sharing, or publishing them online? Use our free
      image compressor to reduce image file size quickly without
      installing software.
    </p>

    <p className="mb-6 leading-7">
      You can <strong>compress images online</strong> in common
      formats including JPG, JPEG, PNG, and WebP. Upload your
      images, choose the available compression level, and download
      smaller image files.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Compress Images
    </h2>

    <p className="mb-6 leading-7">
      The easiest way to compress an image is to use an online
      image compressor. Image compression removes or reduces
      unnecessary file data so the image takes up less storage
      space and can be uploaded or shared more easily.
    </p>

    <ol className="mb-6 list-decimal space-y-2 pl-6">
      <li>Upload your image or multiple images.</li>
      <li>Choose the desired compression level.</li>
      <li>Start the image compression process.</li>
      <li>Download your compressed images.</li>
    </ol>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Compress Images Without Losing Quality
    </h2>

    <p className="mb-6 leading-7">
      Image compression works by reducing the amount of data stored
      in an image file. The goal is to make the file smaller while
      keeping the image visually clear. The amount of reduction
      depends on the original image format, dimensions, quality,
      and contents.
    </p>

    <p className="mb-6 leading-7">
      For photos, JPG and WebP compression can often produce
      significantly smaller files. PNG files may benefit from
      optimization when they contain graphics, transparency, or
      other elements that require lossless or near-lossless
      processing.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Compress JPG, PNG and WebP Images
    </h2>

    <p className="mb-6 leading-7">
      This tool is designed for common web image formats including
      <strong> JPG</strong>, <strong>PNG</strong>,
      <strong> JPEG</strong>, and <strong>WebP</strong>. Compressing
      these images can help reduce storage requirements and make
      files easier to upload, send, and share.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Batch Compress Images
    </h2>

    <p className="mb-6 leading-7">
      If you have multiple photos or images, batch compression can
      save time compared with processing every file individually.
      Upload multiple supported images and compress them together
      when batch processing is available.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Compress Images for Email and Websites
    </h2>

    <p className="mb-6 leading-7">
      Large image files can make email attachments, website pages,
      forms, and uploads slower or harder to manage. Reducing image
      file size before uploading or sending can make images easier
      to share while preserving useful visual quality.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Compress Images on Mac
    </h2>

    <p className="mb-6 leading-7">
      You can compress images on a Mac directly from your browser.
      There is no need to install a separate image compression
      application for basic online compression. Upload your image,
      choose the compression option, and download the smaller file.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Image Compression for WordPress
    </h2>

    <p className="mb-6 leading-7">
      Compressing images before uploading them to WordPress can
      reduce unnecessary image file size and make media easier to
      manage. Smaller images can also require less storage and
      bandwidth when they are served on a website.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Why Compress Images?
    </h2>

    <ul className="list-disc space-y-2 pl-6">
      <li>Reduce image file size</li>
      <li>Make images easier to upload</li>
      <li>Make email attachments smaller</li>
      <li>Save storage space</li>
      <li>Prepare images for websites and forms</li>
      <li>Process multiple images more efficiently</li>
    </ul>
  </article>
</section>
        <section className="mx-auto max-w-[960px] px-5 py-10">
          <div className="prose prose-slate max-w-none">
            <h2>Frequently Asked Questions About Image Compression</h2>

            <p>
              Find answers to common questions about compressing images,
              reducing photo file size, and using an online image compressor.
            </p>
          </div>
        </section>

        <FAQ_compress_images
          faqs={FAQS}
          theme={THEME}
        />

        
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}