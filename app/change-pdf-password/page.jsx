import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_change_pdf_password,FAQS} from '@/components/faq/Faqchange-pdf-password';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://freepdfconvert.io';

const PAGE_URL = `${SITE_URL}/change-pdf-password`;

const PAGE_TITLE =
  'Change PDF Password Online — Free PDF Password Tool';

const PAGE_DESCRIPTION =
  'Change or update a PDF password online when you know the current password. Set a new password and download your protected PDF easily.';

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
    siteName: 'YOUR SITE NAME',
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
  'Enter the current PDF password.',
  'Enter and confirm your new password.',
  'Create the updated PDF and download it.',
];

const FEATURES = [
  'Change PDF passwords online',
  'Update password-protected PDF files',
  'Set a new PDF password',
  'Works on desktop and mobile browsers',
  'No PDF software installation required',
  'Secure PDF password processing',
];



const SEO_SECTIONS = [
  {
    heading: 'How to Change a PDF Password',
    paragraphs: [
      'Changing a PDF password is useful when you want to replace an old password with a new one. If you know the current password, you can update the protection without creating a completely new document.',
      'To change a PDF password, upload your protected PDF, enter the current password, choose a new password, and download the updated PDF.',
    ],
  },

  {
    heading: 'Change PDF Password Online',
    paragraphs: [
      'You can change a PDF password online without installing a desktop PDF application. This browser-based tool lets you update the password on an authorized PDF from a computer, tablet, or supported mobile device.',
      'If you searched for change PDF password online, change password on PDF, change password on PDF file, or how to change PDF password, the process starts with uploading the protected PDF and providing the existing password.',
    ],
  },

  {
    heading: 'Change Password on a PDF File',
    paragraphs: [
      'A PDF password can be changed when you have the current password and permission to modify the document. Changing the password is useful when an existing password has been shared with too many people, is difficult to remember, or needs to be replaced as part of a security update.',
      'Always choose a strong new password and keep it somewhere secure so authorized users can continue to access the document.',
    ],
  },

  {
    heading: 'Change PDF Password on Mobile',
    paragraphs: [
      'You can change a PDF password from a supported mobile browser without installing a separate PDF application. Upload the PDF, enter the existing password, choose the new password, and download the updated document.',
      'The exact experience can depend on your browser, device storage permissions, and the size of the PDF file.',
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

        breadcrumb: {
          '@id': `${PAGE_URL}#breadcrumb`,
        },

        mainEntity: {
          '@id': `${PAGE_URL}#application`,
        },
      },

      {
        '@type': ['WebApplication', 'SoftwareApplication'],
        '@id': `${PAGE_URL}#application`,
        name: 'Change PDF Password',
        url: PAGE_URL,
        description:
          'Online tool for changing the password on an authorized password-protected PDF when the current password is known.',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        browserRequirements:
          'Requires a modern web browser with PDF file upload support.',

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
            name: 'Change PDF Password',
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
          <PageThemeSync theme={THEME} />

      <main>
        {/* =========================================
            PRIMARY TOOL
        ========================================== */}
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <ToolConverter
            slug="change-pdf-password"
            toolOptions={['current_password', 'new_password']}
            headline="Change PDF Password Online"
            description="Change the password on your authorized PDF using the current password and download the updated protected PDF."
            icon="Lock"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

        {/* =========================================
            INTRODUCTION
        ========================================== */}
    {/* =========================================
    PRIMARY KEYWORD INTRODUCTION
========================================== */}
<section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="prose prose-slate max-w-none">
    <h1
      className="text-3xl font-bold text-slate-900"
      style={{ color: THEME.primary }}
    >
      Change PDF Password Online
    </h1>

    <p>
      Need to <strong>change PDF password</strong> on a protected document?
      This online PDF password tool lets you replace an existing password
      with a new one when you know the current password.
    </p>

    <p>
      If you are looking for{' '}
      <strong>how to change PDF password</strong>,{' '}
      <strong>change password on PDF</strong>, or{' '}
      <strong>change PDF password online</strong>, upload your PDF, enter
      the current password, choose a new password, and download the
      updated document.
    </p>
  </div>
</section>

{/* =========================================
    HOW TO
========================================== */}
<section
  id="how-to-change-pdf-password"
  className="mx-auto max-w-[960px] px-5 py-12"
>
  <div className="prose prose-slate max-w-none mb-8">
    <h2
      className="text-2xl font-bold text-slate-900"
      style={{ color: THEME.primary }}
    >
      How to Change a PDF Password
    </h2>

    <p>
      Follow these simple steps to change the password on a
      password-protected PDF:
    </p>
  </div>

  <HowTo steps={HOW_TO} theme={THEME} />
</section>
  <ToolsGrid
          heading="More PDF Security Tools"
          currentSlug="change-pdf-password"
          theme={THEME}
        />
        {/* =========================================
            SEO / TOPICAL CONTENT
        ========================================== */}
        <section className="mx-auto max-w-[960px] px-5 pb-12">
          <div className="space-y-10">
            {SEO_SECTIONS.map((section) => (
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

        {/* =========================================
            FEATURES
        ========================================== */}
        <Features features={FEATURES} theme={THEME} />

        {/* =========================================
            QUESTIONS / FAQ
    

          <FAQ_change_pdf_password faqs={FAQS} theme={THEME} />
  

        {/* =========================================
            INTERNAL PDF TOOL CLUSTER
        ========================================== */}
      

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}