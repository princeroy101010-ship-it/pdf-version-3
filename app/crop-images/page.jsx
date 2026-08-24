import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_crop_images, FAQS } from '@/components/faq/Faqcrop-images';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/crop-images`;

export const metadata = {
  title: 'Crop Images Online Free — Crop Photos & JPG, PNG, WEBP',
  description:
    'Crop images online for free. Crop JPG, PNG, and WEBP photos to custom sizes or 1:1, 4:3, and 16:9 aspect ratios without installing software.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Crop Images Online Free — Crop Photos & JPG, PNG, WEBP',
    description:
      'Crop images online for free. Crop photos to custom sizes or popular aspect ratios including 1:1, 4:3, and 16:9.',
    url: PAGE_URL,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crop Images Online Free',
    description:
      'Free online image cropper for JPG, PNG, and WEBP photos.',
  },
};

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['JPG', 'PNG', 'WEBP'];

const HOW_TO = [
  'Upload the image you want to crop',
  'Choose a crop area or enter custom width and height',
  'Select an aspect ratio such as 1:1, 4:3, or 16:9',
  'Preview the crop and download your image',
];

const FEATURES = [
  'Crop images online for free',
  'Custom width and height',
  '1:1, 4:3, and 16:9 aspect ratios',
  'JPG, PNG, and WEBP support',
  'Precise image cropping',
  'Simple online photo cropper',
];



const RELATED = [
  'resize-images',
  'compress-images',
  'rotate-images',
  'convert-images',
  'jpg-to-pdf',
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Crop Images Online Free',
      description:
        'Free online image cropper for cropping JPG, PNG, and WEBP images.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#software`,
      },
    },

    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#software`,
      name: 'Online Image Cropper',
      url: PAGE_URL,
      description:
        'Online tool for cropping JPG, PNG, and WEBP images to custom dimensions and common aspect ratios.',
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
          name: 'Crop Images',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'HowTo',
      name: 'How to Crop an Image Online',
      description:
        'Follow these steps to crop a photo or image online.',
      step: HOW_TO.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: step,
      })),
    },

    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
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
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              Crop Images Online Free
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-lg">
              Crop photos and images online to custom dimensions or popular
              aspect ratios. Crop JPG, PNG, and WEBP images quickly without
              installing software.
            </p>
          </div>

          <ToolConverter
            slug="crop-images"
            toolOptions={['x', 'y', 'width', 'height']}
            headline="Crop Images Online"
            description="Crop an image to a custom size or choose a 1:1, 4:3, or 16:9 aspect ratio."
            icon="Scissors"
            accept="image/*"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>
          <PageThemeSync theme={THEME} />

      

        

        <HowTo steps={HOW_TO} theme={THEME} />

        <ToolsGrid
          heading="More Free Image Tools"
          currentSlug="crop-images"
          theme={THEME}
        />
        <Features features={FEATURES} theme={THEME} />
<section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="mx-auto max-w-3xl">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Free Online Image Cropper
    </h2>

    <p className="mb-6 leading-7">
      Need to crop an image without Photoshop or other desktop
      software? Use this online image cropper to crop a photo,
      remove unwanted areas, and create the exact composition you
      need.
    </p>

    <p className="mb-6 leading-7">
      You can crop JPG, PNG, and WEBP images using custom dimensions
      or common aspect ratios such as <strong>1:1</strong>,
      <strong> 4:3</strong>, and <strong>16:9</strong>. This makes it
      useful for profile pictures, website images, social media
      graphics, documents, and everyday photos.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Crop an Image Online
    </h2>

    <ol className="mb-6 list-decimal space-y-2 pl-6">
      <li>Upload the image you want to crop.</li>
      <li>Select the area you want to keep.</li>
      <li>Choose a preset aspect ratio or custom dimensions.</li>
      <li>Preview your crop and download the finished image.</li>
    </ol>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Crop Photos to Popular Aspect Ratios
    </h2>

    <p className="mb-6 leading-7">
      Crop an image to a square 1:1 format, a 4:3 photo format, or a
      16:9 widescreen format. Custom dimensions are also available
      when you need an exact image size.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Crop JPG, PNG, and WEBP Images
    </h2>

    <p className="mb-6 leading-7">
      The tool supports popular image formats including JPG, PNG, and
      WEBP. Whether you need to crop a photo for a website, profile
      image, social media post, or another project, you can crop it
      directly in your browser.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Image Cropping Questions
    </h2>

    <p className="leading-7">
      Looking for answers to questions such as{' '}
      <strong>how to crop an image</strong> or{' '}
      <strong>how to crop images online</strong>? The answers below
      explain the most common image-cropping tasks.
    </p>
  </div>
</section>
        <FAQ_crop_images faqs={FAQS} theme={THEME} />


      
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}