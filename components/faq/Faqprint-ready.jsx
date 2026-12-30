export const FAQS = [
  {
    q: 'What is a print-ready PDF?',
    a: 'A print-ready PDF is a PDF prepared according to the requirements of a printer or print shop. Depending on the job, this can include the correct page size, bleed, color settings, image resolution, fonts, and PDF/X settings.'
  },
  {
    q: 'How do I make a PDF print ready?',
    a: 'Upload your PDF and apply the available print settings. Before sending the file to a printer, check the required page size, bleed, color profile, image resolution, fonts, and PDF standard specified by the print provider.'
  },
  {
    q: 'What color should a print-ready PDF use?',
    a: 'Many commercial printing workflows use CMYK, but the required color profile depends on the printer, paper, and printing process. Always follow the specifications provided by your print shop.'
  },
  {
    q: 'Does a print-ready PDF need bleed?',
    a: 'Bleed is commonly required for designs that extend to the edge of the finished page. The exact bleed amount depends on the printer and type of job, so check the print provider requirements before exporting.'
  },
  {
    q: 'What are crop marks in a PDF?',
    a: 'Crop marks indicate where a printed sheet should be trimmed. They are commonly used for professional printing when the printer requires them.'
  },
  {
    q: 'What resolution should a print-ready PDF have?',
    a: 'For many commercial print jobs, images are prepared around 300 DPI at their final size. The correct resolution can vary by printing process, document type, and viewing distance.'
  },
  {
    q: 'What is PDF/X?',
    a: 'PDF/X is a family of PDF standards designed for reliable print production. Your printer may specify a particular version, such as PDF/X-4, depending on its workflow.'
  },
  {
    q: 'Is the Print Ready PDF tool free?',
    a: 'Yes. You can use the FreePDFConvert online PDF tool without paying for the basic conversion.'
  }
];
export function FAQ_print_ready({ faqs = FAQS, theme }) {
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
          className="mb-8 text-center text-[26px] font-bold text-[#1a1a1a]" style={{ color: primaryColor }}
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
