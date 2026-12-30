import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_esign_to_pdf,FAQS } from '@/components/faq/Faqesign-pdf';
import { PageThemeSync } from '@/context/theme-context';

export const metadata = {
  title: 'eSign PDF Online — Free Electronic Signature Tool',
  description:
    'eSign PDF documents online for free. Add an electronic signature to a PDF, sign PDF files online, and download your signed document in seconds.',

  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },

  openGraph: {
    title: 'eSign PDF Online — Free Electronic Signature Tool',
    description:
      'eSign PDF documents online for free. Add an electronic signature to PDF files and download your signed document quickly.',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'eSign PDF Online — Free Electronic Signature Tool',
    description:
      'eSign PDF documents online for free. Add an electronic signature to PDF files and download your signed document.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload the PDF document you want to eSign.',
  'Add your name, signature, date, or other required signature information.',
  'Place your electronic signature on the correct page and position.',
  'Review the signed PDF and download your completed document.',
];

const FEATURES = [
  'Sign PDF documents online',
  'Add electronic signatures to PDF files',
  'Type, draw, or add a signature',
  'Add names, dates, and signature information',
  'Works with common PDF documents',
  'Download your signed PDF after completing the document',
];



const RELATED = [
  'sign-pdf',
  'verify-pdf-signature',
  'certificate-sign-pdf',
  'fill-pdf-form',
];

const FAQ_JSON_LD = FAQS.map(({ q, a }) => ({
  '@type': 'Question',
  name: q,
  acceptedAnswer: {
    '@type': 'Answer',
    text: a,
  },
}));

export default function Page() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'eSign PDF Online — Free Electronic Signature Tool',
        description:
          'eSign PDF documents online for free. Add an electronic signature to PDF files and download your signed document.',
        inLanguage: 'en',
        isPartOf: {
          '@type': 'WebSite',
          name: 'PDF Tools',
        },
      },
      {
        '@type': 'WebApplication',
        name: 'eSign PDF',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web Browser',
        description:
          'Online tool for adding electronic signatures and signature information to PDF documents.',
        browserRequirements: 'Requires a modern web browser',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'HowTo',
        name: 'How to eSign a PDF',
        description:
          'Learn how to eSign a PDF document online and download the completed PDF.',
        step: HOW_TO.map((text, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: text,
          text,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_JSON_LD,
      },
    ],
  };

  return (
    <div className='bg-[#FDF0EC]'>
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary tool / primary keyword */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="esign-pdf-heading"
        >
          <ToolConverter
            slug="esign-pdf"
            toolOptions={['signature_image', 'name', 'email']}
            headline="eSign PDF Online"
            description="Sign PDF documents online, add an electronic signature, and download your completed PDF."
            icon="Edit3"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>
                  <PageThemeSync theme={THEME} />
        

      

        

        <HowTo steps={HOW_TO} theme={THEME} />
 <ToolsGrid
          heading="Related PDF Signing Tools"
          currentSlug="esign-pdf"
          theme={THEME}
        />
        <Features features={FEATURES} theme={THEME} />
{/* Supporting SEO content */}
<section className="mx-auto w-full max-w-[960px] px-5 pb-12 sm:px-6 sm:pb-14 lg:px-8">
  <div className="prose prose-slate max-w-none prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base prose-li:leading-7">
    <h2
      className="mb-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      eSign PDF Online
    </h2>

    <p>
      Use this free eSign PDF tool to add an electronic signature to
      PDF documents online. Upload a PDF, add your signature and
      required information, review the document, and download the
      signed PDF.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      How to eSign a PDF
    </h2>

    <p>
      If you are looking for how to eSign a PDF, the process is
      straightforward. Upload your PDF document, add your electronic
      signature, position it on the required page, review the result,
      and download your completed PDF.
    </p>

    <ol>
      <li>Upload the PDF document you need to sign.</li>
      <li>Add your electronic signature and signature information.</li>
      <li>Position the signature on the appropriate page.</li>
      <li>Review the completed PDF.</li>
      <li>Download the signed PDF.</li>
    </ol>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      eSign PDF Documents Online
    </h2>

    <p>
      You can eSign PDF documents online without installing a separate
      desktop application. The tool is designed for documents such as
      forms, agreements, applications, contracts, and other PDF files
      that require a signature.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Free eSign PDF Tool
    </h2>

    <p>
      Looking for a free eSign PDF solution? Upload your PDF and add
      the electronic signature information you need. The online
      workflow lets you complete your document and download the
      resulting PDF.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      eSign PDF on Mac, Chrome, and Android
    </h2>

    <p>
      The eSign PDF workflow can be used from a supported web browser.
      Whether you are using a Mac, Chrome, or an Android device, you
      can open the tool, upload your PDF, add your signature, and
      download the completed document.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Electronic Signatures on PDF Documents
    </h2>

    <p>
      An electronic signature is information attached to or associated
      with an electronic document to indicate a person's intent to
      sign. The legal requirements for electronic signatures vary by
      country, jurisdiction, document type, and transaction.
    </p>
  </div>
</section>
        <FAQ_esign_to_pdf faqs={FAQS} theme={THEME} />

       

     
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}