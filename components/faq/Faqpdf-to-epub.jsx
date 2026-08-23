export const FAQS = [
  {
    q: 'How do I convert PDF to EPUB?',
    a: 'Upload your PDF file to the converter, start the PDF to EPUB conversion, and download the resulting EPUB eBook when the conversion is complete.',
  },
  {
    q: 'Can I convert a PDF to EPUB for free?',
    a: 'Yes. You can use this PDF to EPUB converter to convert supported PDF files to EPUB without registration.',
  },
  {
    q: 'How do I change PDF to EPUB format?',
    a: 'Upload your PDF document, choose EPUB as the output format, start the conversion, and download the resulting EPUB file.',
  },
  {
    q: 'Can you convert PDF to EPUB on a phone?',
    a: 'Yes. The converter can be used from a modern mobile browser, so you can convert supported PDF files to EPUB from a phone or tablet.',
  },
  {
    q: 'What is the difference between PDF and EPUB?',
    a: 'PDF pages generally preserve a fixed page layout, while EPUB is designed for reflowable reading. EPUB can adapt text and layout to different screen sizes and reading devices.',
  },
  {
    q: 'Will my PDF images be included in the EPUB?',
    a: 'Supported images in the PDF can be included in the converted EPUB. The exact result depends on the structure and contents of the original PDF.',
  },
  {
    q: 'Can I convert a PDF book to EPUB?',
    a: 'Yes. The converter is designed for supported PDF books and documents and can create an EPUB eBook for compatible reading apps and devices.',
  },
];


export function FAQ_pdf_to_epub({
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