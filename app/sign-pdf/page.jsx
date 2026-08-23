import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_sign_pdf,FAQS } from '@/components/faq/Faqsign-pdf';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || '';

export const metadata = {
  title: 'Sign PDF Online Free — Electronic PDF Signer',
  description:
    'Sign PDF documents online for free. Add an electronic signature to a PDF by drawing, typing, or uploading your signature, then download the signed PDF.',
  keywords: [
    'sign pdf',
    'sign pdf online',
    'pdf signer',
    'how to sign a pdf',
    'how to sign pdf',
    'how to electronically sign a pdf',
    'how to sign pdf documents with electronic signature',
    'sign pdf online free',
    'sign pdf free',
    'digitally sign pdf',
    'how to sign pdf electronically',
    'how to sign pdf document',
    'how to digitally sign pdf',
  ],
  alternates: {
    canonical: '/sign-pdf',
  },
  openGraph: {
    title: 'Sign PDF Online Free — Electronic PDF Signer',
    description:
      'Sign PDF documents online for free. Add an electronic signature by drawing, typing, or uploading a signature and download your signed PDF.',
    type: 'website',
    url: '/sign-pdf',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sign PDF Online Free — Electronic PDF Signer',
    description:
      'Sign PDF documents online for free with a typed, drawn, or uploaded electronic signature.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload the PDF document you want to sign.',
  'Draw, type, or upload your electronic signature.',
  'Place your signature on the PDF where you need it.',
  'Download your signed PDF document.',
];

const FEATURES = [
  'Free online PDF signing',
  'Draw, type, or upload a signature',
  'Add signatures directly to PDF pages',
  'Simple electronic PDF signing workflow',
  'Works with single PDF documents',
  'Download your signed PDF instantly',
];


const RELATED = [
  'esign-pdf',
  'verify-pdf-signature',
  'certificate-sign-pdf',
  'fill-pdf-form',
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/sign-pdf#webpage`,
      url: `${SITE_URL}/sign-pdf`,
      name: 'Sign PDF Online Free — Electronic PDF Signer',
      description:
        'Sign PDF documents online for free. Add an electronic signature by drawing, typing, or uploading a signature.',
      inLanguage: 'en',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
      },
      mainEntity: {
        '@id': `${SITE_URL}/sign-pdf#software`,
      },
      breadcrumb: {
        '@id': `${SITE_URL}/sign-pdf#breadcrumb`,
      },
    },

    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/sign-pdf#software`,
      name: 'Sign PDF Online',
      description:
        'Free online PDF signer for adding electronic signatures to PDF documents.',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'PDF Signing Tool',
      operatingSystem: 'Web',
      browserRequirements: 'Requires a modern web browser',
      url: `${SITE_URL}/sign-pdf`,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Sign PDF online',
        'Add electronic signatures to PDF',
        'Draw a signature',
        'Type a signature',
        'Upload a signature',
        'Download signed PDF',
      ],
    },

    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/sign-pdf#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Sign PDF',
          item: `${SITE_URL}/sign-pdf`,
        },
      ],
    },

    {
      '@type': 'HowTo',
      name: 'How to Sign a PDF Online',
      description:
        'Learn how to sign a PDF online by adding an electronic signature.',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload your PDF',
          text: 'Upload the PDF document you want to sign.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Create your signature',
          text: 'Draw, type, or upload your electronic signature.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Place the signature',
          text: 'Position your signature on the PDF where it is required.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Download the signed PDF',
          text: 'Download the completed signed PDF document.',
        },
      ],
    },

    {
      '@type': 'FAQPage',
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
        {/* Primary SEO section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="sign-pdf-heading"
        >
          <div className="mb-6 text-center">
            <h1
              id="sign-pdf-heading"
              className="text-3xl font-bold tracking-tight sm:text-4xl"style={{ color: THEME.primary }}
            >
              Sign PDF Online Free
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-gray-600">
              Sign PDF documents online with a simple PDF signer. Draw, type,
              or upload your electronic signature, place it on your document,
              and download the signed PDF.
            </p>
          </div>

          <ToolConverter
            slug="sign-pdf"
            toolOptions={['signature_text', 'name', 'date']}
            headline="Sign PDF Online"
            description="Add an electronic signature to your PDF document and download the signed file."
            icon="Edit3"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

      

                       <PageThemeSync theme={THEME} />
   

        <section aria-label="How to sign a PDF">
          <HowTo steps={HOW_TO} theme={THEME} />
        </section>
  <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="sign-pdf"
          theme={THEME}
        />
        <section aria-label="PDF signer features">
          <Features features={FEATURES} theme={THEME} />
        </section>
{/* Supporting keyword-rich explanatory content */}
<section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
    <h2
      className="text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      Online PDF Signer for Electronic Signatures
    </h2>

    <p className="mt-4 leading-7 text-gray-600">
      Need to sign a PDF without installing software? This free online
      PDF signer lets you add an electronic signature directly to your
      document. Upload a PDF, create your signature, place it where
      needed, and download the signed file.
    </p>

    <p className="mt-4 leading-7 text-gray-600">
      Whether you need to sign a PDF online, electronically sign a PDF
      document, or add a signature to a contract or form, the tool is
      designed to keep the process quick and straightforward.
    </p>

    <h2
      className="mt-8 text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Sign a PDF Online
    </h2>

    <p className="mt-4 leading-7 text-gray-600">
      To sign a PDF, upload your document above and choose how you want
      to create your signature. You can type your name, draw a
      signature, or upload a signature image. Position the signature on
      the document and download the completed PDF.
    </p>

    <h3
      className="mt-6 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      Sign PDF Documents Without Installing Software
    </h3>

    <p className="mt-3 leading-7 text-gray-600">
      The PDF signer works directly in your web browser, making it
      convenient when you need to sign a document online. It is useful
      for contracts, forms, letters, applications, approvals, and
      other PDF documents that require an electronic signature.
    </p>
  </div>
</section>
        <section aria-label="Sign PDF frequently asked questions">
          <FAQ_sign_pdf faqs={FAQS} theme={THEME} />
        </section>

      

   
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}