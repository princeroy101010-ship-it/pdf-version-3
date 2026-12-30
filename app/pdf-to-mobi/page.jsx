import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from "@/components/tools-grid";
import { FAQ_pdf_to_mobi,FAQS } from "@/components/faq/Faqpdf-to-mobi";
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from "@/context/theme-context";


export const metadata = {
  title: "PDF to MOBI Converter – Convert PDF to MOBI Online",
  description:
    "Convert PDF to MOBI online with our easy PDF to MOBI converter. Upload a PDF, convert it to MOBI eBook format, and download your file.",
  alternates: {
    canonical: "/pdf-to-mobi",
  },
  openGraph: {
    title: "PDF to MOBI Converter – Convert PDF to MOBI Online",
    description:
      "Convert PDF files to MOBI eBook format online. Upload your PDF, convert it, and download the MOBI file.",
    type: "website",
    url: "/pdf-to-mobi",
  },
};

const THEME = {
  primary: "#E67E22",
  light: "#FDF5EB",
};

const FORMATS = ["PDF", "MOBI"];

const HOW_TO = [
  "Upload the PDF file you want to convert.",
  "Choose MOBI as the output format and start the conversion.",
  "Download your converted MOBI eBook when the conversion is complete.",
];

const FEATURES = [
  "Simple PDF to MOBI conversion",
  "Works with standard PDF documents",
  "MOBI eBook output",
  "No complicated software installation",
  "Preserves readable text and supported images",
  "Fast browser-based conversion",
];



const RELATED = [
  "mobi-to-pdf",
  "pdf-to-epub",
  "epub-to-pdf",
  "pdf-to-word",
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://freepdfconvert.io/pdf-to-mobi#application",
      name: "PDF to MOBI Converter",
      url: "https://freepdfconvert.io/pdf-to-mobi",
      description:
        "Online PDF to MOBI converter for converting PDF documents into MOBI eBook files.",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://freepdfconvert.io/pdf-to-mobi#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://freepdfconvert.io/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PDF Tools",
          item: "https://freepdfconvert.io/pdf-tools",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "PDF to MOBI",
          item: "https://freepdfconvert.io/pdf-to-mobi",
        },
      ],
    },
    {
      "@type": "HowTo",
      name: "How to convert PDF to MOBI",
      description:
        "Convert a PDF document to MOBI eBook format in three simple steps.",
      step: HOW_TO.map((text, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: `Step ${index + 1}`,
        text,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: {
          "@type": "Answer",
          text: a,
        },
      })),
    },
  ],
};

export default function Page() {
  return (
    <div className="bg-[#FDF0EC]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        {/* HERO + CONVERTER */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="pdf-to-mobi-heading"
        >
          <div className="mb-8 text-center">
            <h1
              id="pdf-to-mobi-heading"
              className="text-3xl font-bold tracking-tight md:text-4xl"style={{ color: THEME.primary }}
            >
              PDF to MOBI Converter
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600">
              Convert PDF to MOBI online and create an eBook file for
              compatible MOBI readers. Upload your PDF, start the conversion,
              and download your MOBI file.
            </p>
          </div>

          <ToolConverter
            slug="pdf-to-mobi"
            headline="Convert PDF to MOBI"
            description="Upload a PDF and convert it to MOBI eBook format."
            icon="FileText"
            accept=".pdf"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

        {/* SUPPORTED FORMATS */}
   

        {/* INTRODUCTION */}
        <section className="mx-auto max-w-[900px] px-5 py-12">
          <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
            Convert PDF to MOBI Online
          </h2>

          <div className="mt-5 space-y-4 text-gray-700 leading-7">
            <p>
              A PDF is designed around a fixed page layout, while MOBI is an
              eBook format intended for digital reading. Converting PDF to MOBI
              can make suitable documents easier to read in applications and
              devices that support MOBI files.
            </p>

            <p>
              With this PDF to MOBI converter, you can upload a PDF document,
              convert it into MOBI format, and download the resulting eBook
              file from your browser.
            </p>
          </div>
        </section>

        {/* HOW TO */}
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
                            <PageThemeSync theme={THEME} />
        
  <ToolsGrid
          heading="Related PDF and eBook Tools"
          currentSlug="pdf-to-mobi"
           theme={THEME}
        />
        {/* EXPLANATION */}
        <section className="mx-auto max-w-[900px] px-5 py-12">
          <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
            How to Convert PDF to MOBI
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <article>
              <h3 className="font-semibold" style={{ color: THEME.primary }}>
                1. Upload your PDF
              </h3>
              <p className="mt-2 text-gray-600 leading-6">
                Select the PDF document you want to convert. The file should
                contain the text and content you want to read as an eBook.
              </p>
            </article>

            <article>
              <h3 className="font-semibold" style={{ color: THEME.primary }}>
                2. Convert PDF to MOBI
              </h3>
              <p className="mt-2 text-gray-600 leading-6">
                Start the conversion process and let the converter create the
                MOBI version of your document.
              </p>
            </article>

            <article>
              <h3 className="font-semibold" style={{ color: THEME.primary }}>
                3. Download the MOBI file
              </h3>
              <p className="mt-2 text-gray-600 leading-6">
                Download the converted MOBI file and open it with compatible
                eBook software or a compatible reading device.
              </p>
            </article>
          </div>
        </section>

        {/* FEATURES */}
        <Features
          features={FEATURES}
          theme={THEME}
        />
 <InternalResourceLinks
  currentSlug="pdf-to-mobi"
theme={THEME}
/>
        {/* FORMATTING CONTENT */}
        <section className="mx-auto max-w-[900px] px-5 py-12">
          <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
            PDF to MOBI Conversion and Formatting
          </h2>

          <div className="mt-5 space-y-4 text-gray-700 leading-7">
            <p>
              PDF and MOBI handle documents differently. PDF preserves a
              fixed visual page layout, whereas MOBI is intended for eBook
              reading and may reflow text depending on the reader.
            </p>

            <p>
              Because of this difference, simple text documents often convert
              more cleanly than PDFs containing complex columns, forms,
              unusual fonts, large tables, or heavily positioned graphics.
            </p>

            <p>
              If your PDF contains important images or complex formatting,
              review the converted MOBI file before publishing or distributing
              it.
            </p>
          </div>
        </section>

        {/* COMPARISON */}
        <section className="mx-auto max-w-[900px] px-5 py-12">
          <h2 className="text-2xl font-bold" style={{ color: THEME.primary }}>
            PDF to MOBI vs PDF to EPUB
          </h2>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th className="border p-3">Format</th>
                  <th className="border p-3">Best suited for</th>
                  <th className="border p-3">Layout</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="border p-3 font-medium">PDF</td>
                  <td className="border p-3">
                    Fixed documents and printing
                  </td>
                  <td className="border p-3">
                    Fixed
                  </td>
                </tr>

                <tr>
                  <td className="border p-3 font-medium">MOBI</td>
                  <td className="border p-3">
                    Compatible eBook readers
                  </td>
                  <td className="border p-3">
                    More flexible/reflowable
                  </td>
                </tr>

                <tr>
                  <td className="border p-3 font-medium">EPUB</td>
                  <td className="border p-3">
                    Modern eBook readers and apps
                  </td>
                  <td className="border p-3">
                    Reflowable
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <FAQ_pdf_to_mobi
          faqs={FAQS}
          theme={THEME}
        />

        {/* RELATED TOOLS */}
      


      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}