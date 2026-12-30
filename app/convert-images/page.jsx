import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_convert_images, FAQS } from '@/components/faq/Faqconvert_images';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://freepdfconvert.io';

const PAGE_URL = `${SITE_URL}/convert-images`;

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = [
  'JPG',
  'PNG',
  'WEBP',
  'GIF',
  'TIFF',
  'BMP',
  'HEIC',
];

const HOW_TO = [
  'Upload one or more image files.',
  'Choose the image format you want to convert to.',
  'Start the image conversion.',
  'Download your converted images individually or as a ZIP file.',
];

const FEATURES = [
  'Convert images online',
  'JPG, PNG, WEBP, GIF and TIFF support',
  'Batch image conversion',
  'Convert multiple images at once',
  'Quality and compression controls',
  'Fast browser-based conversion',
  'No desktop software required',
  'Free online image converter',
];


const JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: 'Convert Images Online',
    description:
      'Convert images online between JPG, PNG, WEBP, GIF, TIFF and other popular image formats.',
    inLanguage: 'en',
    isPartOf: {
      '@type': 'WebSite',
      url: SITE_URL,
    },
    breadcrumb: {
      '@id': `${PAGE_URL}#breadcrumb`,
    },
  },

  {
    '@context': 'https://schema.org',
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
        name: 'Convert Images',
        item: PAGE_URL,
      },
    ],
  },

  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${PAGE_URL}#application`,
    name: 'Online Image Converter',
    url: PAGE_URL,
    description:
      'Online image converter for converting images between popular formats including JPG, PNG, WEBP, GIF and TIFF.',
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
    '@context': 'https://schema.org',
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
];

function JsonLd() {
  return (
    <>
      {JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      ))}
    </>
  );
}

export const metadata = {
  title: 'Convert Images Online – JPG, PNG, WEBP Converter',
  description:
    'Convert images online for free. Convert JPG, PNG, WEBP, GIF and TIFF images in batches with our fast online image converter.',
  alternates: {
    canonical: '/convert-images',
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
    title: 'Convert Images Online – JPG, PNG, WEBP Converter',
    description:
      'Convert JPG, PNG, WEBP, GIF and TIFF images online. Batch convert images quickly from your browser.',
    siteName: 'Your Website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Convert Images Online – JPG, PNG, WEBP Converter',
    description:
      'Convert JPG, PNG, WEBP, GIF and TIFF images online with a fast batch image converter.',
  },
};

