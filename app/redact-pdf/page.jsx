import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_redact_pdf } from '@/components/faq/Faqredact-pdf';  
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';


// ============================================================
// SEO METADATA
// Primary keyword: redact pdf
// ============================================================

export const metadata = {
  title: 'Redact PDF Online Free – Securely Remove Sensitive Data',
  description:
    'Redact PDF files online for free. Permanently remove sensitive text, personal information, and confidential data from PDF documents.',
  alternates: {
    canonical: 'https://freepdfconvert.io/redact-pdf',
  },
  openGraph: {
    title: 'Redact PDF Online Free – Securely Remove Sensitive Data',
    description:
      'Redact PDF files online for free and permanently remove sensitive or confidential information from PDF documents.',
    url: 'https://freepdfconvert.io/redact-pdf',
    siteName: 'FreePDFConvert',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Redact PDF Online Free',
    description:
      'Redact sensitive information from PDF documents online for free.',
  },
  robots: {
    index: true,
    follow: true,
  },
};


// ============================================================
// PAGE CONFIG
// ============================================================

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA'
};

const FORMATS = ['PDF'];


// ============================================================
// HOW TO
// ============================================================

const HOW_TO = [
  'Upload the PDF document you want to redact.',
  'Select or mark the text, numbers, names, or other sensitive information to remove.',
  'Apply the redaction and review the document before downloading the redacted PDF.'
];


// ============================================================
// FEATURES
// ============================================================

const FEATURES = [
  'Redact sensitive PDF text',
  'Black out confidential information',
  'Remove personal and private information',
  'Redact selected PDF pages',
  'Secure PDF processing',
  'Download the redacted PDF'
];



// ============================================================
// RELATED TOOLS
// ============================================================

const RELATED = [
  'protect-pdf',
  'unlock-pdf',
  'edit-pdf',
  'remove-watermark',
  'flatten-pdf'
];


// ============================================================
// STRUCTURED DATA / JSON-LD
// ============================================================

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://freepdfconvert.io/'
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'PDF Tools',
      item: 'https://freepdfconvert.io/'
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Redact PDF',
      item: 'https://freepdfconvert.io/redact-pdf'
    }
  ]
};


const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Redact PDF',
  alternateName: [
    'Redact PDF Online',
    'PDF Redaction Tool',
    'Redact PDF Online Free'
  ],
  url: 'https://freepdfconvert.io/redact-pdf',
  description:
    'Online PDF redaction tool for removing sensitive and confidential information from PDF documents.',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Windows, macOS, Linux, Android, iOS',
  browserRequirements: 'Requires a modern web browser with JavaScript enabled',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD'
  }
};


const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a
    }
  }))
};


const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Redact a PDF',
  description:
    'Learn how to redact sensitive information from a PDF document online.',
  totalTime: 'PT2M',
  step: HOW_TO.map((step, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: [
      'Upload your PDF',
      'Select information to redact',
      'Apply redaction and download'
    ][index],
    text: step,
    url: 'https://freepdfconvert.io/redact-pdf'
  }))
};


// ============================================================
// PAGE
// ============================================================

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      {/* ======================================================
          JSON-LD
      ====================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareSchema)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howToSchema)
        }}
      />


      {/* ======================================================
          HEADER
      ====================================================== */}

      <SiteHeader theme={THEME} />


      {/* ======================================================
          MAIN TOOL
      ====================================================== */}

      <main>

        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="redact-pdf-heading"
        >
          <ToolConverter
            slug="redact-pdf"
            toolOptions={['search_text', 'pages']}
            headline="Redact PDF Online"
            description="Redact sensitive information from PDF documents and create a safer version of your file."
            icon="Shield"
            accept=".pdf,application/pdf"
            multiple={false}
              formats={FORMATS}
            theme={THEME}
          />
        </section>
                    <PageThemeSync theme={THEME} />


        {/* ==================================================
            SEO INTRODUCTION
        ================================================== */}

      <section className="mx-auto max-w-[960px] px-5 pb-10">
  <div className="prose prose-slate max-w-none">

    <h1
      id="redact-pdf-heading"
      className="text-3xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Redact PDF Online Free
    </h1>

    <p className="mt-4 text-base leading-7 text-slate-600">
      <strong>Redact PDF</strong> documents online to remove sensitive,
      private, or confidential information before sharing them. Our online
      PDF redaction tool helps you prepare documents containing personal
      information, confidential business data, account numbers, names,
      addresses, and other sensitive content.
    </p>

    <p className="mt-4 text-base leading-7 text-slate-600">
      Use this <strong>PDF redaction tool</strong> to redact a PDF without
      installing desktop software. Upload your document, select the
      information that needs to be removed, apply the redaction, review the
      result, and download your redacted PDF.
    </p>

  </div>
