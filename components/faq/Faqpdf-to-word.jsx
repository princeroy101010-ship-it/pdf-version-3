// components/Faqdata.jsx

export const FAQS = [
  {
    q: "How do I convert a PDF to Word?",
    a: "Upload your PDF file to the PDF to Word converter, start the conversion, and download the resulting editable Word document. The process works online without requiring desktop software.",
  },
  {
    q: "Can I convert PDF to Word for free?",
    a: "Yes. FreePDFConvert provides a free online PDF to Word converter for turning PDF files into editable Word documents without requiring a paid desktop PDF application.",
  },
  {
    q: "Can I convert a PDF to DOCX?",
    a: "Yes. The PDF to Word converter can convert supported PDF files into editable DOCX documents that you can open and edit in Microsoft Word.",
  },
  {
    q: "Can I convert a scanned PDF to Word?",
    a: "Yes. Scanned PDFs can be processed with OCR technology to recognize text contained in scanned pages and create an editable Word document.",
  },
  {
    q: "Will the formatting be preserved when converting PDF to Word?",
    a: "The converter is designed to retain the original document structure, including text, tables and formatting, as closely as possible during PDF to Word conversion.",
  },
  {
    q: "Do I need Microsoft Word to convert a PDF?",
    a: "No. You can convert a PDF to Word directly in your web browser. Microsoft Word or another compatible document editor is only needed if you want to edit the resulting Word file.",
  },
  {
    q: "Do I need to install software to convert PDF to Word?",
    a: "No. FreePDFConvert works online in your browser, so you can convert PDF files to Word without installing desktop conversion software.",
  },
  {
    q: "Can I convert PDF to Word on my phone?",
    a: "Yes. FreePDFConvert works in modern mobile browsers, allowing you to convert PDF files to editable Word documents on supported phones and tablets.",
  },
];


export function FAQ_pdf_to_word({ faqs = FAQS, theme }) {
  const list = faqs?.length ? faqs : HOME_FAQS;
  const primaryColor = theme?.primary || "#D24726";


  return (
    <section
      className="py-16 sm:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-[960px] px-5">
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