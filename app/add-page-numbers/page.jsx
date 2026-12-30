import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { ToolsGrid } from '@/components/tools-grid';
import Link from 'next/link';
import { PageThemeSync } from '@/context/theme-context';

const SITE_URL = 'https://freepdfconvert.com';
const PAGE_URL = `${SITE_URL}/add-page-numbers`;

export const metadata = {
  title: 'Add Page Numbers to PDF Online Free | Number PDF Pages',
  description:
    'Add page numbers to PDF files online for free. Number PDF pages with custom positions, Page X of Y format, start page, font and size options.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Add Page Numbers to PDF Online Free',
    description:
      'Add customizable page numbers to PDF files online. Choose position, numbering format, starting page, font and size.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'FreePDFConvert',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Add Page Numbers to PDF Online Free',
    description:
      'Number PDF pages online with custom positions, Page X of Y formatting and starting page options.',
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your PDF document.',
  'Choose the page-number format and position.',
  'Set the starting page if needed.',
  'Customize the available font and size options.',
  'Generate and download your numbered PDF.',
];

const FEATURES = [
  'Page X of Y numbering',
  'Top and bottom page positions',
  'Left, center and right alignment',
  'Custom starting page',
  'Font and size styling',
];

const FAQS = [
  {
    q: 'How do I add page numbers to a PDF?',
    a: 'Upload your PDF, choose the page-number format and position, select a starting page if needed, and generate the numbered PDF. You can then download the finished document.',
  },
  {
    q: 'Can I add page numbers to a PDF online for free?',
    a: 'Yes. FreePDFConvert provides an online PDF page numbering tool that lets you add page numbers to supported PDF files without installing desktop PDF software.',
  },
  {
    q: 'Can I add Page X of Y to a PDF?',
    a: 'Yes. When the Page X of Y format is available, you can display the current page number together with the total number of pages, such as Page 1 of 10.',
  },
  {
    q: 'Can I skip the cover page when numbering a PDF?',
    a: 'Yes. You can specify a starting page when using the page-numbering tool. This is useful when a PDF contains a cover page, title page, or other introductory pages that should not display a number.',
  },
  {
    q: 'Can I choose where the PDF page numbers appear?',
    a: 'Yes. You can choose from the available top or bottom positions and left, center, or right alignment options supported by the tool.',
  },
  {
    q: 'Can I add page numbers to only part of a PDF?',
    a: 'Yes, when the start-page and range options supported by the tool allow it, you can control where numbering begins instead of numbering every page from the beginning.',
  },
  {
    q: 'Can I add page numbers to a PDF without Adobe Acrobat?',
    a: 'Yes. You can use the online PDF page numbering tool directly in a modern web browser without installing Adobe Acrobat or another desktop PDF editor.',
  },
  {
    q: 'Can I add page numbers to a PDF on Mac or Windows?',
    a: 'Yes. The browser-based PDF page numbering workflow can be used on supported Mac and Windows devices. Upload the PDF, configure the numbering options, and download the result.',
  },
  {
    q: 'Can I change the font size of PDF page numbers?',
    a: 'Yes, font and size styling options are available when supported by the page-numbering tool.',
  },
  {
    q: 'Is the PDF page numbering tool free?',
    a: 'Yes. FreePDFConvert provides this PDF page numbering workflow free of charge, subject to the tool limits shown on the page.',
  },
];

const RELATED = [
  {
    href: '/add-header-footer',
    title: 'Add Header & Footer to PDF',
    description:
      'Add custom headers and footers to PDF documents online.',
  },
  {
    href: '/pdf-page-counter',
    title: 'PDF Page Counter',
    description:
      'Count the total number of pages in a PDF document.',
  },
  {
    href: '/add-watermark',
    title: 'Add Watermark to PDF',
    description:
      'Add a text or image watermark to your PDF document.',
  },
  {
    href: '/edit-pdf',
    title: 'Edit PDF',
    description:
      'Edit and modify PDF documents online with supported tools.',
  },
];

