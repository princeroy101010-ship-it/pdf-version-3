export const FAQS = [
  {
    q: "What is PDF/A?",
    a: "PDF/A is an ISO-standardized PDF format designed for the long-term preservation and archiving of electronic documents."
  },
  {
    q: "How do I convert PDF to PDF/A?",
    a: "Upload your PDF file to the converter, start the PDF to PDF/A conversion, and download the resulting PDF/A document."
  },
  {
    q: "Is PDF to PDF/A conversion free?",
    a: "Yes. You can use FreePDFConvert to convert PDF files to PDF/A online for free."
  },
  {
    q: "Can I convert PDF to PDF/A online?",
    a: "Yes. The converter works online, so you can convert a PDF to PDF/A without installing desktop conversion software."
  },
  {
    q: "Why convert PDF to PDF/A?",
    a: "PDF/A is designed for long-term preservation and document archiving. It helps documents remain reproducible and accessible over time."
  },
  {
    q: "Does PDF/A look the same as a regular PDF?",
    a: "PDF/A is based on PDF but adds requirements intended for long-term preservation. The visual appearance should remain consistent when the conversion is performed correctly."
  }
];

export function FAQ_pdf_to_pdfa({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;
const primaryColor = theme?.primary || "#D24726";
  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="pdf-to-pdfa-faq"
    >
      <div>
        <h2
          id="pdf-to-pdfa-faq"
          className="mb-8 text-2xl font-bold"style={{ color: primaryColor }}
        >
          Frequently Asked Questions
        </h2>

        <div className="overflow-hidden rounded-xl border border-[#e0e0e0]">
          {list.map((item, i) => (
            <div
              key={i}
              className={[
                'flex flex-col gap-3 px-7 py-6 sm:flex-row sm:gap-8',
                i !== 0 ? 'border-t border-[#e0e0e0]' : '',
              ].join(' ')}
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