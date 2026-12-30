import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_crop_pdf ,FAQS} from '@/components/faq/Faqcrop_pdf';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL='https://freepdfconvert.io'
const PAGE_URL = `${SITE_URL}/crop-pdf`;

export const metadata = {
  title: 'Crop PDF Online — Crop PDF Pages & Files Free',
  description:
    'Crop PDF files online for free. Trim PDF pages, remove unwanted margins and white space, and crop PDF documents quickly with our online PDF cropper.',
  keywords: [
    'crop pdf',
    'how to crop a pdf',
    'how to crop pdf',
    'how to crop the pdf',
    'crop to pdf',
    'crop pdf file',
    'how to crop pdf document',
    'crop pdf document',
    'crop pdf online',
    'crop pdf free',
    'how to crop pdf pages',
    'crop pdf online free',
    'how can I crop PDF files',
    'how do you crop PDF files'
  ],
  alternates: {
    canonical: PAGE_URL
  },
  openGraph: {
    title: 'Crop PDF Online — Crop PDF Pages & Files Free',
    description:
      'Crop PDF files online for free. Trim margins, remove unwanted white space, and crop PDF pages quickly.',
    url: PAGE_URL,
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crop PDF Online — Crop PDF Pages & Files Free',
    description:
      'Crop PDF files online for free. Trim margins and unwanted areas from PDF pages.'
  },
  robots: {
    index: true,
    follow: true
  }
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA'
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your PDF document',
  'Select the page area you want to keep',
  'Adjust the crop area to remove unwanted margins or white space',
  'Apply the crop to one page or multiple PDF pages',
  'Download your cropped PDF file'
];

const FEATURES = [
  'Crop PDF Pages Online',
  'Trim Unwanted PDF Margins',
  'Remove Excess White Space',
  'Crop One or Multiple Pages',
  'Visual PDF Crop Selection',
  'High-Precision Page Cropping',
  'Fast PDF Processing',
  'No Registration Required'
];


const RELATED = [
  'rotate-pdf',
  'resize-pdf-pages',
  'pdf-optimizer',
  'delete-pdf-pages'
];

const CROP_PDF_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#webapp`,
      name: 'Crop PDF Online',
      url: PAGE_URL,
      description:
        'Online PDF cropper for cropping PDF pages, trimming margins, removing white space, and adjusting visible page areas.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript and a modern web browser.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      featureList: [
        'Crop PDF pages',
        'Crop PDF files online',
        'Trim PDF margins',
        'Remove unwanted white space',
        'Crop multiple PDF pages',
        'Download cropped PDF files'
      ]
    },
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Crop PDF Online — Crop PDF Pages & Files Free',
      description:
        'Crop PDF files online for free. Trim PDF pages, remove unwanted margins and white space, and crop PDF documents quickly.',
      isPartOf: {
        '@id': `${SITE_URL}#website`
      },
      about: {
        '@type': 'Thing',
        name: 'PDF cropping'
      },
      mainEntity: {
        '@id': `${PAGE_URL}#webapp`
      }
    },
    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to Crop a PDF',
      description:
        'Learn how to crop PDF pages and remove unwanted margins or white space using an online PDF cropper.',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload your PDF',
          text: 'Upload the PDF document you want to crop.'
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Select the crop area',
          text: 'Choose the portion of the PDF page that you want to keep.'
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Apply the crop',
          text: 'Apply the selected crop area to the PDF page or pages.'
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Download the cropped PDF',
          text: 'Download the resulting cropped PDF file.'
        }
      ]
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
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
          name: 'Crop PDF',
          item: PAGE_URL
        }
      ]
    }
  ]
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(CROP_PDF_JSON_LD)
        }}
      />

      <main>
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <ToolConverter
            slug="crop-pdf"
            toolOptions={['crop_margins']}
            headline="Crop PDF Online"
            description="Crop PDF pages online to remove unwanted margins, white space, borders, and other areas from your PDF document."
            icon="Scissors"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

    

   
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
  <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="crop-pdf"
          theme={THEME}
        />
          <PageThemeSync theme={THEME} />

        <Features
          features={FEATURES}
          theme={THEME}
        />
<section className="mx-auto max-w-[960px] px-5 pb-10">
  <div className="prose prose-slate max-w-none">

    <h2 className="text-2xl font-semibold text-slate-900">
      Crop PDF Pages Online
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      Need to crop a PDF quickly? Use our online PDF cropper to crop
      PDF pages, remove unwanted margins, trim white space, and keep
      only the area you need. Upload your PDF, select the crop area,
      and download your cropped PDF file.
    </p>

    <h2 className="mt-8 text-2xl font-semibold text-slate-900">
      How to Crop a PDF
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      To crop a PDF document, upload your file and select the part of
      each page you want to keep. You can crop PDF pages to remove
      extra borders, white margins, headers, footers, or unused space.
      After applying the crop, download the updated PDF.
    </p>

    <h2 className="mt-8 text-2xl font-semibold text-slate-900">
      Crop PDF Files for Free Online
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      This PDF cropper is designed for quick online PDF editing.
      You can crop PDF files without installing desktop software and
      adjust the visible page area before downloading the finished
      document.
    </p>

  </div>
</section>
        <FAQ_crop_pdf
          faqs={FAQS}
          theme={THEME}
        />

      
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}