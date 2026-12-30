import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolsGrid } from "@/components/tools-grid";
import { HowTo } from "@/components/how-to";
import { Features } from "@/components/Features-home";
import { FAQS, FAQ_pdf_converter } from "@/components/faq/Faqpdfconverter";
import { ToolConverter } from "@/components/tool-converter/client";
import { PageThemeSync } from "@/context/theme-context";

const SITE_URL = "https://freepdfconvert.io";
const PAGE_URL = `${SITE_URL}/pdf-converter`;

const THEME = {
  primary: "#1E3A8A",
  light: "#EBF0FA",
};

const FORMATS = [
  "PDF",
  "DOC",
  "DOCX",
  "XLS",
  "XLSX",
  "PPT",
  "PPTX",
  "JPG",
  "JPEG",
  "PNG",
  "GIF",
  "BMP",
  "TIFF",
  "TXT",
  "RTF",
  "HTML",
];

const HOW_TO = [
  "Choose the file or files you want to convert.",
  "Upload your document, image, spreadsheet, presentation, or text file.",
  "Select the PDF conversion you need and start the conversion.",
  "Download your converted PDF when processing is complete.",
];

const FEATURES = [
  "Free PDF conversion online",
  "Supports popular document and image formats",
  "Convert files without installing desktop software",
  "Fast browser-based PDF conversion",
  "Simple drag-and-drop workflow",
  "Works on desktop, tablet, and mobile devices",
  "Supports DOC, DOCX, XLS, XLSX, PPT, PPTX and image files",
  "Secure file processing",
];



const RELATED_TOOLS = [
  "word-to-pdf",
  "excel-to-pdf",
  "jpg-to-pdf",
  "png-to-pdf",
  "ppt-to-pdf",
  "pdf-to-word",
  "pdf-to-excel",
];

const SOFTWARE_APPLICATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${PAGE_URL}#webapp`,
  name: "FreePDFConvert — Best Free PDF Converter",
  url: PAGE_URL,
  description:
    "Free online PDF converter for converting supported documents, spreadsheets, presentations, images, and text files to PDF.",
  applicationCategory: "UtilitiesApplication",
  applicationSubCategory: "PDF Converter",
  operatingSystem: "Windows, macOS, Linux, Android, iOS",
  browserRequirements: "Requires a modern web browser",
  isAccessibleForFree: true,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  provider: {
    "@type": "Organization",
    name: "FreePDFConvert",
    url: SITE_URL,
  },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "PDF Converter",
      item: PAGE_URL,
    },
  ],
};

const HOWTO_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": `${PAGE_URL}#howto`,
  name: "How to convert a file to PDF online",
  description:
    "Convert a supported document, spreadsheet, presentation, image, or text file to PDF online with FreePDFConvert.",
  totalTime: "PT2M",
  step: HOW_TO.map((step, index) => ({
    "@type": "HowToStep",
    position: index + 1,
    name: step,
  })),
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${PAGE_URL}#faq`,
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export const metadata = {
  title: "Best Free PDF Converter Online | FreePDFConvert",
  description:
    "Use the best free PDF converter online to convert Word, Excel, PowerPoint, JPG, PNG and other supported files to PDF quickly and easily.",
  keywords: [
    "best free pdf converter",
    "free pdf converter",
    "online pdf converter",
    "free pdf converter online",
    "best free pdf converter software",
    "free pdf converter for iphone",
    "pdf converter free",
    "convert files to pdf",
    "convert document to pdf",
    "convert image to pdf",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Best Free PDF Converter Online | FreePDFConvert",
    description:
      "Convert Word, Excel, PowerPoint, images and other supported files to PDF online for free with FreePDFConvert.",
    url: PAGE_URL,
    siteName: "FreePDFConvert",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Best Free PDF Converter Online | FreePDFConvert",
    description:
      "Convert supported documents, spreadsheets, presentations and images to PDF online for free.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SOFTWARE_APPLICATION_SCHEMA),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(BREADCRUMB_SCHEMA),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(HOWTO_SCHEMA),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_SCHEMA),
        }}
      />

      <div className="bg-[#FDF0EC]">
        <SiteHeader theme={THEME} />

        {/* HERO + MAIN CONVERTER */}
        <main>
          <section className="mx-auto max-w-[1100px] px-5 pt-10 pb-12">
            <div className="mx-auto max-w-[850px] text-center">
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl" style={{ color: THEME.primary }}>
                Best Free PDF Converter
              </h1>

              <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
                Convert Word, Excel, PowerPoint, JPG, PNG, and other supported
                files to PDF online for free. Fast, simple, and easy to use
                from your browser.
              </p>
            </div>

            <div className="mt-8">
              <ToolConverter
                slug="pdf-converter"
                toolOptions={["conversion"]}
                headline="Convert Files to PDF Online"
                description="Use our free PDF converter to convert supported documents, spreadsheets, presentations, images, and text files to PDF."
                icon="FileDown"
                accept=".docx,.doc,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.bmp,.tiff,.txt,.rtf,.html,.htm"
                multiple={false}
                formats={FORMATS}
                theme={THEME}
              />
            </div>
          </section>

          {/* INTRODUCTION */}


          <HowTo steps={HOW_TO} theme={THEME} />
          <PageThemeSync theme={THEME} />

   <ToolsGrid
            heading="Popular PDF Tools"
            currentSlug="pdf-converter"
            theme={THEME}
          />
          <Features features={FEATURES} theme={THEME} />


       <section className="mx-auto max-w-[960px] px-5 pb-12">
  <div
    className="max-w-none"
   
  >
    <h2 className="mb-4 text-2xl font-bold leading-tight"  style={{ color: THEME.primary }}>
      Best Free PDF Converter Online
    </h2>

    <p className="mb-6 text-base leading-7">
      Looking for the best free PDF converter? FreePDFConvert makes
      it easy to convert supported files to PDF directly in your web
      browser. You can convert documents, spreadsheets,
      presentations, images, and text files without needing
      traditional PDF converter software.
    </p>

    <p className="text-base leading-7">
      Whether you need to convert a Word document to PDF, save an
      Excel spreadsheet as PDF, turn a PowerPoint presentation into
      PDF, or convert JPG and PNG images to PDF, this online PDF
      converter provides a simple workflow from upload to download.
    </p>
  </div>
