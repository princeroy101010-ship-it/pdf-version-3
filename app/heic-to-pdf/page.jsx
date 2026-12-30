import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQ_heic_to_pdf, FAQS } from '@/components/faq/Faqheic-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';


const BASE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${BASE_URL}/heic-to-pdf`;

const THEME = {
  primary: '#7B3FA0',
  light: '#F3EDFA',
};

const FORMATS = ['HEIC', 'HEIF', 'PDF'];

const HOW_TO = [
  'Select and upload one or more HEIC or HEIF photos.',
  'Choose the conversion option and arrange your images in the desired page order.',
  'Convert your HEIC photos into PDF and download the finished PDF file.',
];

const FEATURES = [
  'Free online HEIC to PDF conversion',
  'Supports HEIC and HEIF photos',
  'Convert multiple HEIC images into one PDF',
  'High-quality PDF output',
  'Works on iPhone, Mac, Windows, and other devices',
  'No software installation required',
];



const FEATURES_CONTENT = [
  {
    title: 'Convert HEIC and HEIF Photos to PDF',
    text: 'Turn Apple HEIC and HEIF images into standard PDF documents that are easier to share, print, archive, and open across different devices and operating systems.',
  },
  {
    title: 'Create a PDF From Multiple HEIC Images',
    text: 'Upload multiple HEIC photos and combine them into one organized PDF. This is useful for photo collections, scanned documents, receipts, records, and image-based documents.',
  },
  {
    title: 'Works Online on iPhone, Mac, and Windows',
    text: 'Use the converter directly from a modern web browser. You can convert HEIC to PDF on iPhone, Mac, Windows, and other supported devices without installing a separate desktop application.',
  },
];

const RELATED = [
  'jpg-to-pdf',
  'png-to-pdf',
  'webp-to-pdf',
  'pdf-to-jpg',
  'pdf-to-png',
  'convert-images',
];

/*
 * JSON-LD
 *
 * The structured data below describes the actual page and the
 * functionality visible on the page.
 */
const WEBPAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: 'HEIC to PDF Converter - Free Online HEIC to PDF',
  description:
    'Convert HEIC and HEIF photos to PDF online for free. Convert Apple iPhone photos into shareable PDF documents on iPhone, Mac, Windows, and other devices.',
  inLanguage: 'en-US',
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${BASE_URL}#website`,
    url: BASE_URL,
    name: 'FreePDFConvert',
  },
  breadcrumb: {
    '@id': `${PAGE_URL}#breadcrumb`,
  },
  mainEntity: {
    '@id': `${PAGE_URL}#application`,
  },
};

const APPLICATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  '@id': `${PAGE_URL}#application`,
  name: 'HEIC to PDF Converter',
  url: PAGE_URL,
  description:
    'Free online tool for converting HEIC and HEIF photos into PDF documents.',
  applicationCategory: 'UtilitiesApplication',
  applicationSubCategory: 'Document Conversion',
  operatingSystem: 'Any',
  browserRequirements: 'Requires a modern web browser with JavaScript enabled.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  featureList: [
    'HEIC to PDF conversion',
    'HEIF to PDF conversion',
    'Multiple HEIC images to one PDF',
    'Online PDF conversion',
    'High-quality PDF output',
  ],
};

const HOWTO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  '@id': `${PAGE_URL}#how-to`,
  name: 'How to Convert HEIC to PDF',
  description:
    'Learn how to convert HEIC or HEIF photos into a PDF document online.',
  totalTime: 'PT2M',
  tool: [
    {
      '@type': 'HowToTool',
      name: 'Web browser',
    },
  ],
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Upload HEIC photos',
      text: 'Select and upload one or more HEIC or HEIF photos to the converter.',
      url: `${PAGE_URL}#converter`,
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Arrange your photos',
      text: 'Choose the conversion option and arrange the uploaded photos in the desired page order.',
      url: `${PAGE_URL}#converter`,
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Download the PDF',
      text: 'Convert the HEIC photos to PDF and download the completed PDF document.',
      url: `${PAGE_URL}#converter`,
    },
  ],
};

const FAQ_SCHEMA = {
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
};

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: BASE_URL,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'HEIC to PDF',
      item: PAGE_URL,
    },
  ],
};

const JSON_LD = [
  WEBPAGE_SCHEMA,
  APPLICATION_SCHEMA,
  HOWTO_SCHEMA,
  FAQ_SCHEMA,
  BREADCRUMB_SCHEMA,
];

export const metadata = {
  metadataBase: new URL(BASE_URL),

  title: 'HEIC to PDF Converter - Free Online HEIC to PDF',

  description:
    'Convert HEIC and HEIF photos to PDF online for free. Turn iPhone photos into PDF files on iPhone, Mac, Windows, or any browser.',

  alternates: {
    canonical: PAGE_URL,
  },

  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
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
    locale: 'en_US',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    title: 'HEIC to PDF Converter - Free Online HEIC to PDF',
    description:
      'Convert HEIC and HEIF photos to PDF online for free. Create PDF documents from iPhone photos on any device.',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'HEIC to PDF Converter - Free Online',
    description:
      'Convert HEIC and HEIF photos to PDF online for free on iPhone, Mac, Windows, and other devices.',
  },
};

