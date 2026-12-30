export const FAQS = [
  {
    q: 'How do I convert PDF to HTML?',
    a: 'Upload your PDF file to the PDF to HTML converter, start the conversion, and download the resulting HTML file or HTML package.',
  },
  {
    q: 'Can I convert a PDF to HTML online?',
    a: 'Yes. You can convert PDF documents to HTML online without installing desktop conversion software.',
  },
  {
    q: 'How do I change a PDF to HTML?',
    a: 'Use the PDF to HTML converter above. Upload the PDF, convert it to HTML, and download the generated HTML output.',
  },
  {
    q: 'Can I convert a PDF file to HTML for a website?',
    a: 'Yes. Converting PDF to HTML can make document content easier to edit, publish, and reuse on a web page.',
  },
  {
    q: 'Does PDF to HTML preserve images and links?',
    a: 'The converter is designed to preserve available document content such as text, images, and hyperlinks in the generated HTML output.',
  },
  {
    q: 'Is PDF to HTML free?',
    a: 'Yes. This PDF to HTML converter is available online for free.',
  },
];


export function FAQ_pdf_to_html({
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