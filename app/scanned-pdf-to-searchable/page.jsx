import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';

import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.com';
const PAGE_URL = `${SITE_URL}/scanned-pdf-to-searchable`;

export const metadata = {
  title: 'Scanned PDF to Searchable PDF Online Free | OCR PDF',
  description:
    'Convert scanned PDFs to searchable PDFs online for free. Add an OCR text layer to scanned documents so you can search, select, and copy text.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Scanned PDF to Searchable PDF Online Free',
    description:
      'Convert scanned PDF files into searchable PDFs with OCR. Search, select, and copy text from scanned documents online.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'FreePDFConvert',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scanned PDF to Searchable PDF Online Free',
    description:
      'Make scanned PDF documents searchable with OCR and create a searchable PDF online for free.',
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
  'Upload your scanned PDF document.',
  'Choose the OCR language for the scanned document.',
  'Let the OCR engine recognize the text and create a searchable text layer.',
  'Download your searchable PDF.',
];

const FEATURES = [
  'Search scanned PDF text with Ctrl+F',
  'OCR text layer added to scanned pages',
  'Select and copy recognized text',
  'Original scanned page appearance preserved',
];

const FAQS = [
  {
    q: 'How do I make a scanned PDF searchable?',
    a: 'Upload your scanned PDF to FreePDFConvert, select the appropriate OCR language, and process the document. The OCR process recognizes text and adds a searchable text layer to the PDF.',
  },
  {
    q: 'Can I search text in a scanned PDF after OCR?',
    a: 'Yes. After successful OCR processing, the PDF can contain a searchable text layer that allows you to search for recognized words using Ctrl+F or the search feature in a compatible PDF viewer.',
  },
  {
    q: 'Can I copy text from a scanned PDF after OCR?',
    a: 'Yes. When OCR successfully recognizes the text, you can select and copy the recognized text from the searchable PDF using a compatible PDF viewer.',
  },
  {
    q: 'Does OCR change the original scanned image?',
    a: 'The OCR process adds recognized text information to the document. The visual appearance of the original scanned pages can remain intact, although the final result depends on the source PDF and OCR processing.',
  },
  {
    q: 'Can I convert a scanned PDF to searchable PDF for free?',
    a: 'Yes. FreePDFConvert provides an online scanned PDF to searchable PDF workflow that you can use to process supported PDF documents without installing desktop OCR software.',
  },
  {
    q: 'What is the difference between a scanned PDF and a searchable PDF?',
    a: 'A scanned PDF may contain only page images, making its text difficult or impossible to search or select. A searchable PDF includes a text layer recognized from the scanned pages, allowing compatible PDF viewers to search and select recognized text.',
  },
  {
    q: 'What languages are supported for scanned PDF OCR?',
    a: 'The available OCR languages depend on the languages supported by the tool. Select the language that best matches the text in your scanned PDF before starting OCR processing.',
  },
  {
    q: 'Can OCR make every scanned PDF searchable?',
    a: 'OCR works best when scanned pages are clear and the text is readable. Very low-resolution scans, heavily distorted pages, handwriting, unusual layouts, or poor image quality may reduce recognition accuracy.',
  },
];

const RELATED = [
  'ocr-pdf',
  'ocr-image',
  'pdf-to-txt',
  'pdf-optimizer',
];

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

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Convert a Scanned PDF to a Searchable PDF',
  description:
    'Convert an image-only scanned PDF into a searchable PDF using OCR.',
  totalTime: 'PT2M',
  step: HOW_TO.map((step, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: step,
  })),
};

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Scanned PDF to Searchable PDF Converter',
  url: PAGE_URL,
  applicationCategory: 'UtilitiesApplication',
  applicationSubCategory: 'PDF OCR',
  operatingSystem: 'Windows, macOS, Linux, Android, iOS',
  browserRequirements: 'Requires a modern web browser',
  description:
    'Free online tool for converting scanned PDF documents into searchable PDFs using OCR.',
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
      name: 'Scanned PDF to Searchable PDF',
      item: PAGE_URL,
    },
  ],
};