function JsonLd() {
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
        name: 'Add Page Numbers to PDF',
        item: PAGE_URL,
      },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: 'Add Page Numbers to PDF Online Free',
    description:
      'Add page numbers to PDF files online for free with customizable numbering format, position and starting page options.',
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: 'FreePDFConvert',
    },
    breadcrumb: {
      '@id': `${PAGE_URL}#breadcrumb`,
    },
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Add Page Numbers to PDF',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web Browser',
    url: PAGE_URL,
    description:
      'Online PDF page numbering tool for adding customizable page numbers to PDF documents.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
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

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Add Page Numbers to a PDF',
    description:
      'Add page numbers to a PDF online using the FreePDFConvert page numbering tool.',
    totalTime: 'PT2M',
    step: HOW_TO.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step,
      text: step,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareSchema),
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
          __html: JSON.stringify(howToSchema),
        }}
      />
    </>
  );
}

export default function Page() {
  return (
    <div className="bg-[#FDF0EC]">
      <JsonLd />

      <SiteHeader theme={THEME} />
<PageThemeSync theme={THEME} />
      {/* =========================================================
          TOOL
      ========================================================== */}
      <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
        <ToolConverter
          slug="add-page-numbers"
          toolOptions={['position', 'format', 'start_page']}
          headline="Add Page Numbers to PDF"
          description="Insert page numbers such as Page 1 of 10 with custom positioning and starting-page options."
          icon="Type"
          accept=".pdf"
          multiple={false}
          theme={THEME}
        />
      </section>

      <ToolsGrid
                 heading="Related PDF Tools"
                 currentSlug="add-text-to-pdf"
                 theme={THEME}
               />
<section className="mx-auto w-full max-w-[960px] px-5 pb-12 sm:px-6 sm:pb-14 lg:px-8">
  <article className="prose prose-slate max-w-none prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base prose-li:leading-7">
    <h1
      id="add-page-numbers-heading"
      className="mb-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
      style={{ color: THEME.primary }}
    >
      Add Page Numbers to PDF Online Free
    </h1>

    <p>
      Need to <strong>add page numbers to a PDF</strong>? FreePDFConvert
      lets you number PDF pages online and add customizable page numbers
      to your document. Upload your PDF, choose the numbering format and
      position, and download the numbered PDF when processing is complete.
    </p>

    <p>
      You can <strong>add page numbers to PDF online</strong> without
      installing desktop software. Use page numbering for reports,
      assignments, ebooks, contracts, manuals, invoices, applications,
      presentations, and other multi-page PDF documents.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Number PDF Pages Online
    </h2>

    <p>
      A PDF page numbering tool makes it easy to insert page numbers into
      an existing document. You can choose where the numbers appear and
      use supported numbering formats such as a simple page number or
      <strong> Page X of Y</strong>.
    </p>

    <p>
      Numbering PDF pages can make long documents easier to navigate,
      reference, print, organize, and review.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      How to Add Page Numbers to a PDF
    </h2>

    <ol>
      {HOW_TO.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Add Page Numbers to PDF With Page X of Y
    </h2>

    <p>
      The <strong>Page X of Y</strong> format displays both the current
      page number and the total number of pages. For example, a ten-page
      document can display <strong>Page 1 of 10</strong>,{' '}
      <strong>Page 2 of 10</strong>, and so on.
    </p>

    <p>
      This format is useful for business reports, legal documents,
      manuals, proposals, ebooks, academic papers, and other documents
      where readers need to know their position within the complete PDF.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Add Page Numbers to Specific PDF Pages
    </h2>

    <p>
      Some documents contain a cover page, title page, table of contents,
      or other introductory material that should not display a page
      number. Use the available starting-page option to begin numbering
      where your document content starts.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Choose Where PDF Page Numbers Appear
    </h2>

    <p>
      Position page numbers where they are easiest to read without
      interfering with the document content. Depending on the available
      options, you can place page numbers in the top or bottom area and
      align them to the left, center, or right.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Customize PDF Page Number Style
    </h2>

    <p>
      The available styling options let you adjust the appearance of
      page numbers to match your document. Supported options can include
      font selection and font size, allowing you to create page numbers
      that remain readable while fitting naturally into the page layout.
    </p>
  </article>
</section>

{/* =========================================================
    BENEFITS
========================================================== */}
<section className="mx-auto w-full max-w-[960px] px-5 pb-12 sm:px-6 sm:pb-14 lg:px-8">
  <article className="prose prose-slate max-w-none prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base prose-li:leading-7">
    <h2
      className="mb-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Why Add Page Numbers to a PDF?
    </h2>

    <p>
      Page numbers make longer PDF documents easier to reference and
      navigate. They are especially useful when a document will be
      printed, reviewed by multiple people, or used as a formal report.
    </p>

    <ul>
      <li>Make long PDF documents easier to navigate.</li>
      <li>Help readers reference specific pages.</li>
      <li>Prepare reports and assignments for submission.</li>
      <li>Organize contracts and business documents.</li>
      <li>Number ebook and manual pages.</li>
      <li>Add professional page numbering before printing.</li>
    </ul>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Add Page Numbers to PDF Without Adobe Acrobat
    </h2>

    <p>
      You do not need Adobe Acrobat or another desktop PDF editor for
      basic page numbering. FreePDFConvert provides a browser-based
      workflow for adding page numbers to supported PDF documents.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Add Page Numbers to PDF on Mac, Windows, and Mobile
    </h2>

    <p>
      You can use the PDF page numbering tool from a supported modern web
      browser on Mac, Windows, and compatible mobile devices. Upload the
      PDF, configure the numbering options, and download the finished
      document.
    </p>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Free PDF Page Numbering Tool
    </h2>

    <p>
      FreePDFConvert provides a simple way to{' '}
      <strong>add page numbers to PDF for free</strong>. There is no need
      to manually edit every page. Upload your document, select the
      available numbering settings, and create a numbered PDF.
    </p>
  </article>
</section>

{/* =========================================================
    USE CASES
========================================================== */}
<section className="mx-auto w-full max-w-[960px] px-5 pb-12 sm:px-6 sm:pb-14 lg:px-8">
  <article className="prose prose-slate max-w-none prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base prose-li:leading-7">
    <h2
      className="mb-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      When Should You Number a PDF?
    </h2>

    <p>
      PDF page numbers are useful for many types of documents, including:
    </p>

    <ul>
      <li>Business reports and proposals</li>
      <li>Academic papers and assignments</li>
      <li>Contracts and legal documents</li>
      <li>Books and ebooks</li>
      <li>Instruction manuals</li>
      <li>Invoices and financial reports</li>
      <li>Applications and forms</li>
      <li>Meeting documents and presentations</li>
    </ul>

    <h2
      className="mb-5 mt-10 text-2xl font-bold leading-tight tracking-tight sm:mt-12 sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      PDF Page Numbers vs. Page Counter
    </h2>

    <p>
      A <strong>PDF page counter</strong> tells you how many pages are
      contained in a document. Adding page numbers actually inserts
      visible numbering into the PDF pages so readers can identify and
      reference individual pages.
    </p>
  </article>
</section>

{/* =========================================================
    FAQ
========================================================== */}
<section className="mx-auto w-full max-w-[960px] px-5 pb-12 sm:px-6 sm:pb-14 lg:px-8">
  <article className="prose prose-slate max-w-none prose-p:leading-7 prose-p:text-[15px] sm:prose-p:text-base">
    <h2
      className="mb-6 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
      style={{ color: THEME.primary }}
    >
      Frequently Asked Questions About PDF Page Numbers
    </h2>

    <div className="space-y-8">
      {FAQS.map((faq) => (
        <div key={faq.q}>
          <h3
            className="mb-3 text-xl font-semibold leading-snug tracking-tight"
            style={{ color: THEME.primary }}
          >
            {faq.q}
          </h3>

          <p className="mb-0">{faq.a}</p>
        </div>
      ))}
    </div>
  </article>
</section>

{/* =========================================================
    RELATED TOOLS
========================================================== */}
<section className="mx-auto w-full max-w-[960px] px-5 pb-12 sm:px-6 sm:pb-14 lg:px-8">
  <h2
    className="mb-6 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
    style={{ color: THEME.primary }}
  >
    Related PDF Tools
  </h2>

  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {RELATED.map((tool) => (
      <Link
        key={tool.href}
        href={tool.href}
        className="group rounded-xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-sm"
      >
        <h3
          className="font-semibold leading-snug"
          style={{ color: THEME.primary }}
        >
          {tool.title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          {tool.description}
        </p>
      </Link>
    ))}
  </div>
</section>

      <SiteFooter theme={THEME} />
    </div>
  );
}