export default function Page() {
  return (
    <>
      <JsonLd />

      <div className='bg-[#FDF0EC]'>
        <SiteHeader theme={THEME} />

        <main>
          {/* HERO + TOOL */}
          <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
            <div className="mb-8 text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: THEME.primary }}>
                Convert Images Online
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-gray-600">
                Convert images between JPG, PNG, WEBP, GIF, TIFF and other
                popular formats. Batch convert multiple images online for free.
              </p>
            </div>
          <PageThemeSync theme={THEME} />

            <ToolConverter
              slug="convert-images"
              toolOptions={['output_format']}
              headline="Online Image Converter"
              description="Convert JPG, PNG, WEBP, GIF, TIFF and other supported image formats online."
              icon="Image"
              accept="image/*"
              multiple={true}
              formats={FORMATS}
              theme={THEME}
            />
          </section>

          {/* QUICK ANSWER */}
          <section className="mx-auto max-w-[900px] px-5 pb-12">
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
                How to convert images
              </h2>

              <p className="mt-3 leading-7 text-gray-600">
                To convert images online, upload one or more supported image
                files, choose the output format, and start the conversion.
                After processing, download your converted images individually
                or as a ZIP file when available.
              </p>

              <ol className="mt-5 list-decimal space-y-2 pl-6 text-gray-700">
                <li>Upload your image files.</li>
                <li>Select the output image format.</li>
                <li>Convert the images.</li>
                <li>Download your converted files.</li>
              </ol>
            </div>
          </section>

          

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
    <ToolsGrid
                heading="Related Tools"
                currentSlug="convert-images"
                theme={THEME}
              />
     
          <Features
            features={FEATURES}
            theme={THEME}
          />
{/* CORE SEO CONTENT */}
<section className="mx-auto max-w-[900px] px-5 py-12">
  <article className="max-w-none">

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert images online
    </h2>

    <p className="mb-6 leading-7">
      Need to convert images to a different file format? This online
      image converter lets you change supported images between
      popular formats such as JPG, PNG, WEBP, GIF and TIFF. You can
      upload multiple images and convert them in a single workflow.
    </p>

    <p className="mb-6 leading-7">
      An online image converter is useful when you need a different
      format for a website, document, presentation, social media
      upload, image editor or another application.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert images to JPG
    </h2>

    <p className="mb-6 leading-7">
      JPG is a widely supported image format that works well for
      photographs and many web images. To convert images to JPG,
      upload your files above, choose JPG as the output format and
      start the conversion.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert images to PNG
    </h2>

    <p className="mb-6 leading-7">
      PNG is useful when you need lossless image quality or
      transparency. Upload your image files and select PNG as the
      target format to convert supported images to PNG.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert images to WEBP
    </h2>

    <p className="mb-6 leading-7">
      WEBP is a modern image format commonly used on websites. It can
      provide efficient compression while maintaining good image
      quality. You can convert supported images to WEBP using the
      converter above.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert images to GIF
    </h2>

    <p className="mb-6 leading-7">
      GIF is commonly used for simple graphics and animations. If
      your source image is supported by the converter, you can select
      GIF as the target format and convert the image online.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Batch image conversion
    </h2>

    <p className="mb-6 leading-7">
      Converting images one at a time can be slow when you have many
      files. Batch conversion lets you upload multiple images and
      process them together, making it easier to convert a collection
      of files to the same output format.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Image converter for Windows and Mac
    </h2>

    <p className="mb-6 leading-7">
      You can use this image converter on Windows and Mac through a
      modern web browser. There is no need to install a separate
      desktop image conversion application for supported formats.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Which image format should you use?
    </h2>

    <div className="mb-8 overflow-x-auto">
      <table className="w-full border-collapse border text-left">
        <thead>
          <tr>
            <th className="border p-3">Format</th>
            <th className="border p-3">Best for</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="border p-3 font-medium">JPG</td>
            <td className="border p-3">
              Photos and smaller image files
            </td>
          </tr>

          <tr>
            <td className="border p-3 font-medium">PNG</td>
            <td className="border p-3">
              Transparency and lossless graphics
            </td>
          </tr>

          <tr>
            <td className="border p-3 font-medium">WEBP</td>
            <td className="border p-3">
              Modern websites and efficient compression
            </td>
          </tr>

          <tr>
            <td className="border p-3 font-medium">GIF</td>
            <td className="border p-3">
              Simple graphics and animations
            </td>
          </tr>

          <tr>
            <td className="border p-3 font-medium">TIFF</td>
            <td className="border p-3">
              High-quality image workflows
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Why convert images?
    </h2>

    <ul className="mb-8 list-disc space-y-2 pl-6">
      <li>Prepare images for websites</li>
      <li>Reduce compatibility problems</li>
      <li>Use a format required by an application</li>
      <li>Prepare images for editing</li>
      <li>Convert multiple images at once</li>
      <li>Change images to a web-friendly format</li>
    </ul>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Need to convert images to PDF?
    </h2>

    <p className="leading-7">
      If your goal is to turn one or more images into a PDF document,
      use a dedicated image-to-PDF tool rather than this image-format
      converter. Keeping the conversion tools separate makes it
      easier to choose the correct output for your file.
    </p>

  </article>
</section>
          {/* FAQ */}
          <section className="mx-auto max-w-[900px] px-5 py-12">
            <div className="mb-8">
              <h2 className="text-3xl font-bold" style={{ color: THEME.primary }}>
                Image Converter FAQs
              </h2>

              <p className="mt-3 text-gray-600">
                Common questions about converting images between JPG, PNG,
                WEBP, GIF and other formats.
              </p>
            </div>

            <FAQ_convert_images
              faqs={FAQS}
              theme={THEME}
            />
          </section>

 

        </main>

        <SiteFooter theme={THEME}/>
      </div>
    </>
  );
}