export default function Page() {
  return (
    <div>
      <SiteHeader theme={THEME} />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howToSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      {/* Main Tool */}
      <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
        <ToolConverter
          slug="scanned-pdf-to-searchable"
          toolOptions={['language']}
          headline="Scanned PDF to Searchable PDF"
          description="Convert scanned PDF files into searchable PDFs with OCR text recognition."
          icon="Search"
          accept=".pdf"
           formats={FORMATS}
          multiple={false}
          theme={THEME}
        />
      </section>
                    <PageThemeSync theme={THEME} />

     {/* Primary SEO Content */}
<section className="mx-auto w-full max-w-[960px] px-5 pb-12 sm:px-6 lg:px-8">
  <article className="prose prose-slate max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base">
    <h1
      id="scanned-pdf-to-searchable-heading"
      style={{ color: THEME.primary }}
      className="mb-6 text-3xl font-bold leading-tight sm:text-4xl"
    >
      Scanned PDF to Searchable PDF Online
    </h1>

    <p>
      Convert a <strong>scanned PDF to searchable PDF</strong> online
      with OCR. FreePDFConvert can recognize text from scanned PDF pages
      and add a searchable text layer, making it easier to search,
      select, and copy text from your document.
    </p>

    <p>
      If your PDF contains scanned images instead of selectable text,
      use this <strong>OCR PDF converter</strong> to create a searchable
      PDF without manually retyping the document. Upload your scanned
      PDF, choose the appropriate language, process the file, and
      download the searchable PDF.
    </p>
  </article>
</section>
   
     {/* How To */}
<section
  className="mx-auto w-full max-w-[960px] px-5 py-12 sm:px-6 lg:px-8"
  aria-labelledby="how-to-scanned-pdf"
>
  <div className="prose prose-slate max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base">
    <h2
      id="how-to-scanned-pdf"
      style={{ color: THEME.primary }}
      className="mb-5 text-2xl font-bold leading-tight sm:text-3xl"
    >
      How to Convert a Scanned PDF to a Searchable PDF
    </h2>

    <p>
      Converting a scanned PDF into a searchable PDF is simple. OCR
      analyzes the text visible in scanned pages and creates a text
      layer that compatible PDF viewers can search and select.
    </p>
  </div>
</section>
   <ToolsGrid
        heading="Related PDF OCR & Conversion Tools"
        currentSlug="scanned-pdf-to-searchable"
        theme={THEME}
      />
   {/* What Is Searchable PDF */}
<section className="mx-auto w-full max-w-[960px] px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
  <article className="prose prose-slate max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base prose-li:leading-7">
    <h2
      style={{ color: THEME.primary }}
      className="mb-5 text-2xl font-bold leading-tight sm:text-3xl"
    >
      What Is a Searchable PDF?
    </h2>

    <p>
      A <strong>searchable PDF</strong> contains a text layer that allows
      users to search for words and phrases inside the document. A
      scanned PDF may look like a normal document but can actually
      consist only of page images.
    </p>

    <p>
      OCR, or optical character recognition, analyzes those scanned page
      images and attempts to recognize the text. The recognized text can
      then be stored as a searchable layer within the PDF.
    </p>

    <h2
      style={{ color: THEME.primary }}
      className="mb-5 mt-10 text-2xl font-bold leading-tight sm:mt-12 sm:text-3xl"
    >
      Scanned PDF vs. Searchable PDF
    </h2>

    <p>
      A scanned PDF without OCR may not allow you to select or search
      text. A searchable PDF contains recognized text that can be
      searched and, depending on the OCR result and PDF viewer, selected
      and copied.
    </p>

    <ul>
      <li>Scanned PDF may contain image-only pages.</li>
      <li>Searchable PDF contains an OCR text layer.</li>
      <li>Searchable PDFs can support Ctrl+F text searching.</li>
      <li>Recognized text may be selectable and copyable.</li>
    </ul>
  </article>
</section>

{/* OCR Explanation */}
<section className="mx-auto w-full max-w-[960px] px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
  <article className="prose prose-slate max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base">
    <h2
      style={{ color: THEME.primary }}
      className="mb-5 text-2xl font-bold leading-tight sm:text-3xl"
    >
      OCR Scanned PDF Online
    </h2>

    <p>
      <strong>OCR scanned PDF</strong> processing is useful when you have
      documents that were scanned from paper or created as image-only
      PDFs. OCR attempts to recognize printed text and create searchable
      information from those pages.
    </p>

    <p>
      Searchable PDFs are useful for scanned books, receipts, invoices,
      contracts, forms, reports, archives, applications, and other
      documents where finding text quickly is important.
    </p>

    <h2
      style={{ color: THEME.primary }}
      className="mb-5 mt-10 text-2xl font-bold leading-tight sm:mt-12 sm:text-3xl"
    >
      Make a Scanned PDF Searchable
    </h2>

    <p>
      If you need to <strong>make a scanned PDF searchable</strong>,
      upload the document above and select the appropriate OCR language.
      After processing, download the resulting PDF and test text
      searching in your preferred PDF viewer.
    </p>
  </article>
</section>

{/* Use Cases */}
<section className="mx-auto w-full max-w-[960px] px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
  <article className="prose prose-slate max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base prose-li:leading-7">
    <h2
      style={{ color: THEME.primary }}
      className="mb-5 text-2xl font-bold leading-tight sm:text-3xl"
    >
      What Can You Do With a Searchable PDF?
    </h2>

    <p>
      Making scanned documents searchable can make large PDF archives
      easier to use and review. Common use cases include:
    </p>

    <ul>
      <li>Search scanned contracts for specific terms.</li>
      <li>Find information inside scanned invoices and receipts.</li>
      <li>Search archived business records.</li>
      <li>Make scanned reports easier to review.</li>
      <li>Search scanned forms and applications.</li>
      <li>Copy recognized text from supported scanned documents.</li>
    </ul>
  </article>
</section>

{/* Free OCR PDF */}
<section className="mx-auto w-full max-w-[960px] px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
  <article className="prose prose-slate max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base">
    <h2
      style={{ color: THEME.primary }}
      className="mb-5 text-2xl font-bold leading-tight sm:text-3xl"
    >
      Free Scanned PDF to Searchable PDF Converter
    </h2>

    <p>
      Looking for a <strong>free scanned PDF to searchable PDF
      converter</strong>? FreePDFConvert provides an online OCR workflow
      for supported scanned PDF documents. You can process your file
      directly from a modern browser without installing separate OCR
      software.
    </p>

    <p>
      The quality of OCR results depends on the original scan. Clear,
      high-resolution documents with readable printed text generally
      provide better recognition than blurry, skewed, damaged, or
      heavily compressed scans.
    </p>
  </article>
</section>

{/* Device / Software Intent */}
<section className="mx-auto w-full max-w-[960px] px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
  <article className="prose prose-slate max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base">
    <h2
      style={{ color: THEME.primary }}
      className="mb-5 text-2xl font-bold leading-tight sm:text-3xl"
    >
      Make Scanned PDFs Searchable Without Installing Software
    </h2>

    <p>
      You can use this browser-based <strong>PDF OCR tool</strong> on a
      supported desktop or mobile browser. This can be useful when you
      need to convert a scanned PDF to searchable text without installing
      a dedicated desktop OCR application.
    </p>

    <h2
      style={{ color: THEME.primary }}
      className="mb-5 mt-10 text-2xl font-bold leading-tight sm:mt-12 sm:text-3xl"
    >
      Search Scanned PDF Text Online
    </h2>

    <p>
      Once OCR has created a searchable text layer, open the resulting
      PDF in a compatible PDF viewer and use its search function to find
      recognized words and phrases.
    </p>
  </article>
</section>

  {/* FAQ */}
<section
  className="mx-auto w-full max-w-[960px] px-5 py-12 sm:px-6 sm:py-14 lg:px-8"
  aria-labelledby="scanned-pdf-faq"
>
  <div className="prose prose-slate mb-8 max-w-none">
    <h2
      id="scanned-pdf-faq"
      style={{ color: THEME.primary }}
      className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
    >
      Frequently Asked Questions
    </h2>
  </div>

  <div className="not-prose space-y-3">
    <details className="group rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 text-left font-semibold text-slate-900 [&::-webkit-details-marker]:hidden sm:px-6 sm:py-5">
        <span>How do I convert a scanned PDF to a searchable PDF?</span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-600 transition-transform duration-200 group-open:rotate-45">
          +
        </span>
      </summary>

      <div className="border-t border-slate-100 px-5 py-4 sm:px-6 sm:py-5">
        <p className="m-0 text-sm leading-7 text-slate-600 sm:text-base">
          Upload your scanned PDF, select the appropriate OCR language,
          and start the conversion. The OCR process recognizes text from
          the scanned pages and adds a searchable text layer to the PDF.
          After processing, download the searchable PDF and open it in
          your preferred PDF viewer.
        </p>
      </div>
    </details>

    <details className="group rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 text-left font-semibold text-slate-900 [&::-webkit-details-marker]:hidden sm:px-6 sm:py-5">
        <span>What is a searchable PDF?</span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-600 transition-transform duration-200 group-open:rotate-45">
          +
        </span>
      </summary>

      <div className="border-t border-slate-100 px-5 py-4 sm:px-6 sm:py-5">
        <p className="m-0 text-sm leading-7 text-slate-600 sm:text-base">
          A searchable PDF contains a text layer that allows you to find
          words and phrases using the search function in a compatible PDF
          viewer. This is especially useful for scanned documents that
          originally contain image-only pages.
        </p>
      </div>
    </details>

    <details className="group rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 text-left font-semibold text-slate-900 [&::-webkit-details-marker]:hidden sm:px-6 sm:py-5">
        <span>Can OCR make any scanned PDF searchable?</span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-600 transition-transform duration-200 group-open:rotate-45">
          +
        </span>
      </summary>

      <div className="border-t border-slate-100 px-5 py-4 sm:px-6 sm:py-5">
        <p className="m-0 text-sm leading-7 text-slate-600 sm:text-base">
          OCR can process many scanned PDF documents, but the quality of
          the result depends on the original scan. Clear, high-resolution
          pages with readable printed text generally produce better OCR
          results than blurry, skewed, damaged, or heavily compressed
          documents.
        </p>
      </div>
    </details>

    <details className="group rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 text-left font-semibold text-slate-900 [&::-webkit-details-marker]:hidden sm:px-6 sm:py-5">
        <span>Can I search text inside a scanned PDF after OCR?</span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-600 transition-transform duration-200 group-open:rotate-45">
          +
        </span>
      </summary>

      <div className="border-t border-slate-100 px-5 py-4 sm:px-6 sm:py-5">
        <p className="m-0 text-sm leading-7 text-slate-600 sm:text-base">
          Yes. Once OCR creates a searchable text layer, you can use the
          search function in a compatible PDF viewer to find recognized
          words and phrases within the document.
        </p>
      </div>
    </details>

    <details className="group rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 text-left font-semibold text-slate-900 [&::-webkit-details-marker]:hidden sm:px-6 sm:py-5">
        <span>Can I make a scanned PDF searchable online?</span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-600 transition-transform duration-200 group-open:rotate-45">
          +
        </span>
      </summary>

      <div className="border-t border-slate-100 px-5 py-4 sm:px-6 sm:py-5">
        <p className="m-0 text-sm leading-7 text-slate-600 sm:text-base">
          Yes. You can use an online OCR PDF converter to process a
          scanned document in your browser. Upload the PDF, choose the
          OCR language, process the document, and download the resulting
          searchable PDF.
        </p>
      </div>
    </details>

    <details className="group rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 text-left font-semibold text-slate-900 [&::-webkit-details-marker]:hidden sm:px-6 sm:py-5">
        <span>What types of documents can benefit from OCR?</span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-600 transition-transform duration-200 group-open:rotate-45">
          +
        </span>
      </summary>

      <div className="border-t border-slate-100 px-5 py-4 sm:px-6 sm:py-5">
        <p className="m-0 text-sm leading-7 text-slate-600 sm:text-base">
          OCR can be useful for scanned books, invoices, receipts,
          contracts, forms, reports, applications, archived records, and
          other image-based PDF documents where searchable text is
          important.
        </p>
      </div>
    </details>
  </div>
</section>
      {/* Related Tools */}
   

      <SiteFooter theme={THEME} />
    </div>
  );
}