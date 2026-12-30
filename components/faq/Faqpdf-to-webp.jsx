export const FAQS = [
  {
    q: 'How do I convert a PDF to WEBP?',
    a: 'Upload your PDF file to the PDF to WEBP converter, start the conversion, and download the resulting WEBP images. Each PDF page can be converted into a separate WEBP image.',
  },
  {
    q: 'Can I convert PDF to WEBP online?',
    a: 'Yes. You can convert PDF pages to WEBP directly online without installing a desktop PDF conversion program.',
  },
  {
    q: 'Is this a free PDF to WEBP converter?',
    a: 'Yes. This PDF to WEBP converter is available free to use for converting PDF pages into WEBP images.',
  },
  {
    q: 'Can I convert a multi-page PDF to WEBP?',
    a: 'Yes. Multi-page PDF documents can be converted into separate WEBP images, with each PDF page represented as an image.',
  },
  {
    q: 'Why convert PDF pages to WEBP?',
    a: 'WEBP is a modern image format designed to provide efficient image compression while maintaining good visual quality. Converting PDF pages to WEBP can make them easier to use as web images.',
  },
  {
    q: 'What is the difference between PDF and WEBP?',
    a: 'PDF is a document format commonly used for documents, forms and printable files. WEBP is an image format designed for displaying images on websites and digital interfaces.',
  },
  {
    q: 'Can I convert PDF pages to WEBP images?',
    a: 'Yes. The converter is designed to turn PDF pages into WEBP image files that can be used as regular images.',
  },
  {
    q: 'Do I need to install software to convert PDF to WEBP?',
    a: 'No desktop application is required to use the online PDF to WEBP converter. You can perform the conversion through your web browser.',
  },
  {
    q: 'Can I convert PDF to WEBP for a website?',
    a: 'Yes. WEBP images are commonly used for web content. Converting PDF pages into WEBP can make document pages easier to place into website content, previews and digital interfaces.',
  },
];
export function FAQ_pdf_to_webp({ faqs = FAQS, theme }) {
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