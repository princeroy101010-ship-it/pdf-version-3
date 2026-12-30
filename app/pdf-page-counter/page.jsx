import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_pdf_counter,FAQS } from '@/components/faq/Faqpdf-page-counter';
import { PageThemeSync } from '@/context/theme-context';

export const metadata = {
  title: 'PDF Page Counter – Count PDF Pages Online Free',
  description:
    'Use this free PDF page counter to count pages in PDF files online. Count one or multiple PDFs instantly without opening each file.',
  keywords: [
    'pdf page counter',
    'online pdf page counter',
    'pdf page counter free',
    'pdf page counter online',
    'count pages pdf',
    'count pdf pages',
    'count pages in pdf',
    'pdf page count',
    'how to count pdf pages',
    'how to count pages in multiple pdf files'
  ]
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA'
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload one or multiple PDF files',
  'Let the PDF page counter scan each document',
  'View the page count for every PDF and the combined total',
  'Export the page count list when needed'
];

const FEATURES = [
  'Instant PDF Page Counting',
  'Count Multiple PDF Files',
  'Online PDF Page Counter',
  'Individual and Combined Page Counts',
  'CSV Page Count Export',
  'Free Online PDF Utility'
];



const RELATED = [
  'pdf-file-size-checker',
  'pdf-optimizer',
  'split-pdf',
  'merge-pdf',
  'delete-pdf-pages'
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': 'https://freepdfconvert.io/pdf-page-counter#webapp',
      name: 'PDF Page Counter',
      url: 'https://freepdfconvert.io/pdf-page-counter',
      description:
        'Free online PDF page counter for counting pages in one or multiple PDF files.',
      applicationCategory: 'UtilitiesApplication',
      applicationSubCategory: 'PDF Tool',
      operatingSystem: 'Any',
      browserRequirements: 'Requires a modern web browser',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      featureList: [
        'Count PDF pages online',
        'Count multiple PDF files',
        'Calculate individual PDF page counts',
        'Calculate combined PDF page counts',
        'Export PDF page counts'
      ]
    },

    {
      '@type': 'HowTo',
      '@id': 'https://freepdfconvert.io/pdf-page-counter#howto',
      name: 'How to count pages in a PDF',
      description:
        'Learn how to count pages in one or multiple PDF files using an online PDF page counter.',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload PDF files',
          text: 'Upload one or multiple PDF files to the PDF Page Counter.'
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Scan the PDF files',
          text: 'The tool scans each PDF document and calculates its page count.'
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'View the page count',
          text: 'View the individual page count for each PDF and the combined total.'
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Export the results',
          text: 'Export the PDF page count results as a CSV file when needed.'
        }
      ]
    },

    {
      '@type': 'FAQPage',
      '@id': 'https://freepdfconvert.io/pdf-page-counter#faq',
      mainEntity: FAQS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: a
        }
      }))
    },

    {
      '@type': 'BreadcrumbList',
      '@id': 'https://freepdfconvert.io/pdf-page-counter#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://freepdfconvert.io/'
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PDF Page Counter',
          item: 'https://freepdfconvert.io/pdf-page-counter'
        }
      ]
    }
  ]
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-page-counter-heading"
        >
          <ToolConverter
            slug="pdf-page-counter"
            headline="PDF Page Counter"
            description="Count pages in one or multiple PDF files online for free. Get individual and combined PDF page counts instantly."
            icon="Search"
            accept=".pdf"
            multiple={true}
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
          heading="Related PDF Tools"
          currentSlug="pdf-page-counter"
          theme={THEME}
        />
        <Features
          features={FEATURES}
          theme={THEME}
        />

        <FAQ_pdf_counter
          faqs={FAQS}
          theme={THEME}
        />

       

      </main>

      <SiteFooter theme={THEME}/>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
        }}
      />
    </div>
  );
}