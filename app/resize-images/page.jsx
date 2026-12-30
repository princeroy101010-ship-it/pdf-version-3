import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_resize_images, FAQS } from '@/components/faq/Faqresize-images';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://freepdfconvert.io';

const PAGE_URL = `${SITE_URL}/resize-images`;

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['JPG', 'PNG', 'WEBP'];

const HOW_TO = [
  'Upload one or more JPG, PNG, or WEBP images.',
  'Enter the width and height in pixels or choose a scale percentage.',
  'Keep the aspect ratio locked to resize images without stretching them.',
  'Click resize and download your resized image files.',
];

const FEATURES = [
  'Resize images by exact width and height',
  'Batch resize images at the same time',
  'Resize JPG, PNG, and WEBP files',
  'Preserve image aspect ratio',
  'Resize by pixels or percentage',
  'Fast browser-based image processing',
  'Free online image resizing',
];


/*
 * These are intentionally not stuffed into the page.
 * They are used as the semantic keyword strategy for the page:
 *
 * Primary:
 * - resize images
 *
 * High-opportunity secondary:
 * - batch resize images
 * - bulk resize images
 * - batch file resize images
 * - how to batch resize images
 *
 * Question/supporting:
 * - how to resize an image
 * - how to resize images in HTML
 * - how to resize images on CSS
 * - how to resize images in Canva
 * - Shopify resize images
 * - resize images in Photoshop
 *
 * Avoid aggressively targeting:
 * - image resizer (KD 90)
 * - resize image (KD 88)
 * - image resize (KD 88)
 */

const RESIZE_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#webapp`,
      name: 'Resize Images Online',
      url: PAGE_URL,
      description:
        'Free online image resizer for JPG, PNG, and WEBP images. Resize images by pixels or percentage and batch resize multiple images.',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript and a modern web browser',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Resize images by width and height',
        'Resize images by percentage',
        'Batch resize images',
        'Bulk resize images',
        'JPG image resizing',
        'PNG image resizing',
        'WEBP image resizing',
        'Aspect ratio preservation',
      ],
    },

    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Resize Images Online | Free JPG, PNG & WEBP Resizer',
      description:
        'Resize images online by width, height, pixels, or percentage. Batch resize JPG, PNG, and WEBP images while keeping the aspect ratio.',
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
          name: 'Resize Images',
          item: PAGE_URL,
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

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to resize images online',
      description:
        'Resize JPG, PNG, and WEBP images online by entering pixel dimensions or a percentage.',
      totalTime: 'PT1M',
      step: HOW_TO.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: step,
        text: step,
      })),
    },
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: 'Resize Images Online | Free JPG, PNG & WEBP Resizer',

  description:
    'Resize images online by width, height, pixels, or percentage. Batch resize JPG, PNG, and WEBP images while keeping the aspect ratio.',

  keywords: [
    'resize images',
    'batch resize images',
    'bulk resize images',
    'batch file resize images',
    'how to batch resize images',
    'how to resize an image',
    'how to resize images in HTML',
    'how to resize images on CSS',
    'how to resize images in Canva',
    'Shopify resize images',
    'resize images in Photoshop',
    'free image resizer',
    'resize JPG',
    'resize PNG',
    'resize WEBP',
  ],

  alternates: {
    canonical: '/resize-images',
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
    title: 'Resize Images Online | Free JPG, PNG & WEBP Resizer',
    description:
      'Resize images online by pixels, width, height, or percentage. Batch resize JPG, PNG, and WEBP images for free.',
    siteName: 'https://freepdfconvert.io',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Resize Images Online | Free JPG, PNG & WEBP Resizer',
    description:
      'Free online image resizer. Resize JPG, PNG, and WEBP images by pixels or percentage and batch resize multiple images.',
  },
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      <main>
        {/* Primary tool section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="resize-images-heading"
        >
          <ToolConverter
            slug="resize-images"
            toolOptions={['width', 'height']}
            headline="Resize Images Online"
            description="Resize images by width, height, pixels, or percentage. Batch resize JPG, PNG, and WEBP images while keeping the aspect ratio."
            icon="Compress"
            accept="image/*"
            multiple={true}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

     

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
 <ToolsGrid
          heading="More Image Tools"
          currentSlug="resize-images"
          theme={THEME}
        />
        <Features
          features={FEATURES}
          theme={THEME}
        />
                            <PageThemeSync theme={THEME} />
        
{/* Helpful introductory content */}
<section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="max-w-none">
    <h1
      id="resize-images-heading"
      className="mb-4 text-3xl font-bold"
      style={{ color: THEME.primary }}
    >
      Resize Images Online
    </h1>

    <p className="mb-6 leading-7">
      Resize images online quickly by changing their width, height,
      pixel dimensions, or percentage. This free image resizer
      supports JPG, PNG, and WEBP files and lets you resize multiple
      images in one batch.
    </p>

    <p className="mb-6 leading-7">
      Whether you need to resize a photo for a website, reduce an
      image to specific pixel dimensions, prepare product images, or
      batch resize images for a project, enter your desired dimensions
      and download the resized files.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Batch Resize Images Online
    </h2>

    <p className="mb-6 leading-7">
      Need to resize many images at once? Upload multiple files and
      apply the same dimensions to them. Batch resizing is useful for
      product photos, website assets, social media images, documents,
      and large collections of pictures.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Resize Images by Pixels or Percentage
    </h2>

    <p className="mb-6 leading-7">
      You can resize an image using exact pixel dimensions or a
      percentage of its original size. Pixel-based resizing is useful
      when a website, application, marketplace, or document requires a
      specific width and height.
    </p>

    <p className="mb-6 leading-7">
      Percentage resizing is useful when you simply want to make an
      image smaller or larger while maintaining its proportions.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Resize JPG, PNG, and WEBP Images
    </h2>

    <p className="mb-6 leading-7">
      This image resizing tool works with common web image formats,
      including JPG, PNG, and WEBP. Choose dimensions that match the
      final destination so your images look sharp without using
      unnecessarily large dimensions.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Resize an Image
    </h2>

    <ol className="mb-6 list-decimal space-y-2 pl-6">
      <li>Upload your JPG, PNG, or WEBP image.</li>
      <li>Enter the desired width and height.</li>
      <li>
        Keep the aspect ratio locked when proportional scaling is needed.
      </li>
      <li>Process the image and download the resized file.</li>
    </ol>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Resize Images for Websites and Online Stores
    </h2>

    <p className="mb-6 leading-7">
      Correctly sized images can make website assets easier to manage
      and can help avoid serving unnecessarily large files. Resize
      images for product pages, blogs, landing pages, online stores,
      email graphics, and other digital content.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Resize Images in HTML or CSS
    </h2>

    <p className="mb-6 leading-7">
      HTML and CSS can change how an image is displayed, but changing
      the displayed dimensions is different from creating a smaller
      image file. If your goal is to create an image with smaller
      pixel dimensions, resize the actual image file before uploading
      it.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Free Image Resizer
    </h2>

    <p className="leading-7">
      This tool provides a simple way to resize images online without
      requiring desktop image-editing software. Upload your files,
      choose the dimensions, and download the resized images.
    </p>
  </div>