function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(JSON_LD),
      }}
    />
  );
}

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <JsonLd />

      <SiteHeader theme={THEME} />

      <main>
        {/* =========================================================
            HERO / PRIMARY SEARCH INTENT
        ========================================================== */}
        <section
          id="converter"
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
        >
                    <PageThemeSync theme={THEME} />
          
          <ToolConverter
            slug="heic-to-pdf"
            headline="HEIC to PDF Converter"
            description="Convert HEIC and HEIF photos to PDF online for free. Create shareable PDF documents from iPhone photos in seconds."
            icon="Image"
            accept=".heic,.heif"
            multiple={true}
            formats={FORMATS}
            theme={THEME}
          />

          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="text-sm leading-6 text-gray-600">
              Convert HEIC to PDF online without installing software. Upload
              one or more Apple HEIC or HEIF photos, arrange them in the order
              you want, and create a PDF that is easier to share, print, and
              open on different devices.
            </p>
          </div>
        </section>


        {/* =========================================================
            HOW TO
        ========================================================== */}
        <section id="how-to-convert-heic-to-pdf">
          <HowTo
            steps={HOW_TO}
            theme={THEME}
            headline="How to Convert HEIC to PDF"
          />
        </section>
<ToolsGrid
          heading="Related Image and PDF Tools"
          currentSlug="heic-to-pdf"
          theme={THEME}
        />
        {/* =========================================================
            FEATURES
        ========================================================== */}
        <Features
          features={FEATURES}
          theme={THEME}
        />

  <InternalResourceLinks
  currentSlug="heic-to-pdf"
theme={THEME}
/>
        {/* =========================================================
            SEARCH-INTENT CONTENT
        ========================================================== */}
        <section className="mx-auto max-w-[960px] px-5 py-12">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              Convert HEIC to PDF Online
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              HEIC is commonly used by Apple devices to store high-quality
              photos in a smaller file size. However, HEIC files are not
              supported everywhere. Converting HEIC to PDF makes your photos
              easier to share, print, archive, and view across different
              platforms.
            </p>

            <p className="mt-4 text-base leading-7 text-gray-600">
              This free HEIC to PDF converter lets you turn HEIC and HEIF
              images into standard PDF documents directly in your browser.
              You can convert a single photo or combine multiple HEIC photos
              into one multi-page PDF.
            </p>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {FEATURES_CONTENT.map((item) => (
                <article key={item.title}>
                  <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            DEVICE / QUESTION INTENT
        ========================================================== */}
        <section className="mx-auto max-w-[960px] px-5 py-12">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              How to Convert HEIC to PDF on iPhone, Mac, and Windows
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              You can convert HEIC photos to PDF from most devices with a
              modern browser. The basic process is the same: upload your HEIC
              or HEIF photos, arrange them if needed, convert them, and
              download the PDF.
            </p>

            <div className="mt-8 space-y-8">
              <article>
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  How to Convert HEIC to PDF on iPhone
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Select your HEIC photos on your iPhone and upload them to
                  the converter. After conversion, download the PDF or share
                  it using your preferred iPhone app.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  How to Convert HEIC to PDF on Mac
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Open this online HEIC to PDF converter in your Mac browser,
                  upload the HEIC or HEIF images, convert them, and download
                  the resulting PDF document.
                </p>
              </article>

              <article>
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  How to Convert HEIC to PDF on Windows
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Upload your HEIC or HEIF files from Windows using a
                  supported browser. The converter creates a PDF that can be
                  opened, shared, printed, and stored like other PDF files.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* =========================================================
            USE CASE / SEMANTIC COVERAGE
        ========================================================== */}
        <section className="mx-auto max-w-[960px] px-5 py-12">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              Why Convert HEIC Images to PDF?
            </h2>

            <div className="mt-6 space-y-5 text-base leading-7 text-gray-600">
              <p>
                PDF is a widely supported document format, making it useful
                when a HEIC photo needs to be shared with someone who does not
                use an Apple device.
              </p>

              <p>
                Converting HEIC to PDF can also be useful for creating
                printable photo documents, combining multiple images into one
                file, submitting image-based documents, and keeping photos in
                an easy-to-share format.
              </p>

              <p>
                If you have several iPhone photos, you can upload multiple
                HEIC files and create one multi-page PDF instead of sending
                each image separately.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================
            FAQ
        ========================================================== */}
        <section id="faq">
          <FAQ_heic_to_pdf
            faqs={FAQS}
            theme={THEME}
            headline="HEIC to PDF Frequently Asked Questions"
          />
        </section>

        {/* =========================================================
            RELATED TOOLS / INTERNAL LINKING
        ========================================================== */}
        

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}