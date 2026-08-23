// components/Faqdata.jsx

export const FAQS = [
  {
    q: 'How to convert PDF to ZIP file?',
    a: 'To convert PDF to ZIP, upload one or more PDF files to the tool, create the ZIP archive, and download the resulting .zip file. The original PDF documents remain inside the archive.',
  },
  {
    q: 'How to convert a PDF to ZIP?',
    a: 'Upload your PDF file, start the PDF to ZIP conversion, and download the generated ZIP archive. You can also select multiple PDFs when you want to bundle them into one ZIP file.',
  },
  {
    q: 'How to zip a PDF file?',
    a: 'Select your PDF file with the PDF to ZIP tool and create the ZIP archive. The PDF is packaged inside a standard .zip file that you can download and share.',
  },
  {
    q: 'Can I convert multiple PDFs to one ZIP file?',
    a: 'Yes. You can select multiple PDF documents and package them together into a single ZIP archive, making it easier to send, download, or store several PDFs at once.',
  },
  {
    q: 'Is PDF to ZIP free?',
    a: 'Yes. This PDF to ZIP converter is available online for free, so you can create a ZIP archive from your PDF files without installing PDF compression software.',
  },
  {
    q: 'Does converting PDF to ZIP reduce PDF quality?',
    a: 'No. ZIP uses lossless compression, so the PDF files inside the archive are not changed by the ZIP process. Extracting the archive gives you the original PDF files.',
  },
  {
    q: 'Does PDF to ZIP actually reduce the size of a PDF?',
    a: 'Not necessarily. ZIP can reduce the overall archive size, but many PDF files already contain compressed images and other data. If your goal is specifically to make a PDF smaller, use a dedicated PDF compression tool.',
  },
];



export function FAQ_pdf_to_zip({ faqs = FAQS, theme }) {
  const list = faqs?.length ? faqs : HOME_FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="py-16 sm:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-[960px] px-5 bg-white">
        <h2
          id="faq-heading"
          className="mb-8 text-center text-[26px] font-bold text-[#1a1a1a]"style={{ color: primaryColor }}
        >
          Frequently asked questions
        </h2>

        <div className="overflow-hidden rounded-xl border border-[#e0e0e0]">
          {list.map((item, i) => (
            <div
              key={i}
              className={[
                "flex flex-col gap-3 px-7 py-6 sm:flex-row sm:gap-8",
                i !== 0 ? "border-t border-[#e0e0e0]" : "",
              ].join(" ")}
            >
              <div className="shrink-0 sm:w-[35%]">
                <p className="text-[14px] font-bold leading-snug text-[#1a1a1a]" style={{ color: primaryColor }}>
                  {item.q}
                </p>
              </div>

              <div className="flex-1">
                <p className="text-[14px] leading-[1.7] text-[#444]">
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}