import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_decrypt_pdf,FAQS } from '@/components/faq/Faqdecrypt-pdf';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL='https://freepdfconvert.io'

export const metadata = {
  title: 'Decrypt PDF Online — Free PDF Decryptor',
  description:
    'Decrypt PDF files online with a password. Unlock protected PDF documents, remove PDF security restrictions, and download your decrypted file for free.',
  alternates: {
    canonical: '/decrypt-pdf',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Decrypt PDF Online — Free PDF Decryptor',
    description:
      'Decrypt password-protected PDF files online. Unlock protected PDF documents and remove PDF security restrictions.',
    url: `${SITE_URL}/decrypt-pdf`,
    type: 'website',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA'
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your password-protected PDF file',
  'Enter the PDF password when required',
  'Start the PDF decryption process',
  'Download your decrypted PDF file'
];

const FEATURES = [
  'Decrypt password-protected PDF files',
  'Remove supported PDF security restrictions',
  'Preserve the original document content',
  'Process PDF files securely over HTTPS',
  'Fast online PDF decryption',
  'Free PDF decryptor with no software installation'
];


const RELATED = [
  'unlock-pdf',
  'remove-pdf-password',
  'encrypt-pdf',
  'protect-pdf'
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/decrypt-pdf#app`,
      name: 'Decrypt PDF',
      url: `${SITE_URL}/decrypt-pdf`,
      description:
        'Online PDF decryptor for decrypting supported password-protected PDF files.',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires a modern web browser',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      featureList: [
        'Decrypt PDF files',
        'Decrypt PDF documents',
        'Decrypt password-protected PDF files',
        'Online PDF decryptor',
        'Free PDF decryption'
      ]
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/decrypt-pdf#webpage`,
      url: `${SITE_URL}/decrypt-pdf`,
      name: 'Decrypt PDF Online — Free PDF Decryptor',
      description:
        'Decrypt PDF files online with a password. Unlock protected PDF documents and remove supported PDF security restrictions.',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL
      },
      about: {
        '@type': 'Thing',
        name: 'PDF decryption'
      },
      mainEntity: {
        '@id': `${SITE_URL}/decrypt-pdf#app`
      }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/decrypt-pdf#breadcrumb`,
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
          name: 'Decrypt PDF',
          item: `${SITE_URL}/decrypt-pdf`
        }
      ]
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
          aria-labelledby="decrypt-pdf-heading"
        >
          <ToolConverter
            slug="decrypt-pdf"
            toolOptions={['password']}
            headline="Decrypt PDF Online"
            description="Decrypt PDF files online with a password. Unlock protected PDF documents and remove PDF security restrictions."
            icon="Lock"
            formats={FORMATS}
            accept=".pdf"
            multiple={false}
            theme={THEME}
          />
        </section>

  
<HowTo
          steps={HOW_TO}
          theme={THEME}
        />
         <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="decrypt-pdf"
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
        <Features
          features={FEATURES}
          theme={THEME}
        />

   {/* SEO content */}
<section className="mx-auto max-w-[960px] px-5 pb-10">
  <article className="prose prose-slate max-w-none">
    <h2
      className="text-2xl font-bold text-slate-900"
      style={{ color: THEME.primary }}
    >
      Free PDF Decryptor
    </h2>

    <p>
      Use this online PDF decryptor to decrypt supported password-protected
      PDF files and documents. Upload your PDF, enter the required password,
      and download the decrypted PDF when processing is complete.
    </p>

    <p>
      This tool is designed for documents you are authorized to access.
      It does not bypass unknown passwords or defeat PDF security without
      the required credentials.
    </p>
  </article>
</section>

<section className="mx-auto max-w-[960px] px-5 py-10">
  <article className="prose prose-slate max-w-none">
    <h2
      className="text-2xl font-bold text-slate-900"
      style={{ color: THEME.primary }}
    >
      How to Decrypt a PDF File
    </h2>

    <p>
      Follow these steps to decrypt a PDF document online:
    </p>
  </article>
</section>

<section className="mx-auto max-w-[960px] px-5 py-10">
  <article className="prose prose-slate max-w-none">
    <h2
      className="text-2xl font-bold text-slate-900"
      style={{ color: THEME.primary }}
    >
      Decrypt PDF Files Online
    </h2>

    <p>
      A protected PDF may require a password before its contents can be
      accessed or its security settings can be changed. If you know the
      required password and are authorized to use the document, this tool
      can create a decrypted copy for easier access.
    </p>

    <h2
      className="mt-8 text-2xl font-bold text-slate-900"
      style={{ color: THEME.primary }}
    >
      Decrypt a Password-Protected PDF
    </h2>

    <p>
      To decrypt a password-protected PDF, upload the document, enter the
      required password, and start the process. After decryption, download
      the resulting PDF file.
    </p>

    <h2
      className="mt-8 text-2xl font-bold text-slate-900"
      style={{ color: THEME.primary }}
    >
      PDF Decryptor for Documents
    </h2>

    <p>
      The PDF decryptor is useful for documents that you need to access
      without the original security restrictions. It works online in a
      modern browser and does not require desktop PDF software.
    </p>
  </article>
</section>
        <FAQ_decrypt_pdf
          faqs={FAQS}
          theme={THEME}
        />

       

  
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}