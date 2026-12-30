import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_certificate_sign_pdf,FAQS } from '@/components/faq/Faqcertificate-sign-pdf';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL='https://freepdfconvert.io'
const PAGE_URL = `${SITE_URL}/certificate-sign-pdf`;

export const metadata = {
  title: 'Certificate Sign PDF Online — Sign PDF With Digital Certificate',
  description:
    'Sign a PDF with a digital certificate online. Apply a PKCS#12 (.p12/.pfx) certificate to digitally sign PDF documents and create tamper-evident signatures.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Certificate Sign PDF Online — Digital Certificate Signing',
    description:
      'Digitally sign PDF documents with a PKCS#12 certificate (.p12 or .pfx). Create a certificate-based PDF signature online.',
    url: PAGE_URL,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Certificate Sign PDF Online',
    description:
      'Sign PDF documents with a digital certificate using PKCS#12 .p12 or .pfx certificate files.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF', 'P12', 'PFX'];

const HOW_TO = [
  'Upload the PDF document you want to digitally sign.',
  'Upload your PKCS#12 digital certificate (.p12 or .pfx).',
  'Enter the certificate password when required.',
  'Apply the digital certificate signature to the PDF.',
  'Download the digitally signed PDF document.',
];

const FEATURES = [
  'Digital Certificate PDF Signing',
  'PKCS#12 (.p12) and PFX Certificate Support',
  'X.509 Certificate-Based Signatures',
  'SHA-256 Cryptographic Signing',
  'Tamper-Evident PDF Signature',
  'Certificate Password Protection',
  'Browser-Based PDF Signing',
  'No PDF Installation Required',
];



const RELATED = [
  'sign-pdf',
  'esign-pdf',
  'verify-pdf-signature',
  'protect-pdf',
  'fill-pdf-form',
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${PAGE_URL}#webapp`,
      name: 'Certificate Sign PDF',
      url: PAGE_URL,
      description:
        'Online tool for digitally signing PDF documents with a PKCS#12 digital certificate.',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'PDF Digital Signature',
      operatingSystem: 'Web Browser',
      browserRequirements: 'Requires a modern web browser with JavaScript enabled.',
      featureList: [
        'Sign PDF with digital certificate',
        'PKCS#12 certificate support',
        'P12 certificate support',
        'PFX certificate support',
        'Certificate-based PDF signing',
        'Digital PDF signatures',
      ],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },

    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Certificate Sign PDF Online',
      headline: 'Certificate Sign PDF Online',
      description:
        'Sign PDF documents with a digital certificate using supported PKCS#12 .p12 and .pfx certificate files.',
      isPartOf: {
        '@id': `${SITE_URL}#website`,
      },
      mainEntity: {
        '@id': `${PAGE_URL}#webapp`,
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`,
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
          name: 'Certificate Sign PDF',
          item: PAGE_URL,
        },
      ],
    },

    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'How to digitally sign a PDF with a certificate',
      description:
        'Step-by-step instructions for signing a PDF document with a digital certificate.',
      totalTime: 'PT5M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Upload the PDF',
          text: 'Upload the PDF document that you want to digitally sign.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Upload the certificate',
          text: 'Upload your compatible PKCS#12 .p12 or .pfx digital certificate.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Enter the certificate password',
          text: 'Enter the certificate password when required.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Apply the signature',
          text: 'Apply the digital certificate signature to the PDF.',
        },
        {
          '@type': 'HowToStep',
          position: 5,
          name: 'Download the signed PDF',
          text: 'Download the resulting digitally signed PDF document.',
        },
      ],
    },

    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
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

      {/* Primary search-intent section */}
      <main>
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <ToolConverter
            slug="certificate-sign-pdf"
            toolOptions={['certificate', 'password']}
            headline="Certificate Sign PDF Online"
            description="Sign a PDF with a digital certificate using a compatible PKCS#12 (.p12 or .pfx) certificate."
            icon="Shield"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
          <PageThemeSync theme={THEME} />

          {/* Supporting semantic content */}
          <div className="mx-auto mt-10 max-w-[820px]">
            <h1 className="text-3xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              Certificate Sign PDF Online
            </h1>

            <p className="mt-4 text-base leading-7 text-gray-700">
              Use this certificate sign PDF tool to digitally sign PDF
              documents with a compatible digital certificate. You can sign
              PDF files using a PKCS#12 certificate such as a <strong>.p12</strong>{' '}
              or <strong>.pfx</strong> file and create a certificate-based
              digital signature.
            </p>

            <p className="mt-4 text-base leading-7 text-gray-700">
              If you are looking for how to digitally sign a PDF with a
              certificate, upload your document and certificate above. The
              workflow is designed for PDF signing with digital certificates,
              including certificate-based document signing and digital
              signature workflows.
            </p>
          </div>
        </section>


       
        <HowTo steps={HOW_TO} theme={THEME} />
 <ToolsGrid
          heading="Related PDF Signing Tools"
          currentSlug="certificate-sign-pdf"
          theme={THEME}
        />
        <Features features={FEATURES} theme={THEME} />

    {/* Search-intent explanation */}
<section className="mx-auto max-w-[960px] px-5 py-12">
  <div className="max-w-[820px]">
    <h2
      className="text-2xl font-bold"
      style={{ color: THEME.primary }}
    >
      How to Digitally Sign a PDF With a Certificate
    </h2>

    <p className="mt-4 leading-7 text-gray-700">
      A certificate-based PDF signature uses digital certificate
      technology to associate a signature with a certificate and help
      verify whether the signed PDF has been modified after signing.
      This is different from simply drawing an image of a signature
      onto a PDF.
    </p>

    <h3
      className="mt-8 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      Sign PDF With a Digital Certificate
    </h3>

    <p className="mt-3 leading-7 text-gray-700">
      For certificate-based PDF signing, you typically need the PDF
      document, a compatible digital certificate, and the certificate
      password if the certificate is protected. PKCS#12 certificate
      containers commonly use the <strong>.p12</strong> or{' '}
      <strong>.pfx</strong> file extension.
    </p>

    <h3
      className="mt-8 text-xl font-semibold"
      style={{ color: THEME.primary }}
    >
      PDF Signing Certificate and Digital Signatures
    </h3>

    <p className="mt-3 leading-7 text-gray-700">
      A digital certificate can be used as part of a cryptographic
      PDF signature. Certificate-based signing is useful when a
      document needs stronger signer authentication and protection
      against undetected changes after signing.
    </p>
  </div>
</section>

        <FAQ_certificate_sign_pdf faqs={FAQS} theme={THEME} />

       

     
      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}