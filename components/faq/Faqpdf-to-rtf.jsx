export const FAQS = [
  {
    q: 'How do I convert PDF to RTF?',
    a:
      'Upload your PDF file to the PDF to RTF converter, start the conversion, and then download the converted RTF document.'
  },
  {
    q: 'How can I convert a PDF to RTF?',
    a:
      'You can convert a PDF to RTF online by uploading the PDF file to our converter and selecting the convert option. After processing, download the RTF file.'
  },
  {
    q: 'How do I change PDF to RTF format?',
    a:
      'To change PDF to RTF format, upload the PDF document, convert it with the PDF to RTF converter, and download the resulting RTF file.'
  },
  {
    q: 'Can I convert PDF to RTF online?',
    a:
      'Yes. You can convert PDF files to RTF online without manually recreating the document in a word processor.'
  },
  {
    q: 'Is PDF to RTF conversion free?',
    a:
      'Yes. FreePDFConvert provides a free online PDF to RTF conversion tool.'
  },
  {
    q: 'What is RTF format?',
    a:
      'RTF stands for Rich Text Format. It is a document format designed to store formatted text and can be opened by many word-processing applications.'
  },
  {
    q: 'Will my PDF formatting be preserved when converting to RTF?',
    a:
      'The converter attempts to preserve the available text formatting and document structure during PDF to RTF conversion. Complex PDF layouts may not reproduce exactly.'
  }
];


export function FAQ_pdf_to_rtf({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

  const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="pdf-to-rtf-faq"
    >
      <div>
        <h2
          id="pdf-to-rtf-faq"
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