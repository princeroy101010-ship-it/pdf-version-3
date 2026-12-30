import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_protect_pdf } from '@/components/faq/Faqprotect-pdf';
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/protect-pdf`;

export const metadata = {
  title: 'Protect PDF Online Free — Password Protect PDF',
  description:
    'Protect PDF files online for free with password protection, AES encryption, and permissions for printing, copying, and editing.',
  keywords: [
    'protect pdf',
    'password protect pdf',
    'protect pdf free',
    'password protect pdf free',
    'protect pdf document',
    'protect pdf file',
    'protect a pdf with password',
    'how to password protect a pdf',
    'how do i password protect a pdf',
    'how to password protect pdf file',
    'how to protect pdf file with password',
    'protect pdf online'
  ],
  alternates: {
    canonical: PAGE_URL
  },
  openGraph: {
    title: 'Protect PDF Online Free — Password Protect PDF',
    description:
      'Protect PDF files online for free with password protection, AES encryption, and permissions for printing, copying, and editing.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'Protect PDF Online Free — Password Protect PDF',
    description:
      'Protect PDF files online for free with password protection, AES encryption, and permissions.'
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1
  }
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA'
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload the PDF file you want to protect.',
  'Choose a password and configure PDF permissions such as printing, copying, and editing.',
  'Apply PDF protection and download your password-protected PDF.'
];

const FEATURES = [
  'Password Protect PDF Files',
  'AES-256 PDF Encryption',
  'Restrict Printing & Copying',
  'Control Editing Permissions',
  'Protect PDF Documents Online',
  'Free PDF Protection'
];



const RELATED = [
  'unlock-pdf',
  'encrypt-pdf',
  'change-pdf-password',
  'redact-pdf'
];

/*
 * JSON-LD structured data.
 *
 * Note:
 * Schema helps search engines understand the page and its content.
 * It does not guarantee rich-result placement.
 */

const softwareApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  '@id': `${PAGE_URL}#webapplication`,
  name: 'Protect PDF Online',
  alternateName: 'Free Protect PDF Tool',
  url: PAGE_URL,
  description:
    'Free online tool to protect PDF files with password protection, encryption, and PDF permissions.',
  applicationCategory: 'UtilitiesApplication',
  applicationSubCategory: 'PDF Protection',
  operatingSystem: 'Windows, macOS, Linux, Android, iOS',
  browserRequirements: 'Requires a modern web browser with JavaScript enabled.',
  isAccessibleForFree: true,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD'
  },
  featureList: [
    'Protect PDF files online',
    'Password protect PDF',
    'AES-256 PDF encryption',
    'Restrict PDF printing',
    'Restrict PDF copying',
    'Restrict PDF editing'
  ],
  publisher: {
    '@type': 'Organization',
    name: 'FreePDFConvert',
    url: SITE_URL
  }
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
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
      name: 'Protect PDF',
      item: PAGE_URL
    }
  ]
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  '@id': `${PAGE_URL}#howto`,
  name: 'How to Protect a PDF Online',
  description:
    'Learn how to protect a PDF file online with a password and PDF permissions.',
  totalTime: 'PT2M',
  tool: [
    {
      '@type': 'HowToTool',
      name: 'FreePDFConvert Protect PDF Tool'
    }
  ],
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Upload your PDF',
      text: 'Upload the PDF document you want to protect.'
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Set PDF protection',
      text: 'Enter a password and configure available PDF permissions such as printing, copying, and editing.'
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Download the protected PDF',
      text: 'Apply the protection and download your password-protected PDF file.'
    }
  ]
};

const faqSchema = {
  '@context': 'https://schema.org',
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
};

