import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_tiff_to_pdf } from '@/components/faq/Faqtiff-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';


const SITE_URL = 'https://freepdfconvert.io';


const PAGE_URL = `${SITE_URL}/tiff-to-pdf`;

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['TIFF', 'TIF'];

const HOW_TO = [
  'Upload one or more TIFF or TIF files to the converter.',
  'Arrange multiple TIFF images in the order you want in your PDF.',
  'Choose the available page layout or orientation settings.',
  'Start the TIFF to PDF conversion.',
  'Download your converted PDF file.',
];

const FEATURES = [
  'Convert TIFF and TIF files to PDF',
  'Support for multi-page TIFF files',
  'Convert multiple TIFF images at once',
  'Combine TIFF images into one PDF',
  'Arrange multiple images before conversion',
  'Preserve image detail during conversion',
  'Works online in a modern web browser',
  'No PDF software installation required',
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
        name: 'TIFF to PDF Converter – Convert TIFF to PDF Online Free',
        description:
          'Convert TIFF and TIF files to PDF online. Convert multi-page TIFF files, combine multiple TIFF images, and download your PDF document.',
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
        '@type': 'SoftwareApplication',
        '@id': `${PAGE_URL}#application`,
        name: 'TIFF to PDF Converter',
        url: PAGE_URL,
        description:
          'Online TIFF and TIF to PDF converter for converting single, multi-page, and multiple TIFF image files into PDF documents.',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Windows, macOS, Linux, Android, iOS',
        browserRequirements:
          'Requires JavaScript and a modern web browser',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: [
          'TIFF to PDF conversion',
          'TIF to PDF conversion',
          'Multi-page TIFF support',
          'Multiple TIFF file conversion',
          'Combine TIFF images into PDF',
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
            name: 'TIFF to PDF',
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

  title: 'TIFF to PDF Converter – Convert TIFF to PDF Online Free',

  description:
    'Convert TIFF to PDF online for free. Convert TIFF and TIF files, including multi-page TIFF images, into PDF documents and download them instantly.',

  keywords: [
    'tiff to pdf',
    'convert tiff to pdf',
    'tiff file to pdf',
    'tiff format to pdf',
    'tiff to pdf converter',
    'tiff converter',
    'tif to pdf',
    'tif file to pdf',
    'convert tif to pdf',
    'tiff to pdf online',
    'tiff to pdf free',
    'free tiff to pdf converter',
    'how to convert tiff to pdf',
    'how to convert tiff to pdf online',
    'how to turn a tiff into a pdf',
    'how to change tiff to pdf',
    'how to convert from tiff to pdf',
    'how do i convert a tiff file to pdf',
    'how to convert a tiff to pdf',
  ],

  alternates: {
    canonical: '/tiff-to-pdf',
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
    title: 'TIFF to PDF Converter – Convert TIFF to PDF Online Free',
    description:
      'Convert TIFF and TIF files to PDF online. Support multi-page TIFF files and combine multiple images into one PDF.',
    siteName: 'https://freepdfconvert.io',
    locale: 'en_US',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'TIFF to PDF Converter – Convert TIFF to PDF Online Free',
    description:
      'Convert TIFF and TIF files to PDF online. Convert multi-page TIFF files and download your PDF.',
  },
};

export default function Page() {
  return (
    <>
      <JsonLd />

      <div className='bg-[#FDF0EC]'>
        <SiteHeader theme={THEME} />

        <main>
          {/* =========================================================
              HERO + CONVERTER
          ========================================================= */}
                    <PageThemeSync theme={THEME} />

          <section
            className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
            aria-labelledby="tiff-to-pdf-title"
          >
            <div className="mb-8 text-center">
              <h1
                id="tiff-to-pdf-title"
                className="text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: THEME.primary }}
              >
                TIFF to PDF Converter
              </h1>

              <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
                Convert TIFF to PDF online for free. Convert TIFF and TIF
                images, including multi-page TIFF files, into PDF documents.
              </p>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-500">
                Upload one or more TIFF files, arrange their order, convert
                them to PDF, and download your finished document.
              </p>
            </div>

            <ToolConverter
              slug="tiff-to-pdf"
              headline="Convert TIFF to PDF Online"
              description="Upload TIFF or TIF files and convert them into PDF documents quickly."
              icon="Image"
              accept=".tiff,.tif"
              multiple={true}
              formats={FORMATS}
              theme={THEME}
            />
          </section>

          {/* =========================================================
    

          {/* =========================================================
              SHORT ANSWER
          ========================================================= */}

        <section className="mx-auto max-w-[960px] px-5 py-12">
  <div className="mx-auto max-w-3xl">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert TIFF to PDF Online
    </h2>

    <p className="mb-6 leading-7">
      A TIFF to PDF converter turns TIFF or TIF image files into
      PDF documents that are easier to share, print, organize, and
      open across devices. Upload your TIFF file above to create a
      PDF directly from your browser.
    </p>

    <p className="leading-7">
      You can convert a single TIFF image, a multi-page TIFF
      document, or multiple TIFF files depending on the capabilities
      of the converter. When working with multiple files, arrange
      them in the order you want before starting the conversion.
    </p>
  </div>
</section>

          {/* =========================================================
              HOW TO
          ========================================================= */}

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
     <ToolsGrid
            heading="Related PDF & Image Tools"
            currentSlug="tiff-to-pdf"
            theme={THEME} 
          />
          {/* =========================================================
              FEATURES
          ========================================================= */}

          <Features
            features={FEATURES}
            theme={THEME}
          />

  <InternalResourceLinks
  currentSlug="tiff-to-pdf"
theme={THEME}
/>
          {/* =========================================================
              DETAILED CONTENT
          ========================================================= */}

         <section className="mx-auto max-w-[960px] px-5 py-12">
  <div className="mx-auto max-w-3xl">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Convert TIFF to PDF
    </h2>

    <p className="mb-6 leading-7">
      Converting a TIFF file to PDF can be done in a few simple
      steps. Use the converter above to upload your TIFF or TIF
      image, configure the available options, and download the
      resulting PDF.
    </p>

    <ol className="mb-6 list-decimal space-y-3 pl-6">
      <li>
        <strong>Upload your TIFF file.</strong> Select a TIFF or TIF
        image from your device or drag it into the converter.
      </li>

      <li>
        <strong>Add additional TIFF files if needed.</strong> For
        multiple images, upload the files you want included in the
        PDF.
      </li>

      <li>
        <strong>Arrange the files.</strong> Put multiple TIFF
        images in the order you want them to appear.
      </li>

      <li>
        <strong>Start the conversion.</strong> Convert your TIFF
        images into a PDF document.
      </li>

      <li>
        <strong>Download the PDF.</strong> Save the completed PDF
        file to your computer or device.
      </li>
    </ol>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert Multi-Page TIFF to PDF
    </h2>

    <p className="mb-6 leading-7">
      TIFF can contain multiple pages in a single image file. If
      your TIFF file contains multiple pages, the converter can
      process the pages into a PDF document when multi-page TIFF
      support is available.
    </p>

    <p className="mb-6 leading-7">
      Multi-page TIFF files are commonly used for scanned documents,
      technical drawings, archival images, and other collections of
      high-quality pages. Converting these files to PDF can make
      them easier to share and view.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert Multiple TIFF Files to One PDF
    </h2>

    <p className="mb-6 leading-7">
      If you have separate TIFF files for different pages, you can
      combine them into a single PDF. Upload the TIFF images and
      arrange them in the desired order before converting.
    </p>

    <p className="mb-6 leading-7">
      This workflow is useful for scanned documents, image
      collections, drawings, records, and other documents stored as
      separate TIFF files.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      TIFF to PDF Online Without Installing Software
    </h2>

    <p className="mb-6 leading-7">
      An online TIFF to PDF converter lets you convert supported
      TIFF and TIF files through a modern web browser. This can be
      useful when you need to convert a file without installing
      dedicated TIFF conversion software.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Convert TIF to PDF
    </h2>

    <p className="mb-6 leading-7">
      TIF and TIFF are commonly used extensions for the Tagged Image
      File Format. If your file ends with <code>.tif</code>, you can
      upload it using the same TIFF to PDF conversion workflow.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      TIFF to PDF on Windows and Mac
    </h2>

    <p className="mb-6 leading-7">
      You can convert TIFF to PDF on Windows or Mac using a modern
      browser. Upload your TIFF or TIF file, start the conversion,
      and download the resulting PDF.
    </p>

    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Why Convert TIFF to PDF?
    </h2>

    <p className="mb-6 leading-7">
      TIFF is useful for storing high-quality raster images, but PDF
      is often more convenient when a file needs to be shared,
      printed, presented, or organized as a document.
    </p>

    <ul className="mb-6 list-disc space-y-2 pl-6">
      <li>Share image-based documents more easily.</li>
      <li>Combine multiple pages into one PDF.</li>
      <li>Create a PDF from scanned TIFF images.</li>
      <li>Keep related images together in one document.</li>
      <li>Use a widely supported document format.</li>
    </ul>
  </div>
</section>

{/* =========================================================
    QUESTION CLUSTER
========================================================== */}

<section className="mx-auto max-w-[960px] px-5 py-12">
  <div className="mx-auto max-w-3xl">
    <h2
      className="mb-4 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Convert TIFF to PDF
    </h2>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      How to convert TIFF to PDF?
    </h3>

    <p className="mb-6 leading-7">
      Upload your TIFF or TIF file to the converter above, start the
      conversion, and download the resulting PDF.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      How to turn a TIFF into a PDF?
    </h3>

    <p className="mb-6 leading-7">
      Select your TIFF file, upload it to the converter, convert the
      image, and download the generated PDF document.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      How to change TIFF to PDF?
    </h3>

    <p className="mb-6 leading-7">
      Upload the TIFF image and use the TIFF to PDF conversion tool
      to create a PDF version of the file.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      How to convert from TIFF to PDF?
    </h3>

    <p className="mb-6 leading-7">
      Add the TIFF file to the converter, start the conversion, and
      download your new PDF after processing.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      How do I convert a TIFF file to PDF?
    </h3>

    <p className="mb-6 leading-7">
      Upload your TIFF file above and convert it directly to PDF.
      You do not need to manually rename the file extension because
      the converter creates a real PDF document.
    </p>

    <h3
      className="mb-3 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      How to convert TIFF to PDF in Windows?
    </h3>

    <p className="leading-7">
      On Windows, upload your TIFF file to the online converter
      using a modern browser. Start the conversion and download the
      generated PDF.
    </p>
  </div>
</section>
          {/* =========================================================
              FAQ
          ========================================================= */}

          <FAQ_tiff_to_pdf
            faqs={FAQS}
            theme={THEME}
          />

          {/* =========================================================
              RELATED CONTENT
          ========================================================= */}

       

     

      
        </main>

        <SiteFooter theme={THEME}/>
      </div>
    </>
  );
}