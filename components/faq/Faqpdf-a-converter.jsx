





export const FAQS = [
  {
    q: 'What is a PDF/A converter?',
    a: 'A PDF/A converter converts a standard PDF document into the PDF/A archival format. PDF/A is designed for long-term preservation of electronic documents and restricts features that can make future rendering unreliable.',
  },
  {
    q: 'How do I convert PDF to PDF/A?',
    a: 'Upload your PDF file, select the required PDF/A conformance level, and start the conversion. After processing, download the converted PDF/A document.',
  },
  {
    q: 'What is the difference between PDF and PDF/A?',
    a: 'PDF is a general-purpose document format, while PDF/A is intended for long-term digital preservation. PDF/A places additional requirements on elements such as fonts, metadata, and external dependencies.',
  },
  {
    q: 'Which PDF/A standard should I choose?',
    a: 'PDF/A-1b is commonly used for basic visual preservation. PDF/A-2b provides a newer archival specification with broader PDF feature support. Choose the conformance level required by your organization or archive.',
  },
  {
    q: 'Can I convert PDF to PDF/A online for free?',
    a: 'Yes. You can use this online PDF/A converter to convert supported PDF files without installing desktop software.',
  },
  {
    q: 'Can I use this as a free PDF to PDF/A converter?',
    a: 'Yes. The tool is designed to provide free online PDF to PDF/A conversion for supported documents.',
  },
];

export function FAQ_pda_converter({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="jpg-to-pdf-faq"
    >
      <div>
        <h2
          id="jpg-to-pdf-faq"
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