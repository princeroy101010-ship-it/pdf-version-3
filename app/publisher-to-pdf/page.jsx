import Link from 'next/link';

import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_publisher_to_pdf } from '@/components/faq/Faqpublsiher-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/publisher-to-pdf`;

export const metadata = {
  title: 'Publisher to PDF Converter — Convert PUB to PDF Free Online',
  description:
    'Convert Publisher files to PDF online for free. Upload Microsoft Publisher .pub files and convert them to PDF without Publisher installed. Fast, simple, and easy to use.',
  keywords: [
    'publisher to pdf',
    'convert publisher to pdf',
    'convert publisher file to pdf',
    'publisher file to pdf',
    'pub to pdf',
    'convert pub to pdf',
    'publisher to pdf converter',
    'publisher pdf converter',
    'convert publisher files to pdf',
    'how to convert a publisher file to pdf',
    'how do i convert a publisher file to pdf',
    'how to convert publisher into pdf',
    'publisher to pdf online',
    'free publisher to pdf converter',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Publisher to PDF Converter — Convert PUB to PDF Free Online',
    description:
      'Convert Microsoft Publisher .pub files to PDF online for free. No Publisher installation required. Create a PDF from brochures, flyers, newsletters, and other Publisher documents.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Publisher to PDF Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Publisher to PDF Converter — Convert PUB to PDF Free',
    description:
      'Convert Microsoft Publisher .pub files to PDF online for free. No Publisher installation required.',
    images: [`${SITE_URL}/og-image.png`],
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
  primary: '#077568',
  light: '#E8F5F3',
};

const FORMATS = ['PUB'];

const HOW_TO = [
  'Upload your Microsoft Publisher .pub file to the converter.',
  'Start the conversion to turn your Publisher document into a PDF.',
  'Download your converted PDF and open or share it on any device.',
];

const FEATURES = [
  'Convert Microsoft Publisher PUB files to PDF online',
  'No Microsoft Publisher installation required',
  'Preserves document layouts, text, images, and graphics',
  'Suitable for brochures, flyers, newsletters, catalogs, and documents',
  'Create easy-to-share and print-ready PDF files',
  'Simple online conversion with no complicated software setup',
];



const RELATED_TOOLS = [
  {
    href: '/word-to-pdf',
    label: 'Word to PDF',
  },
  {
    href: '/excel-to-pdf',
    label: 'Excel to PDF',
  },
  {
    href: '/powerpoint-to-pdf',
    label: 'PowerPoint to PDF',
  },
  {
    href: '/pdf-to-word',
    label: 'PDF to Word',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Publisher to PDF Converter — Convert PUB to PDF Free Online',
      description:
        'Convert Microsoft Publisher PUB files to PDF online for free.',
      isPartOf: {
        '@type': 'WebSite',
        name: 'FreePDFConvert',
        url: SITE_URL,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
      },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#application`,
      name: 'Publisher to PDF Converter',
      url: PAGE_URL,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Windows, macOS, Linux, Android, iOS',
      description:
        'Online Publisher to PDF converter for converting Microsoft Publisher PUB files into PDF documents.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: FEATURES,
    },
    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Convert a Publisher File to PDF',
      description:
        'Learn how to convert a Microsoft Publisher PUB file to PDF online.',
      totalTime: 'PT1M',
      step: HOW_TO.map((text, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: `Step ${index + 1}`,
        text,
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
          name: 'PDF Tools',
          item: `${SITE_URL}/tools`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Publisher to PDF',
          item: PAGE_URL,
        },
      ],
    },
  ],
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

      <SiteHeader theme={THEME} />

      {/* =========================================================
          HERO / CONVERTER
      ========================================================== */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-8"
          aria-labelledby="publisher-to-pdf-title"
        >
          <div className="mb-6 text-center">
            <h1
              id="publisher-to-pdf-title"
              className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: THEME.primary }}
            >
              Publisher to PDF Converter
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
              Convert Microsoft Publisher files to PDF online for free.
              Upload a <strong>.pub</strong> file and create a PDF without
              needing Microsoft Publisher installed.
            </p>
          </div>

          <ToolConverter
            slug="publisher-to-pdf"
            headline="Convert Publisher to PDF"
            description="Upload a Microsoft Publisher .pub file and convert it to PDF online."
            icon="FileType2"
            accept=".pub"
            formats={FORMATS}
            multiple={false}
            theme={THEME}
          />
        </section>

        {/* =========================================================
            PRIMARY SEO CONTENT
        ========================================================== */}
      

        {/* =========================================================
            SUPPORTED FORMATS
        ========================================================== */}
    

        {/* =========================================================
            HOW TO
        ========================================================== */}
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
       <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="publisher-to-pdf"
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
  currentSlug="publisher-to-pdf"
