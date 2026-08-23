import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS ,FAQ_pdf_to_png} from '@/components/faq/Faqpdf-to-png';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

export const metadata = {
  title: 'PDF to PNG Converter Online Free | FreePDFConvert',

  description:
    'Convert PDF to PNG online for free. Turn PDF pages into clear PNG images with easy downloads, no registration, and support for multi-page PDFs.',

  alternates: {
    canonical: 'https://freepdfconvert.io/pdf-to-png',
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: 'PDF to PNG Converter Online Free | FreePDFConvert',
    description:
      'Convert PDF to PNG online for free. Turn PDF pages into clear PNG images and download your PNG files easily.',
    url: 'https://freepdfconvert.io/pdf-to-png',
    siteName: 'FreePDFConvert',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'PDF to PNG Converter Online Free | FreePDFConvert',
    description:
      'Convert PDF files to PNG images online for free with FreePDFConvert.',
  },
};

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['PDF', 'PNG'];

const HOW_TO = [
  'Upload your PDF file using the converter above.',
  'Click Convert to PNG to start converting your PDF pages.',
  'Download your PNG images when the conversion is complete.',
];

const FEATURES = [
  'Clear PNG image output',
  'Supports multi-page PDF files',
  'Fast online PDF to PNG conversion',
  'No software installation required',
  'Free online PDF converter',
  'Easy PNG downloads',
];


const RELATED = [
  'png-to-pdf',
  'pdf-to-jpg',
  'pdf-to-svg',
  'convert-images',
];

const FAQ_SCHEMA = FAQS.map((item) => ({
  '@type': 'Question',
  name: item.q,
  acceptedAnswer: {
    '@type': 'Answer',
    text: item.a,
  },
}));

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': 'https://freepdfconvert.io/pdf-to-png#webapplication',
      name: 'PDF to PNG Converter',
      url: 'https://freepdfconvert.io/pdf-to-png',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires a modern web browser',
      description:
        'Online tool for converting PDF pages into PNG images.',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://freepdfconvert.io/pdf-to-png#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://freepdfconvert.io/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PDF to PNG',
          item: 'https://freepdfconvert.io/pdf-to-png',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://freepdfconvert.io/pdf-to-png#faq',
      mainEntity: FAQ_SCHEMA,
    },
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Main PDF to PNG converter */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-to-png-heading"
        >
          <ToolConverter
            slug="pdf-to-png"
            headline="PDF to PNG Converter"
            description="Convert PDF pages to PNG images online for free."
            icon="Image"
            accept=".pdf,application/pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

      

        {/* Conversion instructions */}
        <section
          className="mx-auto max-w-[900px] px-5 py-12"
          aria-labelledby="how-to-convert-pdf-to-png"
        >
          

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>

      

<section className="pb-8">
          <ToolsGrid
            heading="Related PDF & Image Tools"
            currentSlug="pdf-to-png"
            theme={THEME}
          />
        </section>
        <Features
          features={FEATURES}
          theme={THEME}
        />
                    <PageThemeSync theme={THEME} />

    {/* Why PNG section */}
<section className="mx-auto max-w-[900px] px-5 pb-12">
  <div
    className="max-w-none"
   
  >
    <h2 className="mb-4 text-2xl font-bold" style={{ color: THEME.primary }}>
      Why Convert PDF Pages to PNG?
    </h2>

    <p className="mb-6 leading-7">
      PNG is a popular image format for documents, screenshots,
      diagrams, logos, illustrations, and pages containing text.
      Unlike JPEG compression, PNG uses lossless compression, which
      can help preserve sharp edges and text when the page is
      rendered as an image.
    </p>

    <h3 className="mb-3 text-xl font-semibold" style={{ color: THEME.primary }}>
      PDF to PNG is useful for:
    </h3>

    <ul className="mb-6 list-disc space-y-2 pl-6">
      <li>Sharing individual PDF pages as images</li>
      <li>Adding document pages to presentations</li>
      <li>Using PDF pages in graphic design projects</li>
      <li>Uploading document pages to websites</li>
      <li>Creating screenshots or image previews</li>
      <li>Editing PDF page images in image software</li>
    </ul>
  </div>
</section>

