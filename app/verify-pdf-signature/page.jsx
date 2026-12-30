import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { Faq_verify_signature,FAQS } from '@/components/faq/Faqverify-pdf-signature';
import { PageThemeSync } from '@/context/theme-context';

export const metadata = {
  title: 'Verify PDF Signature Online — Check Digital Signatures',
  description:
    'Verify PDF signatures online for free. Check digital signature validity, certificate information, and whether a signed PDF has been modified.',
  alternates: {
    canonical: '/verify-pdf-signature',
  },
  openGraph: {
    title: 'Verify PDF Signature Online — Check Digital Signatures',
    description:
      'Verify PDF signatures online for free. Check digital signature validity, certificate information, and signed PDF integrity.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Verify PDF Signature Online — Check Digital Signatures',
    description:
      'Check digital signatures, certificate information, and PDF integrity online.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload the signed PDF document you want to verify',
  'Let the tool check the PDF digital signature and certificate information',
  'Review the signature verification result and document integrity status',
];

const FEATURES = [
  'PDF Digital Signature Verification',
  'Certificate and Signature Status',
  'Signed PDF Integrity Checking',
  'Tamper Detection',
  'Online PDF Signature Verification',
  'Free PDF Signature Checker',
];



const RELATED = [
  'sign-pdf',
  'esign-pdf',
  'certificate-sign-pdf',
  'protect-pdf',
];

const FAQ_SCHEMA = FAQS.map(({ q, a }) => ({
  '@type': 'Question',
  name: q,
  acceptedAnswer: {
    '@type': 'Answer',
    text: a,
  },
}));

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': '#verify-pdf-signature-tool',
      name: 'Verify PDF Signature',
      description:
        'Online tool for checking digital signatures and signature information in PDF documents.',
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': '#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: '/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Verify PDF Signature',
          item: '/verify-pdf-signature',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': '#faq',
      mainEntity: FAQ_SCHEMA,
    },
  ],
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary tool section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-10"
          aria-labelledby="verify-pdf-signature-title"
        >
          <div className="mb-6 text-center">
            <h1
              id="verify-pdf-signature-title"
              className="text-3xl font-bold tracking-tight md:text-4xl" style={{ color: THEME.primary }}
            >
              Verify PDF Signature Online
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Verify a PDF signature online and check digital signature
              information, certificate details, and signed PDF integrity.
              Upload your signed PDF to check its signature status.
            </p>
          </div>

          <ToolConverter
            slug="verify-pdf-signature"
            headline="Verify PDF Signature"
            description="Check digital signatures, certificate information, and signed PDF integrity online."
            icon="Shield"
            accept=".pdf"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

  
                       <PageThemeSync theme={THEME} />
   
        {/* How to */}
        <section
          className="mx-auto max-w-[960px] px-5 py-6"
          aria-labelledby="how-to-verify-heading"
        >
          <h2
            id="how-to-verify-heading"
            className="sr-only" style={{ color: THEME.primary }}
          >
            How to Verify PDF Signature
          </h2>

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>
 <ToolsGrid
          heading="Related PDF Signature Tools"
          currentSlug="verify-pdf-signature"
          theme={THEME}
        />
        {/* Benefits */}
        <Features
          features={FEATURES}
          theme={THEME}
        />

{/* Search-intent content */}
<section
  className="mx-auto max-w-[960px] px-5 py-10"
  aria-labelledby="pdf-signature-verification-heading"
