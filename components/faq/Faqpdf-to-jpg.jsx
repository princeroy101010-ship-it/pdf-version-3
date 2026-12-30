export const FAQS = [
  {
    q: 'How do I convert PDF to JPG?',
    a: 'Upload your PDF file to the converter, choose the pages or images you want to convert, and start the conversion. Your PDF pages will be converted into JPG images that you can download.',
  },
  {
    q: 'Can I convert PDF to JPG online for free?',
    a: 'Yes. You can use this PDF to JPG converter online to convert PDF pages into JPG images without installing desktop software.',
  },
  {
    q: 'Can I convert only specific PDF pages to JPG?',
    a: 'Yes. If you only need certain pages, select the pages you want to convert instead of converting the entire PDF document.',
  },
  {
    q: 'Can I extract images from a PDF?',
    a: 'Yes. The converter supports extracting images embedded inside a PDF as well as converting complete PDF pages into JPG images.',
  },
  {
    q: 'What is the difference between converting a PDF page and extracting an image?',
    a: 'Converting a PDF page creates a JPG image of the complete page. Extracting an image retrieves an image that is already embedded inside the PDF document.',
  },
  {
    q: 'Can I convert multiple PDF pages to JPG?',
    a: 'Yes. You can convert multiple PDF pages into separate JPG image files and download them together as a ZIP archive when supported by the conversion options.',
  },
  {
    q: 'Is this PDF to JPG converter available online?',
    a: 'Yes. The converter works online in your browser, so you can convert PDF files to JPG without installing additional PDF conversion software.',
  },
  {
    q: 'Can I use a PDF to JPG converter on Windows or Mac?',
    a: 'Yes. Because the converter runs online, you can use it from modern browsers on Windows, Mac, and other supported devices.',
  },
];



export function FAQ_pdf_to_jpg({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="pdf-to-jpg-faq"
    >
      <div>
        <h2
          id="pdf-to-jpg-faq"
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