</section>
        {/* Extra topical content for question/search intent */}
<section className="mx-auto max-w-[960px] px-5 py-12">
  <div className="max-w-none">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Common Image Resizing Questions
    </h2>

    <h3 className="mb-3 text-xl font-semibold" style={{ color: THEME?.primary  }}>
      How do I resize images without stretching them?
    </h3>
    <p className="mb-6 leading-7">
      Keep the aspect ratio locked when changing the width or height.
      This keeps the original proportions of the image and helps avoid
      distortion.
    </p>

    <h3 className="mb-3 text-xl font-semibold" style={{ color: THEME?.primary  }}>
      How do I resize images for a specific pixel size?
    </h3>
    <p className="mb-6 leading-7">
      Enter the required width and height in pixels. Pixel dimensions
      are useful when a website, application, marketplace, or design
      requires an exact image size.
    </p>

    <h3 className="mb-3 text-xl font-semibold" style={{ color: THEME?.primary  }}>
      Can I bulk resize images?
    </h3>
    <p className="mb-6 leading-7">
      Yes. Upload multiple images and use the same resizing settings
      to process them together. This is faster than changing each
      image individually.
    </p>

    <h3 className="mb-3 text-xl font-semibold" style={{ color: THEME?.primary  }}>
      How do I batch resize images?
    </h3>
    <p className="mb-6 leading-7">
      Upload the images you want to resize, enter the desired
      dimensions, and process them together. Batch resizing is useful
      when a collection of images needs consistent dimensions.
    </p>

    <h3 className="mb-3 text-xl font-semibold" style={{ color: THEME?.primary  }}>
      How do I resize images in Canva or Photoshop?
    </h3>
    <p className="leading-7">
      Canva and Photoshop both provide image or canvas resizing
      controls. For simple image resizing, however, an online image
      resizer can be quicker when you only need to change dimensions.
    </p>
  </div>
</section>

        <FAQ_resize_images
          faqs={FAQS}
          theme={THEME}
        />

       

   
      </main>

      <SiteFooter theme={THEME}/>

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(RESIZE_SCHEMA),
        }}
      />
    </div>
  );
}