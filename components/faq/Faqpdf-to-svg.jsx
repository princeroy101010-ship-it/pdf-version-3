export const FAQS = [
  {
    q: 'How to convert PDF to SVG?',
    a: 'Upload your PDF to the PDF to SVG converter, start the conversion, and download the resulting SVG file. The converted SVG can be used in compatible design, editing and web applications.',
  },
  {
    q: 'How to convert a PDF to SVG?',
    a: 'To convert a PDF to SVG, upload the PDF file to the converter, click Convert to SVG, and download the generated SVG file. The process is handled online without requiring desktop conversion software.',
  },
  {
    q: 'Can I convert a PDF to SVG?',
    a: 'Yes. You can convert a PDF document to SVG online by uploading the PDF and downloading the resulting SVG vector graphic.',
  },
  {
    q: 'Can you convert PDF to SVG for free?',
    a: 'Yes. You can use this PDF to SVG converter to convert PDF files to SVG online for free.',
  },
  {
    q: 'Is PDF to SVG free?',
    a: 'Yes. PDF to SVG conversion is available online for free with this converter.',
  },
  {
    q: 'What is the difference between PDF and SVG?',
    a: 'PDF is a document format designed for reliable document presentation and printing, while SVG is a scalable vector graphics format commonly used for vector artwork, illustrations, icons and web graphics.',
  },
  {
    q: 'Can I convert PDF to SVG for Cricut?',
    a: 'PDF files can be converted to SVG for workflows that accept SVG graphics, including some Cricut design workflows. After conversion, inspect the SVG in your design software before cutting to make sure paths, text and shapes are arranged as expected.',
  },
  {
    q: 'Does converting PDF to SVG preserve quality?',
    a: 'SVG is a scalable vector format, so vector artwork can remain sharp when resized. The exact result depends on how the original PDF was created and whether its content consists of vector graphics, text, or raster images.',
  },
];



export function FAQ_pdf_to_svg({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="pdf-to-tiff-faq"
    >
      <div>
        <h2
          id="pdf-to-tiff-faq"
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