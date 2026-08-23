import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_autocad_to_pdf } from '@/components/faq/Faqautocard-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const SITE_NAME = 'FreePDFConvert';
const PAGE_URL = `${SITE_URL}/autocad-to-pdf`;

export const metadata = {
  title: 'AutoCAD to PDF Converter — Convert DWG to PDF Online',
  description:
    'Learn how to save AutoCAD to PDF and convert DWG, DXF and DGN files to PDF online. Export AutoCAD drawings to PDF in A4, color, black and white or to scale.',
  keywords: [
    'how do i save autocad to pdf',
    'how can i convert autocad to pdf',
    'convert autocad to pdf',
    'autocad to pdf',
    'autocad to pdf converter',
    'how to save autocad to pdf',
    'export from autocad to pdf',
    'how to export autocad to pdf',
    'how to save autocad to pdf file',
    'how to convert autocad to pdf a4 size',
    'how to convert autocad to pdf in black and white',
    'how to export a drawing from autocad to pdf',
    'how to export autocad to pdf in color',
    'how to export autocad to pdf to scale',
    'autocad to pdf black and white',
    'dwg to pdf',
    'dxf to pdf',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: 'AutoCAD to PDF Converter — Convert DWG to PDF Online',
    description:
      'Save AutoCAD to PDF online and convert DWG, DXF and DGN drawings to PDF in A4, color, black and white or to scale.',
    images: [
      {
        url: `${SITE_URL}/og/autocad-to-pdf.png`,
        width: 1200,
        height: 630,
        alt: 'AutoCAD to PDF Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AutoCAD to PDF Converter — Convert DWG to PDF Online',
    description:
      'Convert AutoCAD DWG, DXF and DGN drawings to PDF online. Save AutoCAD to PDF without installing CAD software.',
    images: [`${SITE_URL}/og/autocad-to-pdf.png`],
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
};

const THEME = {
  primary: '#CC2222',
  light: '#FDF0F0',
};

const FORMATS = [
  'DWG',
  'DXF',
  'DGN',
  'DWF',
  'DWFx',
  'IFC',
  'STL',
  'STEP',
  'STP',
  'IGES',
  'IGS',
  'PLT',
  'HPGL',
  '3DS',
  'DAE',
  'PDF',
];

const HOW_TO = [
  'Upload your AutoCAD DWG, DXF, DGN or supported CAD file',
  'Choose your available PDF page, color and scale settings',
  'Convert your AutoCAD drawing to PDF and download the result',
];

const FEATURES = [
  'Convert AutoCAD DWG to PDF Online',
  'Convert DXF and DGN to PDF',
  'Export AutoCAD Drawings to PDF',
  'A4, A3 and Other Page Sizes',
  'Color and Black & White Output',
  'Works Online Without AutoCAD Software',
];


const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'AutoCAD to PDF Converter — Convert DWG to PDF Online',
      description:
        'Learn how to save AutoCAD to PDF and convert DWG, DXF and DGN files to PDF online.',
      isPartOf: {
        '@id': `${SITE_URL}#website`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#software`,
      },
    },

    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: SITE_NAME,
    },

    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      name: 'AutoCAD to PDF Converter',
      url: PAGE_URL,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem:
        'Windows, macOS, Linux, Android, iOS',
      description:
        'Online tool for converting supported AutoCAD and CAD files such as DWG, DXF and DGN to PDF.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Convert AutoCAD to PDF',
      description:
        'Learn how to save AutoCAD drawings as PDF files using an online converter.',
      totalTime: 'PT2M',
      step: HOW_TO.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name:
          index === 0
            ? 'Upload your AutoCAD file'
            : index === 1
              ? 'Choose PDF settings'
              : 'Convert and download the PDF',
        text: step,
      })),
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
          name: 'AutoCAD to PDF',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function Page() {

  const primaryColor = THEME?.primary || "#D24726";
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD),
        }}
      />

      <div className='bg-[#FDF0EC]'>
        <SiteHeader theme={THEME} />

        <main>
               <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
            <header className="mb-7 text-center">
              <h1
                className="text-xl font-bold tracking-tight md:text-xl"
                style={{ color: THEME.primary }}
              >
                AutoCAD to PDF Converter
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
                Learn how to save AutoCAD to PDF and convert DWG,
                DXF, and DGN drawings to PDF online. Export your
                AutoCAD files to a printable PDF without installing
                AutoCAD software.
              </p>
            </header>

            <ToolConverter
              slug="autocad-to-pdf"
              headline="AutoCAD to PDF Converter"
              description="Convert supported DWG, DXF, DGN and CAD files to PDF online."
              icon="Layers"
              accept=".dwg,.dwt,.dxf,.dgn,.stl,.dwf,.dwfx,.ifc,.plt,.hpgl,.3ds,.igs,.iges,.dae,.stp,.step"
              multiple={false}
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
            heading="Related CAD & PDF Tools"
            currentSlug="autocad-to-pdf"
            theme={THEME}
          />
          {/* =====================================================
              FEATURES
          ====================================================== */}
          <Features
            features={FEATURES}
            theme={THEME}
          />
 <InternalResourceLinks
  currentSlug="autocad-to-pdf"
