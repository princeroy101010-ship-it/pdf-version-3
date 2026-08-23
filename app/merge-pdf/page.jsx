import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from "@/components/how-to";
import { Features } from "@/components/Features-home";
import { FAQS, FAQ_merge_pdf } from "@/components/faq/Faqmerge-pdf";
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

export const metadata = {
  title: 'Merge PDF Files Online Free | PDF Merger - FreePDFConvert',
  description:
    'Merge PDF files online for free. Combine multiple PDFs into one document, reorder files, and download your merged PDF quickly.',
  keywords: [
    'merge pdf',
    'merge pdf files',
    'pdf merger',
    'pdf merge',
    'merge pdf online',
    'merge pdf free',
    'merge pdf online free',
    'combine pdf files',
    'combine pdfs',
    'merge multiple pdfs',
    'merge pdf into one',
    'combine pdf files into one',
    'how to merge pdf files',
    'how to merge pdf files into one'
  ],
  alternates: {
    canonical: 'https://freepdfconvert.io/merge-pdf'
  },
  openGraph: {
    title: 'Merge PDF Files Online Free | PDF Merger',
    description:
      'Combine multiple PDF files into one document online for free. Reorder your PDFs and download the merged file.',
    url: 'https://freepdfconvert.io/merge-pdf',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Merge PDF Files Online Free | PDF Merger',
    description:
      'Combine multiple PDF files into one document online for free.'
  }
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA'
};

const FORMATS = ['PDF'];

const HOW_TO = [
  'Upload two or more PDF files to the PDF merger.',
  'Arrange your PDF files in the order you want them combined.',
  'Click Merge PDF to combine the files into one PDF document.',
  'Download your newly merged PDF file.'
];

const FEATURES = [
  'Combine multiple PDF files into one document',
  'Reorder PDF files before merging',
  'Fast online PDF merging',
  'Keeps your original PDF files unchanged',
  'Works directly in your web browser',
  'Simple PDF merger with no complicated setup'
];



export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      {/* Main PDF merger */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="merge-pdf-heading"
        >
          <ToolConverter
            slug="merge-pdf"
            headline="Merge PDF Files Online Free"
            description="Combine multiple PDF files into one document. Upload your PDFs, arrange them in the order you want, and download the merged PDF."
            icon="Layers"
            accept=".pdf,application/pdf"
            multiple={true}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

   
     

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
 <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="merge-pdf"
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
        <Features
          features={FEATURES}
          theme={THEME}
        />
{/* Search-focused introductory content */}
<section className="mx-auto max-w-[900px] px-5 pb-12">
  <div className="max-w-none">
    <h1
      id="merge-pdf-heading"
      className="mb-6 text-3xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Merge PDF Files Online Free
    </h1>

    <p className="mb-6 text-base leading-7 text-gray-600">
      Need to combine PDF files into one document? Use our free online
      PDF merger to merge multiple PDFs quickly and easily. Upload
      your PDF files, arrange them in the order you want, and create
      one combined PDF document.
    </p>

    <p className="mb-6 text-base leading-7 text-gray-600">
      FreePDFConvert makes it simple to merge PDF files online without
      complicated software. Whether you need to combine two PDFs or
      merge several documents into one, the PDF merger is designed for
      a quick and straightforward workflow.
    </p>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Combine Multiple PDF Files Into One
    </h2>

    <p className="mb-6 text-base leading-7 text-gray-600">
      A PDF merger lets you join multiple PDF documents into a single
      file. This can be useful when you need to combine reports,
      invoices, applications, assignments, scanned documents,
      contracts, or other files that belong together.
    </p>

    <p className="mb-6 text-base leading-7 text-gray-600">
      Instead of keeping several separate PDFs, you can merge them
      into one organized document and download the finished PDF.
    </p>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      How to Merge PDF Files Into One PDF
    </h2>

    <ol className="mb-6 list-decimal space-y-2 pl-6 text-base leading-7 text-gray-600">
      <li>
        <strong>Upload your PDF files.</strong> Select the PDFs you
        want to combine.
      </li>

      <li>
        <strong>Arrange the files.</strong> Put the PDF files in the
        order you want them to appear.
      </li>

      <li>
        <strong>Merge the PDFs.</strong> Start the PDF merging process
        to create one combined document.
      </li>

      <li>
        <strong>Download the result.</strong> Save the newly merged
        PDF to your device.
      </li>
    </ol>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Why Use an Online PDF Merger?
    </h2>

    <ul className="mb-6 list-disc space-y-2 pl-6 text-base leading-7 text-gray-600">
      <li>Combine multiple PDF files into one document.</li>
      <li>Arrange files before creating the final PDF.</li>
      <li>Merge PDFs directly from your web browser.</li>
      <li>
        Create a single document that is easier to share and store.
      </li>
      <li>Keep your original PDF files unchanged.</li>
    </ul>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Merge PDFs Online for Different Tasks
    </h2>

    <p className="mb-6 text-base leading-7 text-gray-600">
      You can use a PDF merger whenever several PDF documents need to
      become one file. Common examples include combining invoices,
      joining application documents, assembling reports, merging
      study materials, organizing scanned paperwork, or creating one
      complete document from several PDF files.
    </p>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      PDF Merger vs. Combining PDF Files Manually
    </h2>

    <p className="mb-6 text-base leading-7 text-gray-600">
      A dedicated PDF merger provides a simpler workflow than manually
      recreating documents. Instead of copying content between files,
      you can upload the PDFs, arrange their order, merge them, and
      download one finished PDF document.
    </p>

    <h2
      className="mb-4 mt-10 text-2xl font-bold tracking-tight"
      style={{ color: THEME.primary }}
    >
      Frequently Asked Questions About Merging PDFs
    </h2>
  </div>
</section>
        <FAQ_merge_pdf
          faqs={FAQS}
          theme={THEME}
        />

       

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}