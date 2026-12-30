export const FAQS = [
  {
    q: 'How do I convert HTML to PDF?',
    a: 'Upload your HTML or HTM file to the HTML to PDF converter, start the conversion, and download the resulting PDF document.',
  },
  {
    q: 'How do I convert an HTML file to PDF?',
    a: 'Choose an HTML or HTM file from your device and upload it to the converter. The tool processes the HTML document and creates a PDF version for download.',
  },
  {
    q: 'Can I convert an HTML document to PDF format?',
    a: 'Yes. This HTML to PDF converter is designed to convert HTML and HTM documents into PDF format.',
  },
  {
    q: 'Does HTML to PDF preserve CSS styling?',
    a: 'The converter is designed to preserve supported HTML and CSS styling when creating the PDF output. Rendering can vary depending on the HTML and CSS used in the source file.',
  },
  {
    q: 'Can I convert an HTM file to PDF?',
    a: 'Yes. HTM files use the same HTML document format and are supported by this HTML to PDF converter.',
  },
  {
    q: 'Is HTML to PDF free?',
    a: 'Yes. You can use this online HTML to PDF conversion tool for free.',
  },
  {
    q: 'How do I change HTML to PDF?',
    a: 'To change HTML to PDF, upload your HTML or HTM document, run the conversion, and download the generated PDF file.',
  },
  {
    q: 'How do I save an HTML file as a PDF?',
    a: 'Upload the HTML file to this converter and convert it to PDF. The resulting PDF can then be saved to your device.',
  },
];

export function FAQ_html_to_pdf({ faqs = FAQS, theme }) {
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