theme={THEME}
/>
          {/* =====================================================
              WHY USE
          ====================================================== */}
       
        

          {/* =====================================================
              MAIN SEO CONTENT
          ====================================================== */}
          <section className="mx-auto max-w-[960px] px-5 py-14">
            <article className="prose prose-gray max-w-none">
              <h2
                className="text-xl font-bold tracking-tight md:text-xl"
                style={{ color: THEME.primary }}
              >
                How Do I Save AutoCAD to PDF?
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                If you need to save an AutoCAD drawing as a PDF,
                an online AutoCAD to PDF converter can turn a
                supported CAD file into a PDF document directly
                from your browser. Upload your drawing, choose
                the available PDF settings, and convert the file.
              </p>

              <p className="mt-4 leading-7 text-gray-600">
                AutoCAD drawings are commonly saved and shared as
                PDF files when a fixed document format is needed
                for printing, reviewing, submitting, or sharing
                technical drawings.
              </p>

              {/* =================================================
                  HOW CAN I CONVERT
              ================================================== */}
              <h2 className="mt-12 text-xl font-bold tracking-tight md:text-xl"  style={{ color: THEME.primary }}>
                How Can I Convert AutoCAD to PDF?
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                To convert AutoCAD to PDF, upload a supported DWG,
                DXF, DGN, or other CAD file to the converter above.
                Select the available output settings and start the
                conversion. After processing, download your PDF
                file.
              </p>

              <ol className="mt-6 space-y-4 text-gray-600">
                <li>
                  <strong>1. Upload your AutoCAD file.</strong>{' '}
                  Select your supported DWG, DXF, DGN, or CAD file.
                </li>

                <li>
                  <strong>2. Choose your PDF settings.</strong>{' '}
                  Select the available page size, color, or scale
                  settings.
                </li>

                <li>
                  <strong>3. Convert AutoCAD to PDF.</strong>{' '}
                  Start the conversion and wait for processing to
                  finish.
                </li>

                <li>
                  <strong>4. Download your PDF.</strong>{' '}
                  Download the converted AutoCAD PDF to your device.
                </li>
              </ol>

              {/* =================================================
                  EXPORT FROM AUTOCAD
              ================================================== */}
              <h2 className="mt-12 text-xl font-bold tracking-tight md:text-xl"  style={{ color: THEME.primary }}>
                How to Export AutoCAD to PDF
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Exporting from AutoCAD to PDF is useful when you
                need to distribute a drawing without requiring
                everyone to open the original CAD file. A PDF can
                be easier to view, print, and share across devices.
              </p>

              <p className="mt-4 leading-7 text-gray-600">
                With an online AutoCAD to PDF converter, you can
                upload the supported drawing directly from your
                computer or mobile device and create a PDF through
                your browser.
              </p>

              {/* =================================================
                  A4
              ================================================== */}
              <h2 className="mt-12 text-xl font-bold tracking-tight md:text-xl"  style={{ color: THEME.primary }}>
                How to Convert AutoCAD to PDF in A4 Size
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                A4 is a common paper size for technical documents,
                reports, drawings, and printable plans. If your
                converter provides paper-size settings, choose A4
                before converting your AutoCAD drawing to PDF.
              </p>

              {/* =================================================
                  BLACK AND WHITE
              ================================================== */}
              <h2 className="mt-12 text-xl font-bold tracking-tight md:text-xl"  style={{ color: THEME.primary }}>
                How to Convert AutoCAD to PDF in Black and White
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Black and white PDF output can be useful for
                technical drawings, construction documents, and
                blueprint-style printing. If monochrome output is
                supported, select the black and white option before
                converting your drawing.
              </p>

              {/* =================================================
                  COLOR
              ================================================== */}
              <h2 className="mt-12 text-xl font-bold tracking-tight md:text-xl"  style={{ color: THEME.primary }}>
                How to Export AutoCAD to PDF in Color
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Color PDF output can be useful when different
                drawing elements need to remain visually distinct.
                If color output is supported, select the color
                option before converting your AutoCAD file.
              </p>

              {/* =================================================
                  SCALE
              ================================================== */}
              <h2 className="mt-12 text-xl font-bold tracking-tight md:text-xl"  style={{ color: THEME.primary }}>
                How to Export AutoCAD to PDF to Scale
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Scale can be important when a PDF is used for
                technical review or printing. If your converter
                provides scale controls, select the required scale
                before creating the PDF and verify the final output
                before using it for measurements.
              </p>

              {/* =================================================
                  DWG DXF DGN
              ================================================== */}
              <h2 className="mt-12 text-xl font-bold tracking-tight md:text-xl"  style={{ color: THEME.primary }}>
                Convert DWG, DXF and DGN to PDF
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                DWG, DXF, and DGN are commonly used CAD drawing
                formats. Converting these files to PDF creates a
                more convenient format for sharing and viewing
                drawings without requiring the recipient to use
                the original CAD application.
              </p>

              <div
                className="mt-10 rounded-2xl p-6"
                style={{ backgroundColor: THEME.light }}
              >
                <h2 className="text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
                  Convert AutoCAD to PDF Online
                </h2>

                <p className="mt-3 leading-7 text-gray-600">
                  Upload your supported AutoCAD drawing above to
                  convert it to PDF. The available conversion
                  settings depend on the file type and tool
                  capabilities.
                </p>
              </div>
            </article>
          </section>
          <section className="mx-auto max-w-[960px] px-5 py-14">
            <h2
              className="text-xl font-bold tracking-tight md:text-xl"
              style={{ color: THEME.primary }}
            >
              Why Convert AutoCAD to PDF?
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Converting AutoCAD drawings to PDF makes technical
              documents easier to share, print, review, and open
              across different devices.
            </p>

            <ul className="mt-6 list-disc space-y-3 pl-6 text-gray-600">
              <li>Share drawings in a widely supported PDF format.</li>
              <li>Print AutoCAD drawings as PDF documents.</li>
              <li>Convert supported DWG files to PDF.</li>
              <li>Convert supported DXF files to PDF.</li>
              <li>Convert supported DGN files to PDF.</li>
              <li>Review drawings without opening the original CAD file.</li>
              <li>Use the converter directly from a web browser.</li>
            </ul>
          </section>

          {/* =====================================================
              FAQ
          ====================================================== */}
          <FAQ_autocad_to_pdf
            faqs={FAQS}
            theme={THEME}
          />

          {/* =====================================================
              RELATED TOOLS
          ====================================================== */}
     

        </main>

        <SiteFooter />
      </div>
    </>
  );
}