{/* PDF to PNG vs JPG */}
<section className="mx-auto max-w-[900px] px-5 py-12">
  <div
    className="max-w-none"
  >
    <h2 className="mb-4 text-2xl font-bold" style={{ color: THEME.primary }}>
      PDF to PNG vs PDF to JPG
    </h2>

    <p className="mb-6 leading-7">
      Both PNG and JPG can be used to turn PDF pages into images, but
      they are designed for different situations.
    </p>

    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr>
            <th className="border px-4 py-3 font-semibold">
              Feature
            </th>
            <th className="border px-4 py-3 font-semibold">
              PNG
            </th>
            <th className="border px-4 py-3 font-semibold">
              JPG
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="border px-4 py-3">
              Compression
            </td>
            <td className="border px-4 py-3">
              Lossless
            </td>
            <td className="border px-4 py-3">
              Lossy
            </td>
          </tr>

          <tr>
            <td className="border px-4 py-3">
              Text and sharp graphics
            </td>
            <td className="border px-4 py-3">
              Excellent
            </td>
            <td className="border px-4 py-3">
              Good
            </td>
          </tr>

          <tr>
            <td className="border px-4 py-3">
              Typical file size
            </td>
            <td className="border px-4 py-3">
              Larger
            </td>
            <td className="border px-4 py-3">
              Smaller
            </td>
          </tr>

          <tr>
            <td className="border px-4 py-3">
              Best for
            </td>
            <td className="border px-4 py-3">
              Documents, text, graphics
            </td>
            <td className="border px-4 py-3">
              Photos and smaller images
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <p className="leading-7">
      If your PDF contains text, diagrams, screenshots, or graphics
      where image clarity is important, PNG can be a useful choice.
      If smaller image files are more important, JPG may be preferable.
    </p>
  </div>
</section>

{/* Detailed informational section */}
<section className="mx-auto max-w-[900px] px-5 pb-12">
  <div
    className="max-w-none"
    
  >
    <h2 className="mb-4 text-2xl font-bold" style={{ color: THEME.primary }}>
      Convert PDF to PNG on Windows, Mac, or iPhone
    </h2>

    <p className="mb-6 leading-7">
      You can convert a PDF to PNG from a modern browser without
      installing a separate PDF application. The same basic process
      works across Windows, Mac, and supported mobile devices.
    </p>

    <h3 className="mb-3 text-xl font-semibold" style={{ color: THEME.primary }}>
      PDF to PNG on Windows
    </h3>

    <p className="mb-6 leading-7">
      Open the converter in your browser, upload your PDF, start the
      conversion, and download the PNG images. This is useful when you
      need to quickly turn a PDF page into an image without installing
      additional software.
    </p>

    <h3 className="mb-3 text-xl font-semibold" style={{ color: THEME.primary }}>
      PDF to PNG on Mac
    </h3>

    <p className="mb-6 leading-7">
      Mac users can also use the online converter from a supported
      browser. Upload the PDF and download the converted PNG images
      after processing.
    </p>

    <h3 className="mb-3 text-xl font-semibold">
      PDF to PNG on iPhone
    </h3>

    <p className="leading-7">
      If you are working from an iPhone, you can open the converter in
      a supported mobile browser and upload your PDF. After conversion,
      download the PNG files to your device.
    </p>
  </div>
</section>

{/* Features / benefits */}
<section className="mx-auto max-w-[900px] px-5 pb-12">
  <div
    className="max-w-none"
    
  >
    <h2 className="mb-4 text-2xl font-bold" style={{ color: THEME.primary }}>
      What Makes a Good PDF to PNG Converter?
    </h2>

    <p className="mb-6 leading-7">
      A useful PDF to PNG converter should make the conversion process
      simple while producing clear image output. It should also make
      downloading the converted files straightforward and work across
      common browsers and devices.
    </p>

    <p className="leading-7">
      FreePDFConvert is designed around a simple workflow: upload your
      PDF, convert the pages to PNG, and download the resulting images.
    </p>
  </div>
</section>

{/* FAQ */}
<section
  className="mx-auto max-w-[900px] px-5 pb-12"
  aria-labelledby="pdf-to-png-faq"
>
  <div
    className="max-w-none mb-8"
    style={{ color: THEME.primary }}
  >
    <h2
      id="pdf-to-png-faq"
      className="mb-4 text-2xl font-bold"
    >
      PDF to PNG Converter FAQs
    </h2>

    <p className="leading-7">
      Find answers to common questions about converting PDF files to
      PNG images online.
    </p>
  </div>

  <FAQ_pdf_to_png
    faqs={FAQS}
    theme={THEME}
  />
</section>
        

     
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}