import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_remove_background, FAQS } from '@/components/faq/Faqremove-bagckground';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['JPG', 'PNG', 'WEBP'];

const HOW_TO = [
  'Upload the image or photo you want to edit.',
  'Let the background remover automatically detect the main subject.',
  'Preview the result and check the edges around the subject.',
  'Download the image with a transparent background.',
];

const FEATURES = [
  'Automatically remove image backgrounds',
  'Create transparent PNG images',
  'Remove backgrounds from photos',
  'Designed for portraits and product photos',
  'Fast browser-based processing',
  'JPG, PNG and WEBP support',
  'No complicated photo editing required',
];


const RELATED = [
  'convert-images',
  'crop-images',
  'compress-images',
  'resize-images',
  'png-to-pdf',
];

const KEYWORDS = [
  'remove background',
  'free remove background',
  'free remove background from image',
  'remove background from image',
  'online background remover',
  'free background remover',
  'remove background from photo',
  'remove background from picture',
  'transparent background',
  'background remover',
];

const SITE_URL='https://freepdfconvert.io'
const PAGE_URL = `${SITE_URL}/remove-background`;

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Free Background Remover Online — Remove Image Background',
      description:
        'Remove background from images online for free. Automatically erase backgrounds from photos and create transparent PNGs.',
      mainEntity: {
        '@id': `${PAGE_URL}#background-remover`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
    },

    {
      '@type': ['WebApplication', 'SoftwareApplication'],
      '@id': `${PAGE_URL}#background-remover`,
      name: 'Free Background Remover',
      description:
        'Online background remover for automatically removing backgrounds from images and photos.',
      url: PAGE_URL,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web Browser',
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
          name: 'Remove Background',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export const metadata = {
  title: 'Free Background Remover Online — Remove Image Background',

  description:
    'Remove background from images online for free. Automatically erase backgrounds from photos and create transparent PNGs in seconds.',

  alternates: {
    canonical: '/remove-background',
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
    title: 'Free Background Remover Online — Remove Image Background',
    description:
      'Remove image backgrounds online for free. Create transparent PNGs from photos and pictures in seconds.',
    type: 'website',
    url: '/remove-background',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Free Background Remover Online — Remove Image Background',
    description:
      'Remove image backgrounds online for free and create transparent PNG images in seconds.',
  },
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
          {/* TOOL */}
          <section
            className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
            aria-labelledby="remove-background-title"
          >
            <ToolConverter
              slug="remove-background"
              headline="Remove Background from Image Online"
              description="Free online background remover that automatically removes backgrounds from photos and creates transparent images."
              icon="Sparkles"
              accept="image/*"
              format={FORMATS}
              multiple={false}
              theme={THEME}
            />
          </section>

                          <PageThemeSync theme={THEME} />
      

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
{/* INTERNAL LINKS */}
          <ToolsGrid
            heading="More Free Image Tools"
            currentSlug="remove-background"
             theme={THEME}
          />
  {/* FEATURES */}
          <Features
            features={FEATURES}
            theme={THEME}
          />
              {/* INTRODUCTION */}
          <section className="mx-auto max-w-[960px] px-5 pb-12">
            <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
              Free Background Remover Online
            </h2>

            <p className="mt-4 leading-7">
              Remove the background from an image online with our free
              background remover. Upload a photo or picture and the tool
              automatically detects the main subject and separates it from
              the background.
            </p>

            <p className="mt-4 leading-7">
              Use the result for product photos, portraits, ecommerce
              listings, social media graphics, presentations, documents,
              thumbnails, and other designs. Download the result as a
              transparent image when you need the subject without its
              original background.
            </p>
          </section>

        

          {/* HOW TO */}
          <section className="mx-auto max-w-[960px] px-5 py-12">
            <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
              How to Remove a Background from an Image
            </h2>

            <p className="mt-4 leading-7">
              Removing an image background takes only a few steps. Upload
              your picture, let the background remover process it, check
              the result, and download the image.
            </p>

            <ol className="mt-6 list-decimal space-y-3 pl-6">
              <li>
                Upload the photo or image you want to edit.
              </li>

              <li>
                Let the background remover automatically detect the
                main subject.
              </li>

              <li>
                Preview the result and check the subject edges.
              </li>

              <li>
                Download the image with the background removed.
              </li>
            </ol>
          </section>
          {/* USE CASES */}
          <section className="mx-auto max-w-[960px] px-5 py-12">
            <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
              Remove Backgrounds from Photos and Pictures
            </h2>

            <div className="mt-8 space-y-8">
              <article>
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  Remove Background from Product Photos
                </h3>

                <p className="mt-2 leading-7">
                  Remove distracting backgrounds from product photography
                  to create cleaner images for ecommerce stores, catalogs,
                  marketplaces, advertisements, and product listings.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  Remove Background from Portraits
                </h3>

                <p className="mt-2 leading-7">
                  Use the background remover to isolate people from their
                  surroundings. Transparent portrait images can be useful
                  for profile graphics, presentations, social media,
                  thumbnails, and creative designs.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  Create a Transparent Background
                </h3>

                <p className="mt-2 leading-7">
                  Removing the original background lets you place the
                  subject over a different design, color, image, or
                  transparent canvas.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  Remove an Image Background Online
                </h3>

                <p className="mt-2 leading-7">
                  You can remove an image background directly in your
                  browser without needing complicated desktop photo
                  editing software.
                </p>
              </article>
            </div>
          </section>

        

          {/* QUALITY / EXPLANATION */}
          <section className="mx-auto max-w-[960px] px-5 py-12">
            <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
              Fast Online Background Removal
            </h2>

            <p className="mt-4 leading-7">
              A background remover separates the main subject of an image
              from the surrounding background. This makes it easier to
              create transparent product images, isolated portraits, and
              clean graphics without manually editing every part of a
              photo.
            </p>

            <p className="mt-4 leading-7">
              For the best results, use a clear image where the main
              subject is easy to distinguish from the background. Images
              with strong contrast between the subject and background can
              make automatic background detection easier.
            </p>
          </section>

          {/* FAQ */}
          <section className="mx-auto max-w-[960px] px-5 py-12" style={{ color: THEME.primary }}>
            <h2 className="text-2xl font-bold">
              Frequently Asked Questions About Removing Image Backgrounds
            </h2>

            <div className="mt-8">
              <FAQ_remove_background
                faqs={FAQS}
                theme={THEME}
              />
            </div>
          </section>

          
        </main>

        <SiteFooter theme={THEME}/>
      </div>
    </>
  );
}