const jsonLd = [
  softwareApplicationSchema,
  breadcrumbSchema,
  howToSchema,
  faqSchema
];

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
        }}
      />

      <SiteHeader theme={THEME} />

      {/* Main tool */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="protect-pdf-heading"
        >
          <ToolConverter
            slug="protect-pdf"
            toolOptions={[
              'user_password',
              'owner_password',
              'encryption'
            ]}
            headline="Protect PDF Online Free"
            description="Protect PDF files with password protection, AES encryption, and permissions for printing, copying, and editing."
            icon="Lock"
            accept=".pdf,application/pdf"
            multiple={false}
            formats={FORMATS}

            theme={THEME}
          />
        </section>
{/* Primary SEO introduction */}
<section className="mx-auto max-w-[960px] px-5 pb-10">
  <div className="prose prose-slate max-w-none">
    <h1
      id="protect-pdf-heading"
      className="text-3xl font-bold tracking-tight text-slate-900" style={{ color: THEME.primary }}
    >
      Protect PDF Online Free
    </h1>

    <p className="mt-4 text-base leading-7 text-slate-600">
      <strong>Protect PDF</strong> files online with password protection
      and encryption. FreePDFConvert lets you protect a PDF document from
      unauthorized access and control permissions for printing, copying,
      and editing.
    </p>

    <p className="mt-4 text-base leading-7 text-slate-600">
      If you need to <strong>password protect a PDF</strong>, you can
      upload your PDF file, set your protection options, and download the
      secured document directly from your browser. No desktop PDF software
      is required.
    </p>
  </div>
</section>

   
        {/* How-to section */}
        <section
          className="mx-auto max-w-[960px] px-5 py-8"
          aria-labelledby="how-to-protect-pdf"
        >
        <div className="prose prose-slate max-w-none">
  <h2
    id="how-to-protect-pdf"
    className="text-2xl font-bold tracking-tight"
    style={{ color: THEME.primary }}
  >
    How to Protect a PDF
  </h2>

  <p className="mt-4 text-base leading-7 text-slate-600">
    You can protect a PDF file in a few simple steps. Upload the document,
    add password protection, choose the permissions you need, and download
    the protected PDF.
  </p>
</div>

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>
                            <PageThemeSync theme={THEME} />
        
 <ToolsGrid
            heading="Related PDF Tools"
            currentSlug="protect-pdf"
            theme={THEME}
          />
        {/* Protection capabilities */}
        <section
          className="mx-auto max-w-[960px] px-5 py-8"
          aria-labelledby="pdf-protection-features"
        >
          <div className="prose prose-slate max-w-none">
            <h2 id="pdf-protection-features" style={{ color: THEME.primary }}>
              PDF Protection Features
            </h2>

            <p>
              Protect your PDF document with password security and permission
              controls. Depending on your selected settings, you can restrict
              printing, copying, and editing while protecting the PDF file.
            </p>
          </div>

          <Features
            features={FEATURES}
            theme={THEME}
          />
        </section>

{/* Supporting semantic content */}
<section className="mx-auto max-w-[960px] px-5 py-10">
  <article className="prose prose-slate max-w-none">

    <h2 className="!mb-4 !mt-8 text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
      Password Protect PDF Files Online
    </h2>

    <p>
      Need to protect a PDF before sharing it? FreePDFConvert lets you
      <strong> password protect PDF files online</strong> by adding password
      protection to your document. This can help prevent unauthorized access
      when sharing sensitive or private PDF files.
    </p>

    <p>
      Upload your PDF, set a password, and create a protected PDF directly
      from your browser. The tool is useful for documents containing
      confidential information, business records, personal documents,
      reports, forms, and other files that should not be freely accessible.
    </p>

    <h2 className="!mb-4 !mt-8 text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
      How to Password Protect a PDF
    </h2>

    <p>
      You can <strong>protect a PDF with a password</strong> in a few simple
      steps:
    </p>

    <ol>
      <li>
        <strong>Upload your PDF:</strong> Select the PDF file you want to
        protect.
      </li>
      <li>
        <strong>Enter a password:</strong> Create a password for the
        protected document.
      </li>
      <li>
        <strong>Protect the PDF:</strong> Start the process to apply password
        protection to your file.
      </li>
      <li>
        <strong>Download the protected PDF:</strong> Save the encrypted PDF
        to your device.
      </li>
    </ol>

    <h2 className="!mb-4 !mt-8 text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
      Protect PDF from Unauthorized Access
    </h2>

    <p>
      Password protection can add an extra layer of security to a PDF by
      requiring a password before the document can be opened. This can be
      useful when a PDF contains private, confidential, or business-related
      information.
    </p>

    <p>
      A strong, unique password is recommended for documents that contain
      sensitive information. Keep the password separate from the PDF when
      sharing the protected file.
    </p>

    <h2 className="!mb-4 !mt-8 text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
      Protect PDF from Editing, Copying, and Printing
    </h2>

    <p>
      Some PDF protection settings can also control actions such as editing,
      copying text, or printing. These permissions depend on the encryption
      and security features supported by the PDF format and the application
      used to open the document.
    </p>

    <p>
      Password protection and PDF permissions are different from simply
      hiding or renaming a file. A protected PDF can use encryption and
      document security settings to control access to its contents.
    </p>

    <h2 className="!mb-4 !mt-8 text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
      Encrypt a PDF Online
    </h2>

    <p>
      <strong>PDF encryption</strong> protects the contents of a PDF using
      cryptographic security. When password-based encryption is applied,
      the password is used as part of the process for securing access to the
      document.
    </p>

    <p>
      Encryption is particularly useful for PDFs containing financial
      information, business documents, personal records, contracts, reports,
      or other content that should not be openly accessible.
    </p>

    <h2 className="!mb-4 !mt-8 text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
      Protect PDF Without Adobe Acrobat
    </h2>

    <p>
      You do not need to install Adobe Acrobat or another desktop PDF editor
      just to password protect a supported PDF. FreePDFConvert provides an
      online workflow that lets you upload the document, apply protection,
      and download the resulting PDF through a modern web browser.
    </p>

    <h2 className="!mb-4 !mt-8 text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
      Protect PDF on Windows, Mac, and Mobile
    </h2>

    <p>
      You can use the online PDF protection tool on Windows, Mac, and mobile
      devices with a supported web browser. The browser-based workflow makes
      it possible to protect a PDF without installing dedicated PDF security
      software.
    </p>

    <h2 className="!mb-4 !mt-8 text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
      Why Password Protect a PDF?
    </h2>

    <ul>
      <li>Protect confidential PDF documents.</li>
      <li>Prevent unauthorized access to sensitive files.</li>
      <li>Add password-based security before sharing a PDF.</li>
      <li>Protect business reports, contracts, and records.</li>
      <li>Secure personal documents and private information.</li>
      <li>Add document permissions where supported.</li>
    </ul>

    <h2 className="!mb-4 !mt-8 text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
      Free PDF Password Protection Online
    </h2>

    <p>
      FreePDFConvert provides a simple way to <strong>password protect a PDF
      online</strong> without requiring desktop PDF software. Upload your
      document, apply the available security settings, and download the
      protected PDF when processing is complete.
    </p>

    <h2 className="!mb-4 !mt-8 text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
      Protected PDF vs. Unprotected PDF
    </h2>

    <p>
      An unprotected PDF can generally be opened without entering a document
      password. A password-protected PDF can require authentication before
      its contents can be accessed, depending on the security settings
      applied during the protection process.
    </p>

    <p>
      If you are sharing a PDF containing sensitive information, adding
      appropriate password protection can provide an additional security
      measure beyond simply sending the original file.
    </p>

  </article>
</section>
        {/* FAQ */}
        <section
          className="mx-auto max-w-[960px] px-5 py-8"
          aria-labelledby="protect-pdf-faq"
        >
         

          <FAQ_protect_pdf
            faqs={FAQS}
            theme={THEME}
          />
        </section>


    
      </main>

      <SiteFooter theme={THEME} />
    </div>
  );
}