</section>
          

          {/* CONVERSION TYPES */}
       <section className="mx-auto max-w-[960px] px-5 py-12">
  <div
    className="max-w-none"
   
  >
    <h2 className="mb-4 text-2xl font-bold leading-tight"  style={{ color: THEME.primary }}>
      Convert Different File Types to PDF
    </h2>

    <p className="mb-6 text-base leading-7">
      FreePDFConvert supports several popular file formats, making it
      useful for everyday document and image conversion.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight"  style={{ color: THEME.primary }}>
      Word to PDF
    </h3>

    <p className="mb-4 text-base leading-7">
      Convert DOC and DOCX documents to PDF while keeping your
      workflow simple and browser-based.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight"  style={{ color: THEME.primary }}>
      Excel to PDF
    </h3>

    <p className="mb-4 text-base leading-7">
      Convert XLS and XLSX spreadsheets to PDF when you need a
      shareable document format.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight"  style={{ color: THEME.primary }}>
      PowerPoint to PDF
    </h3>

    <p className="mb-4 text-base leading-7">
      Convert PPT and PPTX presentations to PDF for easier sharing
      and viewing.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight"  style={{ color: THEME.primary }}>
      JPG and PNG to PDF
    </h3>

    <p className="mb-4 text-base leading-7">
      Turn supported JPG, JPEG, PNG, GIF, BMP, and TIFF images into
      PDF files online.
    </p>

    <h3 className="mb-2 mt-6 text-xl font-semibold leading-tight"  style={{ color: THEME.primary }}>
      Other Supported Formats
    </h3>

    <p className="text-base leading-7">
      You can also convert supported TXT, RTF, and HTML files to PDF.
      Available formats may vary by conversion type.
    </p>
  </div>
</section>

          {/* MOBILE / IPHONE INTENT */}
     <section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="max-w-none">
    <h2 className="mb-4 text-2xl font-bold leading-tight"  style={{ color: THEME.primary }}>
      Free PDF Converter for iPhone and Mobile
    </h2>

    <p className="mb-6 text-base leading-7">
      Need a free PDF converter on your iPhone? FreePDFConvert works
      through a modern mobile web browser, allowing you to convert
      supported files without installing traditional desktop PDF
      converter software.
    </p>

    <p className="text-base leading-7">
      Open the converter, choose a supported file, start the
      conversion, and download the resulting PDF when it is ready.
    </p>
  </div>
</section>
          {/* WHY USE THIS CONVERTER */}
<section className="mx-auto max-w-[960px] px-5 py-12">
  <div className="max-w-none">
    <h2 className="mb-4 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Why Use FreePDFConvert?
    </h2>

    <p className="mb-6 text-base leading-7">
      A good online PDF converter should be simple, accessible, and
      support the file formats people use every day. FreePDFConvert
      is built around a straightforward upload, conversion, and
      download workflow.
    </p>

    <ul className="list-disc space-y-2 pl-6 text-base leading-7">
      <li>Convert supported files online.</li>
      <li>No traditional desktop PDF converter installation.</li>
      <li>Works across modern desktop and mobile browsers.</li>
      <li>Supports common office and image formats.</li>
      <li>Simple interface for quick PDF conversion.</li>
      <li>Free online conversion for supported files.</li>
    </ul>
  </div>
</section>

          {/* SOFTWARE VS ONLINE */}
       <section className="mx-auto max-w-[960px] px-5 pb-12">
  <div className="max-w-none">
    <h2 className="mb-4 text-2xl font-bold leading-tight" style={{ color: THEME.primary }}>
      Online PDF Converter vs PDF Converter Software
    </h2>

    <p className="mb-6 text-base leading-7">
      Traditional PDF converter software usually needs to be
      downloaded and installed before you can convert files. An
      online PDF converter works directly through your browser,
      which can be more convenient when you only need to convert a
      file quickly.
    </p>

    <p className="text-base leading-7">
      FreePDFConvert is designed for users who want a simple online
      way to convert supported files to PDF without installing
      desktop conversion software.
    </p>
  </div>
</section>
          <FAQ_pdf_converter faqs={FAQS} theme={THEME} />



        </main>

        <SiteFooter theme={THEME}/>
      </div>
    </>
  );
}