import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from "@/components/how-to";
import { Features } from "@/components/Features-home";
import { FAQS, FAQ_pdf_to_pdfa } from "@/components/faq/Faqpdf-to-pda";
import { ToolsGrid } from '@/components/tools-grid';
import { PageThemeSync } from '@/context/theme-context';

export const metadata = {
  title: "PDF to PDF/A Converter Online Free | Convert PDF to PDF/A",
  description:
    "Convert PDF to PDF/A online for free. Use our PDF to PDF/A converter to create archival PDF/A files for long-term document preservation.",
  alternates: {
    canonical: "https://freepdfconvert.io/pdf-to-pdfa",
  },
  openGraph: {
    title: "PDF to PDF/A Converter Online Free",
    description:
      "Convert PDF to PDF/A online for free. Create archival PDF/A files for long-term document preservation.",
    url: "https://freepdfconvert.io/pdf-to-pdfa",
    type: "website",
  },
};

const THEME = {
  primary: '#1E3A8A',
  light: '#EBF0FA'
};

const FORMATS = ["PDF"];

const HOW_TO = [
  "Upload your PDF file to the PDF to PDF/A converter.",
  "Start the conversion to PDF/A format.",
  "Download your converted PDF/A document."
];

const FEATURES = [
  "Convert PDF to PDF/A online",
  "Free PDF to PDF/A conversion",
  "Designed for long-term document preservation",
  "Create archival PDF/A documents"
];



export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <SiteHeader theme={THEME} />

      <main>
        {/* Main converter */}
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <ToolConverter
            slug="pdf-to-pdfa"
            headline="PDF to PDF/A Converter"
            description="Convert PDF to PDF/A online for free. Create archival PDF/A documents for long-term preservation and document archiving."
            icon="FileCheck"
            accept=".pdf"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />
        </section>

     

      

        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
                            <PageThemeSync theme={THEME} />
        
         <ToolsGrid
          heading="Related PDF Tools"
          currentSlug="pdf-to-pdfa"
          theme={THEME}
        />
 
        <Features
          features={FEATURES}
          theme={THEME}
        />
   {/* Search-focused explanatory content */}
       <section className="mx-auto max-w-[960px] px-5 pb-12" aria-labelledby="pdf-to-pdfa-title">
  <article
    className="max-w-none"
    
  >
    <h2
      id="pdf-to-pdfa-title"
      className="mb-4 text-2xl font-bold leading-tight"style={{ color: THEME.primary }}
    >
      Convert PDF to PDF/A Online
    </h2>

    <p className="mb-6 text-base leading-7">
      Convert PDF to PDF/A online with FreePDFConvert. Our
      PDF to PDF/A converter is designed to help you create
      PDF/A documents for long-term preservation and digital
      document archiving.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      How to Convert PDF to PDF/A
    </h2>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight" style={{ color: THEME.primary }}>
      1. Upload your PDF
    </h3>

    <p className="mb-4 text-base leading-7">
      Select the PDF document you want to convert and upload it
      to the converter.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight" style={{ color: THEME.primary }}>
      2. Convert PDF to PDF/A
    </h3>

    <p className="mb-4 text-base leading-7">
      Start the conversion to create a PDF/A version of your
      document.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight" style={{ color: THEME.primary }}>
      3. Download your PDF/A file
    </h3>

    <p className="mb-6 text-base leading-7">
      When the conversion is complete, download the resulting
      PDF/A document.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      What Is PDF/A?
    </h2>

    <p className="mb-6 text-base leading-7">
      PDF/A is an ISO-standardized version of PDF created for
      long-term preservation of electronic documents. PDF/A
      places additional requirements on documents so they can
      remain more self-contained and reproducible over time.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Why Convert PDF to PDF/A?
    </h2>

    <p className="mb-4 text-base leading-7">
      Converting a regular PDF to PDF/A can be useful when a
      document needs to be preserved for long-term storage,
      digital archiving, compliance workflows, or future access.
    </p>

    <ul className="mb-6 list-disc space-y-2 pl-6 text-base leading-7">
      <li>Designed for long-term document preservation</li>
      <li>Useful for digital document archiving</li>
      <li>Helps maintain document reproducibility</li>
      <li>Suitable for archival workflows</li>
    </ul>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      PDF/A Standards
    </h2>

    <p className="mb-6 text-base leading-7">
      PDF/A includes multiple standards and conformance levels.
      The appropriate PDF/A version depends on the requirements
      of your organization, archive, or document workflow.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight" style={{ color: THEME.primary }}>
      PDF/A-1b
    </h3>

    <p className="mb-4 text-base leading-7">
      PDF/A-1b focuses on preserving the visual appearance of
      electronic documents for long-term archival purposes.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight" style={{ color: THEME.primary }}>
      PDF/A-2b
    </h3>

    <p className="mb-4 text-base leading-7">
      PDF/A-2b is based on PDF 1.7 and provides additional
      capabilities compared with PDF/A-1.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight" style={{ color: THEME.primary }}>
      PDF/A-3b
    </h3>

    <p className="mb-6 text-base leading-7">
      PDF/A-3b allows embedded files while maintaining the
      requirements associated with PDF/A archival documents.
    </p>

    <h2 className="mb-4 mt-8 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      PDF to PDF/A Converter Features
    </h2>

    <ul className="list-disc space-y-2 pl-6 text-base leading-7">
      <li>Online PDF to PDF/A conversion</li>
      <li>Free PDF conversion</li>
      <li>Simple browser-based workflow</li>
      <li>Designed for document archiving</li>
    </ul>
  </article>
</section>

        <FAQ_pdf_to_pdfa
          faqs={FAQS}
          theme={THEME}
        />

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}