export 
const FAQS = [
  {
    q: "How to convert a PDF to TXT?",
    a: "To convert a PDF to TXT, upload your PDF file to the converter above, click Convert to TXT, and download the resulting TXT file when the conversion is complete.",
  },
  {
    q: "How to convert PDF to TXT format?",
    a: "Upload the PDF document you want to convert, start the PDF to TXT conversion, and download the TXT file. The resulting file uses the plain text TXT format.",
  },
  {
    q: "How to change PDF to TXT?",
    a: "You can change a PDF to TXT online by uploading the PDF to the converter above and selecting the Convert to TXT option. After processing, download the converted TXT file.",
  },
  {
    q: "How to convert a PDF to TXT file?",
    a: "Upload your PDF file, click the conversion button, and download the generated TXT file. The process is designed to turn PDF text content into a plain text document.",
  },
  {
    q: "Can you convert a PDF to TXT file?",
    a: "Yes. You can convert a PDF to a TXT file online by uploading the PDF to the converter above and downloading the resulting text file.",
  },
  {
    q: "Is PDF to TXT free?",
    a: "Yes. FreePDFConvert provides online PDF to TXT conversion without requiring you to install desktop software.",
  },
];





export function FAQ_pdf_to_txt({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

  const primaryColor = theme?.primary || "#D24726";
  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="pdf-to-txt-faq"
    >
      <div>
        <h2
          id="pdf-to-txt-faq"
          className="mb-8 text-2xl font-bold" style={{ color: primaryColor }}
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
