export const FAQS = [
  {
    q: 'How do I convert PDF to BMP?',
    a: 'Upload your PDF file to the PDF to BMP converter, start the conversion, and download the resulting BMP image files. Each PDF page can be converted into a separate bitmap image.',
  },
  {
    q: 'How to change PDF to BMP online?',
    a: 'To change PDF to BMP online, upload your PDF, choose the conversion option, and download the generated BMP images. The process works directly in your browser without installing desktop conversion software.',
  },
  {
    q: 'Can I convert PDF to BMP for free?',
    a: 'Yes. You can use this PDF to BMP converter online for free to convert PDF pages into BMP bitmap images.',
  },
  {
    q: 'What is a PDF to BMP converter?',
    a: 'A PDF to BMP converter changes PDF pages into BMP, also called Bitmap, image files. This can be useful when you need individual PDF pages in a raster image format.',
  },
  {
    q: 'Can I convert a PDF to BMP online?',
    a: 'Yes. You can convert PDF to BMP online by uploading a PDF file and downloading the resulting BMP images after processing.',
  },
  {
    q: 'How to convert PDF to BMP format?',
    a: 'Upload your PDF document, start the PDF to BMP conversion, and download the converted BMP files. Each page is rendered as a bitmap image.',
  },
  {
    q: 'Does each PDF page become a separate BMP file?',
    a: 'Yes. PDF pages are converted into individual BMP bitmap images. Multiple output images can be packaged together for convenient downloading.',
  },
  {
    q: 'What is BMP image format?',
    a: 'BMP, short for Bitmap, is a raster image format commonly associated with Windows. Unlike formats such as JPEG, BMP generally stores bitmap data with little or no compression.',
  },
  {
    q: 'Is PDF to BMP conversion safe?',
    a: 'The converter is designed to process your uploaded document only for the requested conversion. Avoid uploading files containing highly sensitive information unless you are comfortable with the service and its file-handling policies.',
  },
];

export function FAQ_pdf_to_bmp({ faqs = FAQS, theme }) {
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
