import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_encrypt_pdf,FAQS } from '@/components/faq/Faqencrypt-pdf';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.io';

export const metadata = {
  title: 'Encrypt PDF Online Free — Password Protect PDF Files',
  description:
    'Encrypt PDF files online for free with password protection. Secure PDF documents before sharing by email, download, or other channels.',
  alternates: {
    canonical: '/encrypt-pdf',
  },
  openGraph: {
    title: 'Encrypt PDF Online Free — Password Protect PDF Files',
    description:
      'Encrypt PDF files online for free with password protection. Secure PDF documents before sharing.',
    url: '/encrypt-pdf',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Encrypt PDF Online Free — Password Protect PDF Files',
    description:
      'Encrypt PDF files online for free with password protection.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload the PDF file you want to encrypt.',
  'Choose a password and encryption options.',
  'Click the encrypt button to protect your PDF document.',
  'Download your encrypted PDF file.',
];

const FEATURES = [
  'Password-protect PDF documents',
  'Encrypt PDF files before sharing',
  'Useful for confidential documents',
  'Fast online PDF encryption',
  'Works on desktop and mobile browsers',
  'No registration required',
];


const RELATED = [
  'protect-pdf',
  'decrypt-pdf',
  'change-pdf-password',
  'redact-pdf',
  'pdf-to-epub',
];

function JsonLd() {
  const webApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Encrypt PDF',
    url: `${SITE_URL}/encrypt-pdf`,
    description:
      'Online tool for encrypting PDF files and protecting PDF documents with password security.',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires a modern web browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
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
        name: 'Encrypt PDF',
        item: `${SITE_URL}/encrypt-pdf`,
      },
    ],
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to encrypt a PDF',
    description:
      'Learn how to encrypt a PDF file with password protection.',
    totalTime: 'PT2M',
    tool: [
      {
        '@type': 'HowToTool',
        name: 'Web browser',
      },
    ],
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Upload your PDF',
        text: 'Upload the PDF file you want to encrypt.',
        url: `${SITE_URL}/encrypt-pdf#how-to`,
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Set password protection',
        text: 'Choose a password and available encryption options.',
        url: `${SITE_URL}/encrypt-pdf#how-to`,
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Encrypt the PDF',
        text: 'Start the encryption process to protect the PDF document.',
        url: `${SITE_URL}/encrypt-pdf#how-to`,
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Download the encrypted PDF',
        text: 'Download the protected PDF file.',
        url: `${SITE_URL}/encrypt-pdf#how-to`,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  const schemas = [
    webApplicationSchema,
    breadcrumbSchema,
    howToSchema,
    faqSchema,
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      ))}
    </>
  );
}

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <JsonLd />

      <SiteHeader theme={THEME} />

      <main>
        {/* PRIMARY TOOL / MAIN SEARCH INTENT */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="encrypt-pdf-title"
        >
                    <PageThemeSync theme={THEME} />
          
          <ToolConverter
            slug="encrypt-pdf"
            toolOptions={['user_password', 'encryption']}
            headline="Encrypt PDF Online"
            description="Encrypt PDF files and password protect PDF documents before sharing, downloading, or sending them by email."
            icon="Lock"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

        <section
          id="about"
          className="mx-auto max-w-[960px] px-5 pb-12"
        >
          <h1
            id="encrypt-pdf-title"
            className="text-3xl font-bold tracking-tight" style={{ color: THEME.primary }}
          >
            Encrypt PDF Files Online
          </h1>

          <p className="mt-4 text-base leading-7">
            Need to <strong>encrypt a PDF</strong> before sharing it?
            Upload your PDF document, add password protection, and download
            an encrypted PDF file. This online PDF encryption tool is
            designed for protecting documents from unauthorized access.
          </p>

          <p className="mt-4 text-base leading-7">
            You can use the tool to <strong>encrypt PDF files</strong> on
            desktop or mobile browsers without installing additional
            software.
          </p>
        </section>

        {/* HOW TO TARGETS:
            how to encrypt pdf
            how do I encrypt a pdf
            how to encrypt pdf file
            how do you encrypt a pdf document
        */}
        <section id="how-to">
          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>
 <ToolsGrid
          heading="Related PDF Security Tools"
          currentSlug="encrypt-pdf"
          theme={THEME}
        />
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="how-to-encrypt"
        >
          <h2
            id="how-to-encrypt"
            className="text-2xl font-bold" style={{ color: THEME.primary }}
          >
            How to Encrypt a PDF File
          </h2>

          <p className="mt-4 leading-7">
            Learning <strong>how to encrypt a PDF</strong> is simple.
            First upload the PDF document you want to protect. Next,
            create a strong password and select the available encryption
            settings. Start the process and download your encrypted PDF
            file when it is ready.
          </p>

          <h3 className="mt-8 text-xl font-semibold" style={{ color: THEME.primary }}>
            How to Encrypt a PDF for Email
          </h3>

          <p className="mt-3 leading-7">
            If you need to <strong>encrypt a PDF for email</strong>,
            protect the document before attaching it to your message.
            Use a strong password and send that password separately from
            the encrypted PDF. This adds an additional layer of protection
            when sending confidential documents by email.
          </p>

          <h3 className="mt-8 text-xl font-semibold" style={{ color: THEME.primary }}>
            How to Encrypt a PDF on Mac
          </h3>

          <p className="mt-3 leading-7">
            You can also <strong>encrypt a PDF on Mac</strong> using your
            web browser. Upload the PDF from your Mac, set password
            protection, encrypt the document, and download the protected
            PDF file.
          </p>
        </section>

        <Features
          features={FEATURES}
          theme={THEME}
        />

        {/* SUPPORTING TOPICAL CONTENT */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="pdf-password"
        >
          <h2
            id="pdf-password"
            className="text-2xl font-bold" style={{ color: THEME.primary }}
          >
            Password Protect PDF Documents
          </h2>

          <p className="mt-4 leading-7">
            Password protection can help prevent unauthorized users from
            opening a PDF document. When you <strong>encrypt a PDF with a
            password</strong>, keep the password private and use a strong,
            unique password for sensitive files.
          </p>

          <h2 className="mt-10 text-2xl font-bold" style={{ color: THEME.primary }}>
            Encrypt PDF Documents Before Sharing
          </h2>

          <p className="mt-4 leading-7">
            Encrypting a PDF is useful when sharing confidential documents,
            business files, forms, reports, or other information that should
            not be openly accessible. For email, send the encrypted PDF and
            communicate the password through a separate channel.
          </p>
        </section>

        <FAQ_encrypt_pdf
          faqs={FAQS}
          theme={THEME}
        />

       

   
      </main>

      <SiteFooter theme={THEME} />
    </div>
  );
}