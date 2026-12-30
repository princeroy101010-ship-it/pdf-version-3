import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_remove_pdf_password ,FAQS} from '@/components/faq/Faqremove-pdf-password';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://freepdfconvert.io';

const PAGE_URL = `${SITE_URL}/remove-pdf-password`;

const PAGE_TITLE =
  'Remove PDF Password Online — Free PDF Password Remover';

const PAGE_DESCRIPTION =
  'Remove PDF password online with the correct password. Unlock a protected PDF and create a password-free copy quickly. Free, secure, and easy to use.';

export const metadata = {
  title: PAGE_TITLE,

  description: PAGE_DESCRIPTION,

  alternates: {
    canonical: PAGE_URL,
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

  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    type: 'website',
    siteName: 'https://freepdfconvert.io',
  },

  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your password-protected PDF file.',
  'Enter the correct PDF password when requested.',
  'Remove the password protection from the PDF.',
  'Download your password-free PDF copy.',
];

const FEATURES = [
  'Remove PDF open passwords',
  'Remove supported PDF security restrictions',
  'Fast online PDF password removal',
  'Works on desktop and mobile browsers',
  'No software installation required',
  'Secure PDF processing',
];



const RELATED = [
  'unlock-pdf',
  'decrypt-pdf',
  'protect-pdf',
  'change-pdf-password',
];

const SEO_CONTENT = [
  {
    heading: 'How to Remove Password from a PDF',
    paragraphs: [
      'If you know the password for a protected PDF, removing the password is straightforward. Upload the PDF, enter the correct password, and download a new copy without the supported password protection.',
      'This online PDF password remover is designed for users who need to access their own documents more easily without repeatedly entering a password.',
    ],
  },
  {
    heading: 'Remove PDF Password Online',
    paragraphs: [
      'You do not need to install desktop software to remove a PDF password online. The tool works from a modern web browser and is suitable for desktop and mobile devices.',
      'Whether you searched for remove PDF password, remove password from PDF, PDF password remover, or how to remove PDF password, the process is the same: upload an authorized PDF, provide the correct password, and download the resulting file.',
    ],
  },
  {
    heading: 'Remove PDF Password Protection',
    paragraphs: [
      'A password-protected PDF can have different types of security. When the correct password is available, supported PDF protection can be removed from the document copy created by the tool.',
      'If you do not know the password, this tool does not attempt to crack or bypass it. Always make sure you have permission to access and modify the PDF.',
    ],
  },
];

function JsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        isPartOf: {
          '@id': `${SITE_URL}#website`,
        },
        mainEntity: {
          '@id': `${PAGE_URL}#application`,
        },
        breadcrumb: {
          '@id': `${PAGE_URL}#breadcrumb`,
        },
      },

      {
        '@type': ['WebApplication', 'SoftwareApplication'],
        '@id': `${PAGE_URL}#application`,
        name: 'Remove PDF Password',
        url: PAGE_URL,
        description:
          'Online PDF password remover for removing supported password protection from authorized PDF documents when the correct password is available.',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires a modern web browser with file upload support.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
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
            name: 'Remove PDF Password',
            item: PAGE_URL,
          },
        ],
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
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <JsonLd />

      <SiteHeader theme={THEME} />

      <main>
        {/* Main tool / primary search intent */}
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <ToolConverter
            slug="remove-pdf-password"
            toolOptions={['password']}
            headline="Remove PDF Password Online"
            description="Remove password protection from an authorized PDF with the correct password and download a password-free copy."
            icon="Lock"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

      {/* Primary keyword introduction */}
<section className="mx-auto w-full max-w-[960px] px-5 pb-12 sm:px-6 sm:pb-14 lg:px-8">
  <div className="prose prose-slate max-w-none prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base">
    <h2
      className="mb-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Remove PDF Password Online
    </h2>

    <p>
      Need to <strong>remove PDF password</strong> protection from a
      document? Use this free online{' '}
      <strong>PDF password remover</strong> to remove supported password
      protection when you know the correct password.
    </p>

    <p>
      If you are looking for{' '}
      <strong>how to remove password from PDF</strong>,{' '}
      <strong>remove password from PDF</strong>, or{' '}
      <strong>how to remove PDF password</strong>, simply upload your
      authorized PDF, enter the correct password, and download the
      password-free copy.
    </p>
  </div>
</section>

        {/* How-to section */}
        <section
          id="how-to-remove-pdf-password"
          className="mx-auto max-w-[960px] px-5 py-12"
        >
                         <PageThemeSync theme={THEME} />
     

          <HowTo steps={HOW_TO} theme={THEME} />
        </section>
   <ToolsGrid
          heading="More PDF Tools"
          currentSlug="remove-pdf-password"
          theme={THEME}
        />

        {/* Keyword-rich but useful explanatory content */}
        <section className="mx-auto max-w-[960px] px-5 pb-12">
          <div className="space-y-10">
            {SEO_CONTENT.map((section) => (
              <article key={section.heading}>

                <h2 className="text-2xl font-bold text-slate-900" style={{ color: THEME.primary }}>
                  {section.heading}
                </h2>

                <div className="mt-3 space-y-3 text-slate-600">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <Features features={FEATURES} theme={THEME} />

        {/* FAQ / question intent */}
        <section
          id="pdf-password-questions"
          className="mx-auto max-w-[960px] px-5 py-12"
        >
          <div className="prose prose-slate max-w-none mb-8">
            <h2>PDF Password Removal Questions</h2>

            <p>
              Find answers to common questions about removing PDF passwords,
              PDF password protection, online PDF password removal, and
              password-protected PDF files.
            </p>
          </div>

          <FAQ_remove_pdf_password faqs={FAQS} theme={THEME} />
        </section>

     
  
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}