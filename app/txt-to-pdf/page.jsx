import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_txt_to_pdf } from '@/components/faq/Faqtxt-to-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/txt-to-pdf`;

export const metadata = {
  title: 'TXT to PDF Converter - Convert TXT to PDF Online Free',
  description:
    'Convert TXT files to PDF online for free. Use our TXT to PDF converter to turn plain text files into clean, readable PDF documents instantly.',
  keywords: [
    'txt to pdf',
    'convert txt to pdf',
    'txt to pdf converter',
    'online txt to pdf converter',
    'txt to pdf free',
    'convert txt to pdf free online',
    'how to convert txt to pdf',
    'how to change txt to pdf',
    'how to convert a txt to pdf',
    'text file to pdf',
    'convert text to pdf',
    'txt file to pdf'
  ],
  alternates: {
    canonical: PAGE_URL
  },
  openGraph: {
    title: 'TXT to PDF Converter - Convert TXT to PDF Online Free',
    description:
      'Convert TXT files to PDF online for free. Turn plain text files into clean, readable PDF documents instantly.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TXT to PDF Converter - Convert TXT to PDF Online Free',
    description:
      'Convert TXT files to PDF online for free with FreePDFConvert.'
  }
};

const THEME = {
  primary: '#2B579A',
  light: '#EFF4FB'
};

const FORMATS = ['TXT'];

const HOW_TO = [
  'Upload your TXT file',
  'Click Convert to PDF',
  'Download your converted PDF'
];

const FEATURES = [
  'Fast TXT to PDF conversion',
  'Clean and readable PDF output',
  'Preserves text and line breaks',
  'Supports UTF-8 text characters',
  'Works online without installing software',
  'Free TXT to PDF conversion'
];



const RELATED = [
  'pdf-to-txt',
  'rtf-to-pdf',
  'word-to-pdf',
  'html-to-pdf'
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'TXT to PDF Converter - Convert TXT to PDF Online Free',
      description:
        'Convert TXT files to PDF online for free with FreePDFConvert.',
      inLanguage: 'en-US',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: 'FreePDFConvert'
      }
    },
    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#application`,
      name: 'TXT to PDF Converter',
      url: PAGE_URL,
      description:
        'Free online TXT to PDF converter for converting plain text files into PDF documents.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires a modern web browser',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      featureList: [
        'Convert TXT to PDF online',
        'Convert text files to PDF',
        'Free TXT to PDF conversion',
        'UTF-8 text support',
        'Online file conversion'
      ]
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'TXT to PDF',
          item: PAGE_URL
        }
      ]
    },
    {
      '@type': 'HowTo',
      name: 'How to convert TXT to PDF',
      description:
        'Learn how to convert a TXT file to PDF online.',
      totalTime: 'PT1M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload your TXT file',
          text: 'Upload the TXT file you want to convert to PDF.'
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Convert TXT to PDF',
          text: 'Click the Convert to PDF button to start the conversion.'
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Download the PDF',
          text: 'Download the converted PDF document.'
        }
      ]
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a
        }
      }))
    }
  ]
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="txt-to-pdf-heading"
        >
          <ToolConverter
            slug="txt-to-pdf"
            headline="TXT to PDF Converter"
            description="Convert TXT files to PDF online for free. Turn plain text files into clean, readable PDF documents in seconds."
            icon="FileText"
            accept=".txt,text/plain"
            multiple={false}
             formats={FORMATS}
            theme={THEME}
          />
        </section>
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
                            <PageThemeSync theme={THEME} />
        
   <ToolsGrid
          heading="Related Tools"
          currentSlug="txt-to-pdf"
             theme={THEME}
        />
         <Features
          features={FEATURES}
          theme={THEME}
        />
         <InternalResourceLinks
  currentSlug="txt-to-pdf"