</section>


        {/* ==================================================
            SUPPORTED FORMAT
     

        {/* ==================================================
            HOW TO
        ================================================== */}

        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="how-to-redact-pdf"
        >
          <h2 id="how-to-redact-pdf" style={{ color: THEME.primary }}>
            How to Redact a PDF
          </h2>

          <p>
            Redacting a PDF is useful when you need to remove confidential
            information before sending or publishing a document.
          </p>

          <HowTo
            steps={HOW_TO}
            theme={THEME}
          />
        </section>

   <ToolsGrid
            heading="More Free PDF Tools"
            currentSlug="redact-pdf"
             theme={THEME}
          />
        {/* ==================================================
            KEYWORD / TOPICAL CONTENT
        ================================================== */}


        {/* ==================================================
            FEATURES
        ================================================== */}

        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="redact-pdf-features"
        >
        

          <Features
            features={FEATURES}
            theme={THEME}
          />
        </section>


        {/* ==================================================
            USE CASES
        ================================================== */}
<section className="mx-auto max-w-[960px] px-5 py-10">
  <div className="prose prose-slate max-w-none">

    <h2
      className="text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Redact PDF Files Online
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      When you <strong>redact PDF</strong> content, the goal is to protect
      information that should not be visible to other people. PDF redaction
      can be useful for legal documents, business records, applications,
      invoices, reports, forms, and documents containing personal information.
    </p>

    <h3
      className="mt-8 text-xl font-semibold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Redact Sensitive Information in PDF Documents
    </h3>

    <p className="mt-3 text-base leading-7 text-slate-600">
      A PDF may contain information such as names, addresses, phone numbers,
      identification numbers, financial details, or other confidential text.
      Before sharing a document, use a proper redaction workflow to identify
      the information that should not be disclosed.
    </p>

    <h3
      className="mt-8 text-xl font-semibold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Redact PDF for Free
    </h3>

    <p className="mt-3 text-base leading-7 text-slate-600">
      Need to <strong>redact PDF for free</strong>? You can use the online
      tool above to work with your PDF directly in your browser. There is no
      need to install a separate PDF editor simply to redact information
      from a document.
    </p>

    <h3
      className="mt-8 text-xl font-semibold tracking-tight"
      style={{ color: THEME.primary }}
    >
      PDF Redaction vs. Blacking Out Text
    </h3>

    <p className="mt-3 text-base leading-7 text-slate-600">
      Simply placing a black shape over text is not necessarily the same as
      properly redacting a PDF. A secure redaction process should ensure that
      the protected information cannot simply be selected, copied, or revealed
      underneath a visual overlay.
    </p>

  </div>
</section>
        


        {/* ==================================================
            FAQ
        ================================================== */}
<section className="mx-auto max-w-[960px] px-5 py-10">
  <div className="prose prose-slate max-w-none">

    <h2
      className="text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      When Should You Redact a PDF?
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-600">
      PDF redaction can be useful whenever a document needs to be shared
      while keeping certain information private.
    </p>

    <ul className="mt-4 space-y-2 pl-6 text-base leading-7 text-slate-600">
      <li>Remove personal information before sharing documents.</li>
      <li>Hide confidential business information.</li>
      <li>Protect account and identification numbers.</li>
      <li>Remove private information from legal documents.</li>
      <li>Prepare reports and forms for public distribution.</li>
      <li>Protect sensitive information in business records.</li>
    </ul>

  </div>
</section>
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="redact-pdf-faq"
        >
         

          <FAQ_redact_pdf
            faqs={FAQS}
            theme={THEME}
          />
        </section>


        {/* ==================================================
            RELATED PDF TOOLS
        ================================================== */}

      

       
  


 

      </main>


      {/* ======================================================
          FOOTER
      ====================================================== */}

      <SiteFooter theme={THEME}/>

    </div>
  );
}