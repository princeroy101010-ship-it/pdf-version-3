import { SiteHeader } from '@/components/site-header';
import {SiteFooter} from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_rotate_images, FAQS } from '@/components/faq/Faqrotate-images';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['JPG', 'PNG', 'WEBP'];

const HOW_TO = [
  'Upload the image or photos you want to rotate.',
  'Choose clockwise, counter-clockwise, 90°, 180°, or 270° rotation.',
  'Flip the image horizontally or vertically when needed.',
  'Preview the result and download your rotated image.',
];

const FEATURES = [
  'Rotate images 90°, 180° and 270°',
  'Rotate images clockwise or counter-clockwise',
  'Flip images horizontally and vertically',
  'Rotate multiple images at once',
  'Works with JPG, PNG and WEBP images',
  'Fast browser-based image rotation',
  'Free image rotator with no installation',
];



const RELATED = [
  'crop-images',
  'resize-images',
  'convert-images',
  'rotate-pdf',
];

const KEYWORDS = [
  'rotate image',
  'rotate image online',
  'image rotator',
  'image rotation',
  'rotate images',
  'rotate photo',
  'rotate photo online',
  'free image rotator',
  'online image rotator',
  'rotate picture online',
];

export const metadata = {
  title: 'Rotate Image Online — Free Image Rotator',
  description:
    'Rotate image online for free. Turn photos 90°, 180° or 270° and flip images horizontally or vertically. Fast JPG, PNG and WEBP image rotator.',
  keywords: KEYWORDS,

  alternates: {
    canonical: '/rotate-images',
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
    title: 'Rotate Image Online — Free Image Rotator',
    description:
      'Free online image rotator. Rotate JPG, PNG and WEBP images 90°, 180° or 270° and flip photos instantly.',
    type: 'website',
    url: '/rotate-images',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Rotate Image Online — Free Image Rotator',
    description:
      'Rotate images online for free. Turn photos 90°, 180° or 270° and flip images horizontally or vertically.',
  },
};

const SITE_URL='https://freepdfconvert.io'
const PAGE_URL = `${SITE_URL}/rotate-images`;

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Rotate Image Online — Free Image Rotator',
      description:
        'Free online image rotator for rotating and flipping JPG, PNG and WEBP images.',
      isPartOf: {
        '@id': `${SITE_URL}/#website`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#tool`,
      },
    },

    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#tool`,
      name: 'Rotate Image Online',
      description:
        'A free online image rotator for rotating and flipping photos and images.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web Browser',
      url: PAGE_URL,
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
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Image Tools',
          item: `${SITE_URL}/image-tools`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Rotate Image',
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
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />

      <div className='bg-[#FDF0EC]'>
        <SiteHeader theme={THEME} />

        <main>
          <section
            className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
            aria-labelledby="rotate-image-heading"
          >
            <ToolConverter
              slug="rotate-images"
              toolOptions={['rotation']}
              headline="Rotate Image Online"
              description="Free image rotator to rotate photos 90°, 180°, or 270° and flip images horizontally or vertically."
              icon="RotateCw"
              accept="image/*"
              multiple={true}
              theme={THEME}
               formats={FORMATS}
            />
          </section>

         

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
                              <PageThemeSync theme={THEME} />
          

 <ToolsGrid
            heading="More Free Image Tools"
            currentSlug="rotate-images"
            theme={THEME}
          />
           <Features
            features={FEATURES}
            theme={THEME}
          />
           <section className="mx-auto max-w-[960px] px-5 pb-12">
            <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
              Rotate Images Online for Free
            </h2>

            <p className="mt-4 leading-7">
              Need to rotate an image quickly? Use our free online image
              rotator to turn photos and pictures by 90°, 180°, or 270°.
              You can also flip images horizontally or vertically. Upload
              JPG, PNG, or WEBP images, choose the rotation you need, and
              download your result.
            </p>

            <p className="mt-4 leading-7">
              This rotate image tool works directly in your browser and is
              designed for quick image rotation without complicated photo
              editing software. It is useful for fixing sideways photos,
              correcting image orientation, preparing pictures for documents,
              and rotating multiple images at once.
            </p>
          </section>


          <section className="mx-auto max-w-[960px] px-5 py-12">
            <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
              How to Rotate an Image
            </h2>

            <p className="mt-4 leading-7">
              Rotating an image online only takes a few steps. Upload your
              photo, choose the rotation direction or angle, and download
              the corrected image.
            </p>

            <ol className="mt-6 list-decimal space-y-3 pl-6">
              <li>Upload the image you want to rotate.</li>
              <li>
                Choose 90°, 180°, or 270° rotation, or use the flip controls.
              </li>
              <li>Preview the rotated image.</li>
              <li>Download your rotated photo.</li>
            </ol>
          </section>
          <section className="mx-auto max-w-[960px] px-5 py-12" style={{ color: THEME.primary }}>
            <h2 className="text-2xl font-bold">
              Image Rotation for Different Apps and Devices
            </h2>

            <div className="mt-6 space-y-8">
              <article>
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  How to Rotate an Image in Word
                </h3>
                <p className="mt-2 leading-7">
                  In Microsoft Word, select the picture and use the Picture
                  Format rotation controls to turn it. If you need the
                  rotated image as a separate file, you can rotate it online
                  before inserting it into your document.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  How to Rotate an Image in Photoshop
                </h3>
                <p className="mt-2 leading-7">
                  Photoshop provides image rotation and transform controls
                  for changing image orientation. For simple 90°, 180°, or
                  270° rotations, an online image rotator can be faster.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  How to Rotate an Image in Canva
                </h3>
                <p className="mt-2 leading-7">
                  In Canva, select the image and use the rotation control to
                  change its angle. For a standalone rotated image file, you
                  can use this online rotate image tool.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  How to Rotate an Image in GIMP
                </h3>
                <p className="mt-2 leading-7">
                  GIMP includes a Rotate tool for changing image orientation.
                  If you only need a quick 90°, 180°, or 270° rotation, an
                  online image rotator can be a simpler option.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold">
                  How to Rotate an Image on iPhone
                </h3>
                <p className="mt-2 leading-7">
                  On an iPhone, open the photo in the Photos app, choose
                  Edit, select Crop, and use the rotate control. You can also
                  use this online image rotator when you need a rotated image
                  file.
                </p>
              </article>
            </div>
          </section>

         

          <section className="mx-auto max-w-[960px] px-5 py-12">
            <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
              Free Online Image Rotator
            </h2>

            <p className="mt-4 leading-7">
              Whether you need to fix a sideways phone photo, rotate a
              picture for a document, or turn several images at once, this
              image rotator provides a simple way to change image
              orientation online.
            </p>

            <p className="mt-4 leading-7">
              Rotate JPG, PNG, and WEBP images by common angles and flip
              photos horizontally or vertically without needing a desktop
              image editor.
            </p>
          </section>

          <FAQ_rotate_images
            faqs={FAQS}
            theme={THEME}
          />

         

        </main>

        <SiteFooter theme={THEME}/>
      </div>
    </>
  );
}