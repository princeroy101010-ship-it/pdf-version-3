import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_mobi_to_pdf,FAQS } from '@/components/faq/Faqmobi-to-pdf';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

export const metadata = {
  title: 'MOBI to PDF Converter | Convert MOBI to PDF Online Free',
  description:
    'Convert MOBI to PDF online for free. Upload a .mobi ebook, convert it to a readable PDF, and download your file without registration.',
  keywords: [
    'mobi to pdf',
    'convert mobi to pdf',
    'mobi to pdf converter',
    '.mobi to pdf',
    'mobi format to pdf',
    'free online mobi to pdf converter',
    'convert from mobi to pdf',
    'how to convert mobi to pdf',
  ],
  openGraph: {
    title: 'MOBI to PDF Converter | Convert MOBI to PDF Online Free',
    description:
      'Convert MOBI ebooks to PDF online. Upload a MOBI file, convert it to PDF, and download your readable document.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'MOBI to PDF Converter | Convert MOBI to PDF Online Free',
    description:
      'Convert MOBI ebooks to readable PDF documents online.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const THEME = {
  primary: '#E67E22',
  light: '#FDF5EB',
};

const FORMATS = ['MOBI'];

const HOW_TO = [
  'Upload your MOBI ebook file',
  'Wait for the conversion to finish',
  'Download your converted PDF',
];

const FEATURES = [
  'Fast MOBI to PDF conversion',
  'Supports standard .mobi ebook files',
  'Preserves ebook text and images',
  'Readable PDF page layout',
  'Works online without installing software',
  'No registration required',
];



const RELATED = [
  'pdf-to-mobi',
  'epub-to-pdf',
  'ebooks-to-pdf',
  'pdf-to-epub',
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'MOBI to PDF Converter',
      description:
        'Online tool for converting MOBI ebook files to PDF documents.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'MOBI to PDF conversion',
        'Online file conversion',
        'PDF ebook conversion',
        'No registration required',
      ],
    },

    {
      '@type': 'HowTo',
      name: 'How to convert MOBI to PDF',
      description:
        'Convert a MOBI ebook to a PDF document in a few simple steps.',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Upload your MOBI file',
          text: 'Select and upload the MOBI ebook you want to convert.',
        },
        {
          '@type': 'HowToStep',
          name: 'Convert MOBI to PDF',
          text: 'Start the MOBI to PDF conversion.',
        },
        {
          '@type': 'HowToStep',
          name: 'Download the PDF',
          text: 'Download the converted PDF after processing is complete.',
        },
      ],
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
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary conversion section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-8"
          aria-labelledby="mobi-to-pdf-heading"
        >
          <h1
            id="mobi-to-pdf-heading"
            className="mb-3 text-center text-3xl font-bold tracking-tight sm:text-4xl"style={{ color: THEME.primary }}
          >
            MOBI to PDF Converter
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-center text-base leading-7 text-gray-600">
            Convert MOBI to PDF online for free. Upload your .mobi ebook,
            convert it into a readable PDF document, and download the result
            without registration.
          </p>

          <ToolConverter
            slug="mobi-to-pdf"
            headline="MOBI to PDF Converter"
            description="Convert MOBI ebooks to PDF online. Upload a .mobi file, convert it to PDF, and download your converted ebook."
            icon="FileText"
            accept=".mobi"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

    


        <section className="mx-auto max-w-[960px] px-5 py-8">
          <h2 className="mb-4 text-2xl font-bold" style={{ color: THEME.primary }}>
            How to Convert MOBI to PDF
          </h2>

          <p className="mb-6 leading-7 text-gray-700">
            You can convert a MOBI format file to PDF in three simple steps:
          </p>

          <HowTo steps={HOW_TO} theme={THEME} />
        </section>

        <ToolsGrid
          heading="Related Ebook and PDF Tools"
          currentSlug="mobi-to-pdf"
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
         {/* Supporting topical content */}
        <section className="mx-auto max-w-[960px] px-5 py-8">
          <div className="rounded-xl border border-gray-200 p-6">
            <h2 className="mb-3 text-2xl font-bold" style={{ color: THEME.primary }}>
              Convert MOBI to PDF Online
            </h2>

            <p className="mb-4 leading-7 text-gray-700">
              Need to convert a MOBI ebook into a PDF? This MOBI to PDF
              converter lets you turn a supported <strong>.mobi</strong> file
              into a PDF document directly from your browser.
            </p>

            <p className="leading-7 text-gray-700">
              Converting MOBI to PDF can make an ebook easier to read, print,
              share, or open on devices and applications that support PDF.
              Upload your MOBI file above and start the conversion.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-[960px] px-5 py-8">
          <div className="grid gap-6 md:grid-cols-2">
            <article>
              <h2 className="mb-3 text-xl font-bold" style={{ color: THEME.primary }}>
                MOBI Format to PDF
              </h2>

              <p className="leading-7 text-gray-700">
                MOBI is an ebook format commonly associated with ebook
                readers and older Kindle workflows. Converting MOBI format to
                PDF creates a document format that is widely supported for
                reading and printing.
              </p>
            </article>

            <article>
              <h2 className="mb-3 text-xl font-bold" style={{ color: THEME.primary }}>
                Free Online MOBI to PDF Converter
              </h2>

              <p className="leading-7 text-gray-700">
                If you need a free online MOBI to PDF converter, use the tool
                above to upload your supported ebook and create a PDF without
                installing separate conversion software.
              </p>
            </article>
          </div>
        </section>

        <Features features={FEATURES} theme={THEME} />
  <InternalResourceLinks
  currentSlug="mobi-to-pdf"
theme={THEME}
/>
        {/* Questions section */}
        <section className="mx-auto max-w-[960px] px-5 py-8">
          <h2 className="mb-3 text-2xl font-bold" style={{ color: THEME.primary }}>
            Questions About Converting MOBI to PDF
          </h2>

          <p className="mb-6 leading-7 text-gray-700">
            Find answers to common questions about converting MOBI ebooks to
            PDF, including how to convert, supported files, and online
            conversion.
          </p>

          <FAQ_mobi_to_pdf faqs={FAQS} theme={THEME} />
        </section>


      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}