theme={THEME}
/>
                    <PageThemeSync theme={THEME} />

  <section className="mx-auto max-w-[960px] px-5 py-8">
          <div className="prose prose-gray max-w-none">
            <h2 className="text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              Convert Publisher to PDF Online
            </h2>

            <p className="mt-4 leading-7 text-gray-700">
              Need to convert a Publisher file to PDF? Our online{' '}
              <strong>Publisher to PDF converter</strong> lets you turn
              Microsoft Publisher <strong>.pub files</strong> into PDF
              documents without requiring Publisher on your computer.
            </p>

            <p className="mt-4 leading-7 text-gray-700">
              PDF is a convenient format for sharing, printing, submitting,
              and viewing documents across different devices. Converting a
              Publisher document to PDF can make brochures, newsletters,
              flyers, catalogs, invitations, and other page-layout documents
              easier to distribute.
            </p>

            <h2 className="mt-10 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              How to Convert a Publisher File to PDF
            </h2>

            <p className="mt-4 leading-7 text-gray-700">
              You can <strong>convert a Publisher file to PDF</strong> in a
              few simple steps. Upload your PUB document, start the conversion,
              and download the resulting PDF.
            </p>

            <ol className="mt-5 list-decimal space-y-3 pl-6 text-gray-700">
              <li>
                <strong>Upload your PUB file.</strong> Select the Microsoft
                Publisher document you want to convert.
              </li>
              <li>
                <strong>Start the conversion.</strong> The converter processes
                the Publisher document and creates a PDF.
              </li>
              <li>
                <strong>Download the PDF.</strong> Save the converted document
                and use it for sharing, printing, or viewing.
              </li>
            </ol>

            <h2 className="mt-10 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              Convert PUB to PDF Without Microsoft Publisher
            </h2>

            <p className="mt-4 leading-7 text-gray-700">
              A <strong>PUB to PDF converter</strong> is useful when you have
              received a Microsoft Publisher document but do not have
              Publisher installed. Instead of opening the file in the desktop
              application, upload the supported <strong>.pub</strong> file and
              convert it into a PDF.
            </p>

            <p className="mt-4 leading-7 text-gray-700">
              Once converted, the PDF can be viewed with common PDF readers
              and shared with people who may not have Microsoft Publisher.
            </p>

            <h2 className="mt-10 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              Convert Publisher Files to PDF for Printing and Sharing
            </h2>

            <p className="mt-4 leading-7 text-gray-700">
              Microsoft Publisher is commonly used for page-layout projects
              such as brochures, newsletters, flyers, posters, invitations,
              business materials, and catalogs. Converting these documents to
              PDF provides a more convenient format for distribution and
              printing.
            </p>

            <p className="mt-4 leading-7 text-gray-700">
              Before downloading the converted PDF, review important elements
              such as page breaks, fonts, images, tables, and graphics to make
              sure the output matches your original Publisher document.
            </p>

            <h2 className="mt-10 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              Why Convert a Publisher File to PDF?
            </h2>

            <ul className="mt-5 list-disc space-y-3 pl-6 text-gray-700">
              <li>
                <strong>Easy sharing:</strong> PDF files are convenient for
                sending to clients, colleagues, and customers.
              </li>
              <li>
                <strong>Simple viewing:</strong> Recipients can open PDF files
                on many computers, phones, and tablets.
              </li>
              <li>
                <strong>Printing:</strong> PDF is widely used for printable
                documents and page-layout projects.
              </li>
              <li>
                <strong>Document distribution:</strong> Convert Publisher
                projects into a format suitable for online distribution.
              </li>
              <li>
                <strong>Archiving:</strong> Keep a PDF copy of an important
                Publisher document for future reference.
              </li>
            </ul>

            <h2 className="mt-10 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              What Is a PUB File?
            </h2>

            <p className="mt-4 leading-7 text-gray-700">
              A <strong>.pub file</strong> is a document created with
              Microsoft Publisher. Publisher is designed for creating
              page-layout documents such as newsletters, brochures, flyers,
              invitations, catalogs, and other marketing or print materials.
            </p>

            <p className="mt-4 leading-7 text-gray-700">
              Because PUB is a specialized document format, converting
              Publisher files to PDF can be useful when you need a more
              widely supported format for viewing, printing, or sharing.
            </p>

            <h2 className="mt-10 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              Publisher to PDF Online — Free and Simple
            </h2>

            <p className="mt-4 leading-7 text-gray-700">
              If you are looking for a{' '}
              <strong>Publisher to PDF converter</strong>, this tool provides
              a straightforward way to convert supported PUB documents online.
              There is no need to manually recreate the document in another
              application before creating your PDF.
            </p>

            <p className="mt-4 leading-7 text-gray-700">
              For other document conversions, you can also use our{' '}
              <Link
                href="/word-to-pdf"
                className="font-medium underline underline-offset-2" style={{ color: THEME.primary }}
              >
                Word to PDF converter
              </Link>
              ,{' '}
              <Link
                href="/excel-to-pdf"
                className="font-medium underline underline-offset-2" style={{ color: THEME.primary }}
              >
                Excel to PDF converter
              </Link>
              , and{' '}
              <Link
                href="/powerpoint-to-pdf"
                className="font-medium underline underline-offset-2"style={{ color: THEME.primary }}
              >
                PowerPoint to PDF converter
              </Link>
              .
            </p>
          </div>
        </section>
        {/* =========================================================
            FAQ
        ========================================================== */}
        <section
          className="mx-auto max-w-[960px] px-5 py-8"
          aria-labelledby="publisher-pdf-faq"
        >
          <div className="mb-6">
            <h2
              id="publisher-pdf-faq"
              className="text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}
            >
              Publisher to PDF Frequently Asked Questions
            </h2>

            <p className="mt-2 text-gray-600">
              Answers to common questions about converting Microsoft Publisher
              PUB files to PDF.
            </p>
          </div>

          <FAQ_publisher_to_pdf
            faqs={FAQS}
            theme={THEME}
          />
        </section>

        {/* =========================================================
            RELATED TOOLS
        ========================================================== */}
        <section className="mx-auto max-w-[960px] px-5 py-8">
          <h2 className="mb-5 text-2xl font-bold tracking-tight" style={{ color: THEME.primary }}>
            More PDF Conversion Tools
          </h2>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_TOOLS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="rounded-xl border border-gray-200 bg-white p-4 font-medium transition hover:border-gray-300 hover:shadow-sm"
              >
                {tool.label}
              </Link>
            ))}
          </div>
        </section>

 

      </main>

      <SiteFooter theme={THEME} />
    </div>
  );
}