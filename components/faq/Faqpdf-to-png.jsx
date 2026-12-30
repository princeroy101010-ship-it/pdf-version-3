export const FAQS = [
  {
    q: 'How do I convert a PDF to PNG?',
    a: 'Upload your PDF file to the PDF to PNG converter, start the conversion, and download the resulting PNG images. Each PDF page can be converted into a separate PNG image.',
  },
  {
    q: 'Can I convert PDF to PNG online for free?',
    a: 'Yes. FreePDFConvert lets you convert PDF files to PNG images online without installing desktop software. Upload your PDF, convert it, and download the PNG files.',
  },
  {
    q: 'What is the difference between PDF to PNG and PDF to JPG?',
    a: 'PNG uses lossless image compression and is useful when you want clear text, graphics, screenshots, or images without JPEG compression artifacts. JPG generally produces smaller image files and is often better for photographs.',
  },
  {
    q: 'Can I convert a multi-page PDF to PNG?',
    a: 'Yes. A multi-page PDF can be converted into individual PNG images, with each PDF page represented as its own image file.',
  },
  {
    q: 'How do I change a PDF to PNG on Windows?',
    a: 'You can change a PDF to PNG on Windows directly in your browser. Upload the PDF to this online converter, start the conversion, and download the resulting PNG images without installing additional software.',
  },
  {
    q: 'Can I convert a PDF to PNG on iPhone?',
    a: 'Yes. You can use the PDF to PNG converter from a supported mobile browser. Upload the PDF, convert it to PNG, and download the resulting image files.',
  },
  {
    q: 'Why would I convert a PDF page to PNG?',
    a: 'PNG images are useful when you need to place a PDF page into a presentation, website, document, design, or image editor. PNG can also preserve sharp text and graphics without JPEG-style compression artifacts.',
  },
];



export function FAQ_pdf_to_png({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="pdf-to-png-faq"
    >
      <div>
        <h2
          id="pdf-to-png-faq"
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