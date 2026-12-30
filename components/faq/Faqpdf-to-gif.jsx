export const FAQS = [
  {
    q: 'How do I convert PDF to GIF?',
    a: 'Upload your PDF to the PDF to GIF converter, choose the pages and conversion settings you need, then start the conversion. Your PDF pages can be converted into GIF image files for download.',
  },
  {
    q: 'Can I convert PDF to an animated GIF?',
    a: 'Yes. When multiple PDF pages are combined as frames, they can be turned into an animated GIF. This is useful for presentations, page previews, demonstrations, and simple animations.',
  },
  {
    q: 'Is PDF to GIF conversion free?',
    a: 'Yes. You can use this online PDF to GIF converter without installing desktop conversion software.',
  },
  {
    q: 'Can I convert PDF to GIF online?',
    a: 'Yes. This PDF to GIF converter works online in a modern web browser, so you can convert PDF pages without installing a separate PDF-to-GIF application.',
  },
  {
    q: 'What is the PDF to GIF format?',
    a: 'PDF is a document format while GIF is an image format. Converting PDF to GIF turns PDF pages into GIF image files. Multiple pages can also be combined into an animated GIF when supported by the conversion settings.',
  },
  {
    q: 'Can I convert PDF to GIF on Windows?',
    a: 'Yes. You can convert PDF to GIF on Windows using a modern web browser. Upload the PDF, select your conversion settings, and download the resulting GIF files.',
  },
  {
    q: 'Can I convert PDF to GIF on Mac?',
    a: 'Yes. The PDF to GIF converter works in modern browsers on Mac. Upload your PDF and convert its pages to GIF images without installing a separate Mac application.',
  },
  {
    q: 'Can I add a GIF to a PDF?',
    a: 'A GIF can be included in workflows that create or edit PDFs, but GIF animation may not remain animated when placed into a PDF. If you need a PDF containing an image, converting the GIF frames to a suitable image format first may be necessary.',
  },
];

export function FAQ_pdf_to_gif({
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