import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';  
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_dicom_to_pdf } from '@/components/faq/Faqdicom-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';
import { InternalResourceLinks } from "@/components/internal-resource-links";

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/dicom-to-pdf`;

const THEME = {
  primary: '#00838F',
  light: '#E0F2F4',
};

const FORMATS = ['DCM', 'DICOM'];

const HOW_TO = [
  'Select or drag and drop your DICOM (.dcm or .dicom) file into the converter.',
  'Start the conversion and let the tool process the DICOM image.',
  'Download your PDF file and open or share it on any device.',
];

const FEATURES = [
  'Convert DICOM and DCM files to PDF',
  'Free online DICOM to PDF conversion',
  'Works with common medical imaging files',
  'PDF output is easy to view and share',
  'No DICOM viewer required for the resulting PDF',
  'Works on Windows, Mac, Linux, iPhone and Android',
  'Simple drag-and-drop file conversion',
  'No software installation required',
];



const RELATED_TOOLS = [
  'dicom-to-jpg',
  'dicom-to-png',
  'pdf-to-jpg',
  'pdf-to-png',
  'jpg-to-pdf',
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'DICOM to PDF Converter',
      description:
        'Convert DICOM and DCM medical imaging files to PDF online.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: 'FreePDFConvert',
      },
    },

    {
      '@type': 'SoftwareApplication',
      name: 'DICOM to PDF Converter',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web',
      url: PAGE_URL,
      description:
        'Online tool for converting supported DICOM and DCM files to PDF.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },

    {
      '@type': 'HowTo',
      name: 'How to Convert DICOM to PDF',
      description:
        'Learn how to convert a supported DICOM or DCM file to PDF online.',
      totalTime: 'PT2M',
      step: HOW_TO.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: `Step ${index + 1}`,
        text: step,
      })),
    },

    {
      '@type': 'FAQPage',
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
          name: 'PDF Tools',
          item: `${SITE_URL}/tools`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'DICOM to PDF',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: 'DICOM to PDF Converter – Convert DCM Files Online Free',

  description:
    'Convert DICOM and DCM files to PDF online for free. Upload a supported medical imaging file and create a PDF that is easy to view, download, print, and share.',

  alternates: {
    canonical: PAGE_URL,
  },

  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    title: 'DICOM to PDF Converter – Convert DCM Files Online Free',
    description:
      'Convert supported DICOM and DCM medical imaging files to PDF online. Fast, simple and free.',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'DICOM to PDF Converter',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'DICOM to PDF Converter – Convert DCM Files Online Free',
    description:
      'Convert supported DICOM and DCM files to PDF online for free.',
    images: [`${SITE_URL}/og/dicom-to-pdf.png`],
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

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
      <PageThemeSync theme={THEME} />

      <SiteHeader theme={THEME} />

      {/* =========================================================
          HERO / PRIMARY TOOL
      ========================================================== */}
      <main>
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-6">
          <ToolConverter
            slug="dicom-to-pdf"
            headline="DICOM to PDF Converter"
            description="Convert DICOM (.dcm) files to PDF online for free. Upload a supported DICOM medical imaging file and create a PDF that's easy to view and share."
            icon="FileCheck"
            accept=".dcm,.dicom"
            formats={FORMATS}
            multiple={false}
            theme={THEME}
          />
        </section>

        {/* =====================================================
            PRIMARY SEO CONTENT
        ====================================================== */}
   
        {/* =========================================================
            EXISTING MARKETING COMPONENTS
        ========================================================== */}


        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
<ToolsGrid
          heading="Related PDF & Medical Imaging Tools"
          currentSlug="dicom-to-pdf"
          theme={THEME}
        />
        <Features
          features={FEATURES}
          theme={THEME}
        />
 <InternalResourceLinks
  currentSlug="dicom-to-pdf"
theme={THEME}
/>
     <section className="mx-auto max-w-[960px] px-5 py-8">
          <article className="prose prose-gray max-w-none">
            <h1 className="sr-only">
              DICOM to PDF Converter – Convert DCM Files Online
            </h1>

            <h2
              className="mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              Convert DICOM to PDF Online
            </h2>

            <p className="mb-5 leading-7 text-gray-700">
              A <strong>DICOM to PDF converter</strong> lets you turn a
              supported DICOM or DCM medical imaging file into a PDF document
              that is easier to view, download, print, and share. Use the
              online converter above to{' '}
              <strong>convert DICOM to PDF</strong> without installing a
              dedicated desktop conversion program.
            </p>

            <p className="mb-5 leading-7 text-gray-700">
              DICOM is widely used for medical imaging because it can contain
              both image data and information associated with a medical study.
              PDF, on the other hand, is a widely supported document format
              that can be opened on computers, phones, tablets, and many
              document-management systems.
            </p>

            {/* =================================================
                HOW TO
            ================================================== */}
            <h2
              className="mt-10 mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              How to Convert DICOM to PDF
            </h2>

            <p className="mb-4 leading-7 text-gray-700">
              Converting a DICOM file to PDF takes only a few steps:
            </p>

            <ol className="mb-6 list-decimal space-y-3 pl-6 text-gray-700">
              <li>
                <strong>Upload your DICOM file.</strong> Select a supported
                <code className="mx-1 rounded bg-gray-100 px-1 py-0.5">
                  .dcm
                </code>
                or
                <code className="mx-1 rounded bg-gray-100 px-1 py-0.5">
                  .dicom
                </code>
                file.
              </li>

              <li>
                <strong>Start the conversion.</strong> The converter processes
                the uploaded file and prepares the PDF output.
              </li>

              <li>
                <strong>Download the PDF.</strong> Once conversion is finished,
                download your PDF and open it with your preferred PDF reader.
              </li>
            </ol>

            {/* =================================================
                WHAT IS DICOM
            ================================================== */}
            <h2
              className="mt-10 mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              What Is a DICOM or DCM File?
            </h2>

            <p className="mb-5 leading-7 text-gray-700">
              <strong>DICOM</strong> stands for{' '}
              <strong>Digital Imaging and Communications in Medicine</strong>.
              It is an international standard used for medical imaging and
              related information. DICOM is commonly encountered in
              radiology, imaging centers, hospitals, research environments,
              and healthcare software.
            </p>

            <p className="mb-5 leading-7 text-gray-700">
              A file with the <strong>.dcm</strong> extension is commonly a
              DICOM file. Depending on the imaging system and study, DICOM
              data can represent different types of medical images and may
              contain associated metadata.
            </p>

            {/* =================================================
                DICOM VS PDF
            ================================================== */}
            <h2
              className="mt-10 mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              DICOM vs PDF: What's the Difference?
            </h2>

            <div className="mb-6 overflow-x-auto">
              <table className="w-full border-collapse border border-gray-200 text-left text-sm">
                <thead>
                  <tr>
                    <th className="border border-gray-200 bg-gray-50 px-4 py-3 font-semibold">
                      DICOM
                    </th>
                    <th className="border border-gray-200 bg-gray-50 px-4 py-3 font-semibold">
                      PDF
                    </th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td className="border border-gray-200 px-4 py-3">
                      Designed for medical imaging
                    </td>
                    <td className="border border-gray-200 px-4 py-3">
                      Designed for general document viewing
                    </td>
                  </tr>

                  <tr>
                    <td className="border border-gray-200 px-4 py-3">
                      Commonly used by imaging systems and PACS
                    </td>
                    <td className="border border-gray-200 px-4 py-3">
                      Supported by browsers and PDF readers
                    </td>
                  </tr>

                  <tr>
                    <td className="border border-gray-200 px-4 py-3">
                      Can contain imaging metadata
                    </td>
                    <td className="border border-gray-200 px-4 py-3">
                      Better suited to general document sharing
                    </td>
                  </tr>

                  <tr>
                    <td className="border border-gray-200 px-4 py-3">
                      Often requires specialized software
                    </td>
                    <td className="border border-gray-200 px-4 py-3">
                      Usually opens with standard PDF software
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* =================================================
                DCM TO PDF
            ================================================== */}
            <h2
              className="mt-10 mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              DCM to PDF Converter
            </h2>

            <p className="mb-5 leading-7 text-gray-700">
              <strong>DCM to PDF</strong> is another common way people search
              for DICOM conversion. DCM is frequently used as the filename
              extension for DICOM files, so a DCM-to-PDF workflow generally
              refers to converting a supported DICOM file into PDF format.
            </p>

            <p className="mb-5 leading-7 text-gray-700">
              If your file ends in <strong>.dcm</strong>, upload it to the
              converter above. The tool will attempt to process the supported
              DICOM file and generate a PDF.
            </p>

            {/* =================================================
                MEDICAL MODALITIES
            ================================================== */}
            <h2
              className="mt-10 mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              DICOM Images and Medical Imaging Types
            </h2>

            <p className="mb-4 leading-7 text-gray-700">
              DICOM is used across many areas of medical imaging. Depending on
              the source system and the structure of the uploaded file,
              DICOM data may represent modalities such as:
            </p>

            <ul className="mb-6 list-disc space-y-2 pl-6 text-gray-700">
              <li>
                <strong>CT</strong> — Computed Tomography
              </li>
              <li>
                <strong>MR</strong> — Magnetic Resonance Imaging
              </li>
              <li>
                <strong>CR / DX</strong> — Digital and Computed Radiography
              </li>
              <li>
                <strong>US</strong> — Ultrasound
              </li>
              <li>
                <strong>MG</strong> — Mammography
              </li>
              <li>
                <strong>NM</strong> — Nuclear Medicine
              </li>
              <li>
                <strong>PT</strong> — Positron Emission Tomography
              </li>
            </ul>

            <p className="mb-5 leading-7 text-gray-700">
              Successful conversion depends on the structure and features of
              the particular DICOM file. Not every DICOM object is necessarily
              designed to be represented as a conventional PDF document.
            </p>

            {/* =================================================
                HOW TO OPEN DCM
            ================================================== */}
            <h2
              className="mt-10 mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              How to Open a DCM File
            </h2>

            <p className="mb-5 leading-7 text-gray-700">
              If you received a <strong>.dcm</strong> file and your normal
              document applications cannot open it, that's expected. DICOM
              files are intended for software that understands the DICOM
              standard and the structure of medical imaging data.
            </p>

            <p className="mb-5 leading-7 text-gray-700">
              When your goal is to create a broadly viewable document from a
              supported DICOM image, you can{' '}
              <strong>convert DCM to PDF</strong> using the converter on this
              page. PDF files are commonly supported by web browsers, desktop
              operating systems, phones, and document applications.
            </p>

            {/* =================================================
                WHY CONVERT
            ================================================== */}
            <h2
              className="mt-10 mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              Why Convert DICOM to PDF?
            </h2>

            <ul className="mb-6 list-disc space-y-3 pl-6 text-gray-700">
              <li>
                <strong>Easier viewing:</strong> PDF files can be opened with
                common PDF readers.
              </li>

              <li>
                <strong>Simple sharing:</strong> PDFs are convenient for
                general document sharing and printing.
              </li>

              <li>
                <strong>Cross-platform access:</strong> PDF is supported across
                Windows, macOS, Linux, Android, and iOS.
              </li>

              <li>
                <strong>No specialized viewer for the PDF:</strong> Recipients
                do not need a DICOM application merely to open the resulting
                PDF.
              </li>

              <li>
                <strong>Document workflows:</strong> PDF can be useful when
                imaging content needs to be included in a broader document
                workflow.
              </li>
            </ul>

            {/* =================================================
                SECURITY / PRIVACY
            ================================================== */}
            <h2
              className="mt-10 mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              DICOM Files, Privacy and Patient Information
            </h2>

            <p className="mb-5 leading-7 text-gray-700">
              DICOM files can contain sensitive information and metadata
              associated with medical imaging studies. Before uploading any
              medical file to an online service, review the service's privacy
              policy and file-retention practices.
            </p>

            <p className="mb-5 leading-7 text-gray-700">
              <strong>Do not upload patient information unless you are
              authorized to do so and the service is appropriate for your
              workflow.</strong> If a file contains personally identifiable
              health information, follow your organization's privacy,
              security, and data-handling requirements.
            </p>

            <p className="mb-5 leading-7 text-gray-700">
              This converter is a file-format conversion utility and is{' '}
              <strong>not a medical diagnostic tool</strong>. A converted PDF
              should not be treated as a substitute for professional medical
              interpretation or a clinical DICOM/PACS workflow.
            </p>

            {/* =================================================
                TECHNICAL
            ================================================== */}
            <h2
              className="mt-10 mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              DICOM to PDF Online for Different Devices
            </h2>

            <p className="mb-5 leading-7 text-gray-700">
              Because the converter runs in a web browser, you can use it from
              many modern devices without installing a separate DICOM-to-PDF
              desktop application.
            </p>

            <div className="mb-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-200 p-5">
                <h3 className="mb-2 text-lg font-semibold">
                  Windows
                </h3>
                <p className="text-sm leading-6 text-gray-600">
                  Upload a supported DCM file from your Windows computer and
                  download the generated PDF.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 p-5">
                <h3 className="mb-2 text-lg font-semibold">
                  Mac
                </h3>
                <p className="text-sm leading-6 text-gray-600">
                  Convert supported DICOM files directly from a modern browser
                  on macOS.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 p-5">
                <h3 className="mb-2 text-lg font-semibold">
                  iPhone & iPad
                </h3>
                <p className="text-sm leading-6 text-gray-600">
                  Access the converter through a supported mobile browser and
                  save the resulting PDF to your device.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 p-5">
                <h3 className="mb-2 text-lg font-semibold">
                  Android
                </h3>
                <p className="text-sm leading-6 text-gray-600">
                  Upload a supported DICOM file from your Android device and
                  download the resulting PDF.
                </p>
              </div>
            </div>

            {/* =================================================
                DEVELOPER SECTION
            ================================================== */}
            <h2
              className="mt-10 mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              DICOM to PDF API and Developer Conversion
            </h2>

            <p className="mb-5 leading-7 text-gray-700">
              If you need automated <strong>DICOM to PDF API</strong> or
              server-side conversion, use this page as the entry point for the
              online conversion workflow and provide a separate developer/API
              page when that product is actually available.
            </p>

            <p className="mb-5 leading-7 text-gray-700">
              Developer use cases can include document automation, healthcare
              applications, imaging workflows, patient portals, and systems
              that need to transform supported DICOM content into PDF
              documents. API functionality should only be advertised when the
              corresponding service and documentation are available.
            </p>

            {/* =================================================
                DICOM STANDARD
            ================================================== */}
            <h2
              className="mt-10 mb-4 text-2xl font-bold"
              style={{ color: THEME.primary }}
            >
              About the DICOM Standard
            </h2>

            <p className="mb-5 leading-7 text-gray-700">
              DICOM is the internationally recognized standard for medical
              imaging information and related communication. It is used to
              exchange imaging data between compatible medical imaging
              systems.
            </p>

            <p className="mb-5 leading-7 text-gray-700">
              For authoritative technical information about the standard,
              refer to the official{' '}
              <a
                href="https://www.dicomstandard.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline"
              >
                DICOM Standard
              </a>
              .
            </p>

            {/* =================================================
                FINAL CTA
            ================================================== */}
            <div
              className="mt-10 rounded-2xl p-6"
              style={{ backgroundColor: THEME.light }}
            >
              <h2
                className="mb-3 text-2xl font-bold"
                style={{ color: THEME.primary }}
              >
                Convert DICOM to PDF Now
              </h2>

              <p className="leading-7 text-gray-700">
                Have a supported <strong>.dcm</strong> or{' '}
                <strong>.dicom</strong> file? Use the converter above to
                create a PDF online without installing a desktop conversion
                program.
              </p>
            </div>
          </article>
        </section>

        <FAQ_dicom_to_pdf
          faqs={FAQS}
          theme={THEME}
        />

        

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}