theme={THEME}
/>
        <section className="mx-auto max-w-[960px] px-5 pb-10">
          <h2 className="text-2xl font-semibold" style={{ color: THEME.primary }}>
            Convert TXT to PDF Online
          </h2>

          <p className="mt-4 leading-7">
            Use our free <strong>TXT to PDF converter</strong> to convert
            plain text files into PDF documents online. Upload a TXT file,
            convert it to PDF, and download the finished document without
            installing additional software.
          </p>

          <p className="mt-4 leading-7">
            Whether you need to convert a text document, notes, logs, or
            other plain text files, this online converter provides a simple
            way to <strong>convert TXT to PDF</strong> while keeping the
            text readable and organized.
          </p>
        </section>

     
        <section className="mx-auto max-w-[960px] px-5 py-10">
          <h2 className="text-2xl font-semibold" style={{ color: THEME.primary }}>
            How to Convert TXT to PDF
          </h2>

          <p className="mt-3 leading-7">
            Converting a TXT file to PDF takes only a few steps:
          </p>

          <ol className="mt-5 list-decimal space-y-3 pl-6 leading-7">
            <li>
              <strong>Upload your TXT file</strong> to the converter.
            </li>
            <li>
              Click <strong>Convert to PDF</strong>.
            </li>
            <li>
              Download your converted <strong>PDF document</strong>.
            </li>
          </ol>
        </section>


        <section className="mx-auto max-w-[960px] px-5 py-10">
          <h2 className="text-2xl font-semibold" style={{ color: THEME.primary }}>
            Free Online TXT to PDF Converter
          </h2>

          <p className="mt-4 leading-7">
            FreePDFConvert provides an online TXT to PDF converter for
            turning plain text files into PDF documents. You can use the
            converter from a modern browser without installing a desktop
            PDF application.
          </p>

          <h3 className="mt-8 text-xl font-semibold" style={{ color: THEME.primary }}>
            Convert Text Files to PDF
          </h3>

          <p className="mt-3 leading-7">
            A TXT file contains plain text without the advanced formatting
            found in Word documents. Converting text to PDF makes the
            document easier to share, print, archive, and view consistently
            across devices.
          </p>

          <h3 className="mt-8 text-xl font-semibold" style={{ color: THEME.primary }}>
            Convert TXT to PDF Without Installing Software
          </h3>

          <p className="mt-3 leading-7">
            This online converter lets you convert a TXT file to PDF
            directly from your browser. Upload the file, start the
            conversion, and download the resulting PDF.
          </p>
        </section>

       

        <section className="mx-auto max-w-[960px] px-5 py-10">
          <h2 className="text-2xl font-semibold" style={{ color: THEME.primary }}>
            TXT to PDF Frequently Asked Questions
          </h2>

          <div className="mt-6 space-y-8">
            <div>
              <h3 className="text-lg font-semibold" style={{ color: THEME.primary }}>
                How do I convert TXT to PDF?
              </h3>
              <p className="mt-2 leading-7">
                Upload your TXT file, click Convert to PDF, and download
                the generated PDF document.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold" style={{ color: THEME.primary }}>
                How can I convert a TXT file to PDF online?
              </h3>
              <p className="mt-2 leading-7">
                Upload the text file to the online TXT to PDF converter,
                start the conversion, and download the resulting PDF.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold" style={{ color: THEME.primary }}>
                How do I change TXT to PDF?
              </h3>
              <p className="mt-2 leading-7">
                Upload your .txt file and use the Convert to PDF option
                to create a PDF document.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold" style={{ color: THEME.primary }}>
                Can I convert TXT to PDF for free?
              </h3>
              <p className="mt-2 leading-7">
                Yes. You can use FreePDFConvert to convert TXT files to
                PDF online for free.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold" style={{ color: THEME.primary }}>
                Can I convert TXT to PDF without installing software?
              </h3>
              <p className="mt-2 leading-7">
                Yes. The converter works online in a modern web browser,
                so no desktop software is required.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold" style={{ color: THEME.primary }}>
                Does the converter support UTF-8 characters?
              </h3>
              <p className="mt-2 leading-7">
                Yes. Supported UTF-8 characters, symbols, and international
                text can be preserved during conversion.
              </p>
            </div>
          </div>
        </section>

        <FAQ_txt_to_pdf
          faqs={FAQS}
          theme={THEME}
        />

        <section className="mx-auto max-w-[960px] px-5 py-10">
          <h2 className="text-2xl font-semibold" style={{ color: THEME.primary }}>
            More Free PDF Conversion Tools
          </h2>

          <p className="mt-3 leading-7">
            Need another file conversion? Explore our related tools for
            converting PDF, TXT, RTF, Word, and HTML files.
          </p>
        </section>

     

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}