>
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
    <div className="max-w-none">
      <h2
        id="pdf-signature-verification-heading"
        className="mb-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
        style={{ color: THEME.primary }}
      >
        PDF Signature Verification Online
      </h2>

      <p className="mb-5 text-base leading-7 text-slate-600 sm:text-[17px]">
        Use this free PDF signature verification tool to check a signed
        PDF document online. You can verify the digital signature
        information contained in a PDF and review the available
        certificate and document-integrity status.
      </p>

      <p className="mb-8 text-base leading-7 text-slate-600 sm:text-[17px]">
        If you are trying to{' '}
        <strong className="font-semibold text-slate-900">
          verify PDF signature
        </strong>
        ,{' '}
        <strong className="font-semibold text-slate-900">
          verify PDF signature online
        </strong>
        , or check a{' '}
        <strong className="font-semibold text-slate-900">
          digital signature in PDF
        </strong>
        , upload the signed document above to begin the verification process.
      </p>

      <h2
        className="mb-5 border-t border-slate-100 pt-8 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
        style={{ color: THEME.primary }}
      >
        How to Verify a Digital Signature in PDF
      </h2>

      <p className="mb-8 text-base leading-7 text-slate-600 sm:text-[17px]">
        To verify a digital signature in PDF, upload the signed PDF,
        allow the verification process to inspect the signature
        information, and then review the result. PDF signature
        verification is useful when you need to check a digitally signed
        document before accepting, sharing, or storing it.
      </p>

      <h3
        className="mb-4 text-xl font-bold leading-tight tracking-tight sm:text-2xl"
        style={{ color: THEME.primary }}
      >
        Verify Signature in PDF Documents
      </h3>

      <p className="mb-8 text-base leading-7 text-slate-600 sm:text-[17px]">
        A digital signature is different from a typed name, scanned
        signature, or signature image. Digital signatures can contain
        cryptographic and certificate information that helps establish
        document integrity and signature authenticity.
      </p>

      <h3
        className="mb-4 text-xl font-bold leading-tight tracking-tight sm:text-2xl"
        style={{ color: THEME.primary }}
      >
        Verify PDF Signature Online for Free
      </h3>

      <p className="text-base leading-7 text-slate-600 sm:text-[17px]">
        This online PDF signature checker provides a convenient way to
        inspect signed PDF documents without installing a desktop PDF
        application. Upload one PDF and review the available signature
        verification information directly in your browser.
      </p>
    </div>
  </div>
</section>

<section
  className="mx-auto max-w-[960px] px-5 py-10"
  aria-labelledby="digital-signature-check-heading"
>
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
    <div className="max-w-none">
      <h2
        id="digital-signature-check-heading"
        className="mb-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
        style={{ color: THEME.primary }}
      >
        Check PDF Digital Signature and Document Integrity
      </h2>

      <p className="mb-5 text-base leading-7 text-slate-600 sm:text-[17px]">
        When you verify a signed PDF, the goal is to determine whether
        the digital signature information and signed document remain
        consistent. Signature verification is especially useful for
        contracts, invoices, certificates, applications, business
        documents, and other digitally signed PDF files.
      </p>

      <p className="mb-5 text-base leading-7 text-slate-600 sm:text-[17px]">
        If you need to create a digital signature instead of checking
        one, use our{' '}
        <a
          href="/esign-pdf"
          className="font-semibold underline decoration-2 underline-offset-4 transition-opacity hover:opacity-75"
          style={{ color: THEME.primary }}
        >
          eSign PDF
        </a>{' '}
        tool. For certificate-based signing, see{' '}
        <a
          href="/certificate-sign-pdf"
          className="font-semibold underline decoration-2 underline-offset-4 transition-opacity hover:opacity-75"
          style={{ color: THEME.primary }}
        >
          Certificate Sign PDF
        </a>
        .
      </p>

      <p className="text-base leading-7 text-slate-600 sm:text-[17px]">
        For a general PDF signing workflow, you can also use{' '}
        <a
          href="/sign-pdf"
          className="font-semibold underline decoration-2 underline-offset-4 transition-opacity hover:opacity-75"
          style={{ color: THEME.primary }}
        >
          Sign PDF
        </a>
        .
      </p>
    </div>
  </div>
</section>


   

        {/* FAQ */}
        <section
          className="mx-auto max-w-[960px] px-5 py-8"
          aria-labelledby="verify-pdf-faq-heading"
        >
          

          <Faq_verify_signature
            faqs={FAQS}
            theme={THEME}
          />
        </section>

        {/* Related tools */}
       

  
      </main>

      <SiteFooter theme={THEME} />
    </div>
  );
}