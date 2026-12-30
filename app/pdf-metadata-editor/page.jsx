import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { FAQ_pdf_metadata_editor,FAQS } from '@/components/faq/Faqpdf-metadata-editor';
import { PageThemeSync } from '@/context/theme-context';

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA',
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload your PDF file',
  'View and edit PDF metadata such as Title, Author, Subject, and Keywords',
  'Remove unwanted metadata if needed',
  'Save and download your updated PDF',
];

const FEATURES = [
  'Edit PDF Title, Author, Subject & Keywords',
  'View PDF metadata before editing',
  'Remove unwanted PDF metadata',
  'Update document properties online',
  'Free PDF metadata editor',
  'Works directly in your browser',
];



const RELATED = [
  'protect-pdf',
  'redact-pdf',
  'pdf-a-converter',
  'pdf-file-size-checker',
];

const FAQ_SCHEMA = FAQS.map(({ q, a }) => ({
  '@type': 'Question',
  name: q,
  acceptedAnswer: {
    '@type': 'Answer',
    text: a,
  },
}));

export const metadata = {
  title: 'PDF Metadata Editor Online — Edit PDF Metadata Free',
  description:
    'Edit PDF metadata online for free. View and change PDF title, author, subject, keywords and other document properties, or remove unwanted metadata.',
  keywords: [
    'pdf metadata editor',
    'metadata editor pdf',
    'pdf metadata editor online',
    'edit pdf metadata',
    'pdf metadata viewer',
    'remove metadata from pdf',
    'online pdf metadata editor',
    'free pdf metadata editor',
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'PDF Metadata Editor Online — Edit PDF Metadata Free',
    description:
      'View, edit, and remove PDF metadata online. Change title, author, subject, keywords, and other supported PDF document properties.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PDF Metadata Editor Online — Edit PDF Metadata Free',
    description:
      'Edit PDF metadata online for free. Change title, author, subject, keywords, and other document properties.',
  },
};

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': '#pdf-metadata-editor',
        name: 'PDF Metadata Editor',
        applicationCategory: 'UtilitiesApplication',
        applicationSubCategory: 'PDF Metadata Editor',
        operatingSystem: 'Web Browser',
        description:
          'Online PDF metadata editor for viewing and editing PDF title, author, subject, keywords, and other supported document properties.',
        browserRequirements: 'Requires a modern web browser with JavaScript enabled.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: [
          'Edit PDF metadata',
          'View PDF metadata',
          'Edit PDF title',
          'Edit PDF author',
          'Edit PDF subject',
          'Edit PDF keywords',
          'Remove unwanted PDF metadata',
        ],
      },

      {
        '@type': 'HowTo',
        '@id': '#how-to-edit-pdf-metadata',
        name: 'How to edit PDF metadata',
        description:
          'Learn how to view and edit PDF metadata online using the PDF Metadata Editor.',
        step: HOW_TO.map((text, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: text,
          text,
        })),
      },

      {
        '@type': 'FAQPage',
        '@id': '#pdf-metadata-editor-faq',
        mainEntity: FAQ_SCHEMA,
      },
    ],
  };

  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary SEO section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-metadata-editor-heading"
        >
          <ToolConverter
            slug="pdf-metadata-editor"
            toolOptions={['title', 'author', 'subject', 'keywords']}
            headline="PDF Metadata Editor"
            description="Edit PDF metadata online. View and change the title, author, subject, keywords, and other supported document properties."
            icon="Wrench"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

              <PageThemeSync theme={THEME} />
    

        <HowTo steps={HOW_TO} theme={THEME} />
    <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="pdf-metadata-editor"
          theme={THEME}
        />
        <Features features={FEATURES} theme={THEME} />
{/* Supporting keyword-focused content */}
<section className="mx-auto max-w-[960px] px-5 pb-10">
  <div className="prose prose-slate max-w-none">

    <h1
      id="pdf-metadata-editor-heading"
      className="text-3xl font-semibold leading-tight text-slate-900" style={{ color: THEME.primary }}
    >
      PDF Metadata Editor Online
    </h1>

    <p className="mt-4 text-base leading-7 text-slate-700">
      Use this <strong>PDF metadata editor</strong> to view and edit
      PDF document properties online. You can update the PDF title,
      author, subject, and keywords, then download the updated file.
    </p>

    <p className="mt-4 text-base leading-7 text-slate-700">
      If you need to <strong>edit PDF metadata</strong>, inspect
      document information, or remove unwanted metadata, this online
      PDF metadata tool provides a simple way to manage supported
      metadata fields without installing desktop software.
    </p>

    <h2 className="mt-8 text-2xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      What Can You Edit in a PDF?
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      Depending on the metadata contained in your document, you can
      update common PDF properties such as:
    </p>

    <ul className="mt-4 space-y-2 pl-6 text-base leading-7 text-slate-700">
      <li>PDF title</li>
      <li>PDF author</li>
      <li>PDF subject</li>
      <li>PDF keywords</li>
      <li>Creator and other supported document properties</li>
    </ul>

    <h2 className="mt-8 text-2xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      PDF Metadata Editor Online
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      An online <strong>PDF metadata editor</strong> is useful when you
      need to update document information quickly. Upload your PDF,
      inspect its available metadata, make your changes, and download
      the updated document.
    </p>

    <h2 className="mt-8 text-2xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      PDF Metadata Viewer and Editor
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      Before changing a document, you can use the tool as a{" "}
      <strong>PDF metadata viewer</strong> to inspect available
      document properties. This can help you identify outdated titles,
      authors, subjects, or keywords before publishing or sharing a
      PDF.
    </p>

    <h2 className="mt-8 text-2xl font-semibold text-slate-900" style={{ color: THEME.primary }}>
      How to Remove Metadata from a PDF
    </h2>

    <p className="mt-4 text-base leading-7 text-slate-700">
      If your workflow includes removing unwanted PDF metadata, upload
      the document and use the available metadata controls to clear
      supported fields. Always review the resulting PDF before
      publishing or sharing it.
    </p>

  </div>
</section>
        <FAQ_pdf_metadata_editor faqs={FAQS} theme={THEME} />

    

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}