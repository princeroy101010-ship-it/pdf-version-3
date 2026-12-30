import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_png_to_pdf } from '@/components/faq/Faqpng-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';

const PAGE_URL = `${SITE_URL}/png-to-pdf`;

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['PNG', 'PDF'];

const HOW_TO = [
  'Select or drag and drop one or more PNG images into the converter.',
  'Arrange your images and choose the page orientation or layout you want.',
  'Start the conversion and let the PNG to PDF converter create your PDF.',
  'Download your finished PDF file.',
];

const FEATURES = [
  'Convert PNG to PDF online',
  'Convert multiple PNG images at once',
  'Combine multiple PNGs into one PDF',
  'Preserve PNG image quality and transparency',
  'Choose portrait or landscape page orientation',
  'Fast PDF conversion',
  'No watermark added to converted files',
  'Works directly in your web browser',
];



const RELATED = [
  'jpg-to-pdf',
  'webp-to-pdf',
  'pdf-to-png',
  'convert-images',
];

function JsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'https://freepdfconvert.io',
      },
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'PNG to PDF Converter - Convert PNG to PDF Online Free',
        description:
          'Convert PNG images to PDF online for free. Combine multiple PNG files into one PDF, preserve image quality, and download your PDF document.',
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
        breadcrumb: {
          '@id': `${PAGE_URL}#breadcrumb`,
        },
        mainEntity: {
          '@id': `${PAGE_URL}#application`,
        },
      },
      {
        '@type': 'WebApplication',
        '@id': `${PAGE_URL}#application`,
        name: 'PNG to PDF Converter',
        url: PAGE_URL,
        description:
          'Free online PNG to PDF converter for converting one or multiple PNG images into PDF documents.',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript and a modern web browser',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: [
          'PNG to PDF conversion',
          'Multiple PNG image conversion',
          'Image to PDF conversion',
          'PDF page orientation',
          'PNG transparency support',
        ],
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
            name: 'PNG to PDF',
            item: PAGE_URL,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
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

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: 'PNG to PDF Converter – Convert PNG to PDF Online Free',

  description:
    'Convert PNG to PDF online for free. Turn PNG images into high-quality PDF files, combine multiple PNGs, and download your PDF in seconds.',

  keywords: [
    'png to pdf',
    'png to pdf converter',
    'convert png to pdf',
    'convert png to pdf online',
    'png to pdf online',
    'png to pdf free',
    'free png to pdf converter',
    'how to convert png to pdf',
    'how to convert png to pdf online',
    'how to change png to pdf',
    'how to convert a png to pdf',
    'how to turn png to pdf',
    'how to make png to pdf',
    'how to convert from png to pdf',
    'how to save png to pdf',
  ],

  alternates: {
    canonical: '/png-to-pdf',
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
    title: 'PNG to PDF Converter – Convert PNG to PDF Online Free',
    description:
      'Convert PNG images to PDF online for free. Combine multiple PNG files, choose your layout, and download your PDF.',
    siteName: 'https://freepdfconvert.io',
    locale: 'en_US',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'PNG to PDF Converter – Convert PNG to PDF Online Free',
    description:
      'Convert PNG images to PDF online for free. Combine multiple PNG files and download your PDF.',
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
          <section
            className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
            aria-labelledby="png-to-pdf-title"
          >
            <div className="mb-8 text-center">
              <h1
                id="png-to-pdf-title"
                className="text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: THEME.primary }}
              >
                PNG to PDF Converter
              </h1>

              <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
                Convert PNG to PDF online for free. Turn one or multiple PNG
                images into high-quality PDF documents in seconds.
              </p>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-500">
                Upload your PNG files, arrange them in the order you want,
                choose your available page settings, and download your PDF.
              </p>
            </div>

            <ToolConverter
              slug="png-to-pdf"
              headline="Convert PNG to PDF Online"
              description="Upload one or more PNG images and convert them into PDF files quickly and easily."
              icon="Image"
              accept=".png"
              format={FORMATS}
              multiple={true}
              theme={THEME}
            />
          </section>

         
<section className="mx-auto max-w-[960px] px-5 py-12">
  <div className="mx-auto max-w-3xl">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert PNG to PDF Online
    </h2>

    <p className="mb-6 leading-7">
      Need to convert a PNG image into a PDF? Our PNG to PDF
      converter lets you turn PNG files into PDF documents directly
      from your browser. You can upload a single PNG or multiple PNG
      images and create a PDF without installing additional
      software.
    </p>

    <p className="leading-7">
      A PDF is useful when you need to share, print, archive, or
      organize images as a document. Converting multiple PNG images
      can also make it easier to combine screenshots, scanned
      graphics, diagrams, forms, or other image-based pages into one
      PDF.
    </p>
  </div>
</section>

          {/* HOW TO */}
          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
                              <PageThemeSync theme={THEME} />
          
  <ToolsGrid
            heading="Related PDF & Image Tools"
            currentSlug="png-to-pdf"
            theme={THEME}
          />
          {/* FEATURE / BENEFIT CONTENT */}
          <Features
            features={FEATURES}
            theme={THEME}
          />
<InternalResourceLinks
  currentSlug="png-to-pdf"
theme={THEME}
/>
      <section className="mx-auto max-w-[960px] px-5 py-12">
  <div className="mx-auto max-w-3xl">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Convert PNG to PDF
    </h2>

    <p className="mb-6 leading-7">
      Converting PNG to PDF only takes a few steps. Upload your PNG
      image, choose the available page or layout options, start the
      conversion, and download the finished PDF.
    </p>

    <ol className="mb-6 list-decimal space-y-3 pl-6">
      <li>
        <strong>Upload your PNG files.</strong> Select one or more
        PNG images from your computer or device.
      </li>
      <li>
        <strong>Arrange your images.</strong> If you are converting
        multiple PNGs, place them in the order you want in the PDF.
      </li>
      <li>
        <strong>Choose your layout.</strong> Select the available
        orientation or page settings that match your document.
      </li>
      <li>
        <strong>Convert PNG to PDF.</strong> Start the conversion
        and wait for the PDF to be generated.
      </li>
      <li>
        <strong>Download your PDF.</strong> Save the converted PDF
        to your device.
      </li>
    </ol>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert Multiple PNG Images to One PDF
    </h2>

    <p className="mb-6 leading-7">
      If you have several PNG images, you can combine them into a
      single PDF document instead of creating separate PDF files.
      This is useful for screenshots, scanned pages, presentations,
      diagrams, receipts, forms, and image collections.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      PNG to PDF Without Installing Software
    </h2>

    <p className="mb-6 leading-7">
      An online PNG to PDF converter is useful when you need a quick
      conversion from a computer, tablet, or phone. You can use the
      converter from a modern web browser rather than installing a
      dedicated desktop application.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Why Convert PNG Images to PDF?
    </h2>

    <p className="mb-6 leading-7">
      PNG is excellent for high-quality graphics and images, while
      PDF is designed for sharing and presenting documents. Putting
      PNG images into a PDF can make a collection of images easier
      to send, print, organize, and archive.
    </p>

    <ul className="mb-6 list-disc space-y-2 pl-6">
      <li>Combine several PNG images into one document.</li>
      <li>Create a PDF from screenshots or scanned images.</li>
      <li>Prepare images for printing or sharing.</li>
      <li>Keep image-based pages together in one file.</li>
      <li>Choose a consistent document layout.</li>
    </ul>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      PNG to PDF on Any Device
    </h2>

    <p className="leading-7">
      You can use the PNG to PDF converter from a supported modern
      browser on desktop or mobile devices. The conversion workflow
      is simple: upload your PNG, convert it, and download the PDF.
    </p>
  </div>
</section>

        
          {/* FAQ */}
          <FAQ_png_to_pdf
            faqs={FAQS}
            theme={THEME}
          />

          {/* INTERNAL LINKING */}
          <section className="mx-auto max-w-[960px] px-5 py-10">
            <div className="prose prose-lg mx-auto max-w-3xl">
              <h2>More Image and PDF Conversion Tools</h2>

              <p>
                Need another image or PDF conversion? Explore related tools
                for converting JPG, WebP, and PDF files.
              </p>
            </div>
          </section>

        

        </main>

        <SiteFooter theme={THEME}/>
      </div>
    </>
  );
}