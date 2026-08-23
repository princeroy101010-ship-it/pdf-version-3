export const FAQS = [
  {
    q: 'How do I crop a PDF?',
    a: 'Upload your PDF, select the page area you want to keep, adjust the crop area, and apply the crop. You can then download the cropped PDF file.'
  },
  {
    q: 'How do I crop PDF pages online?',
    a: 'Upload your PDF document to the online PDF cropper, choose the area of each page you want to keep, apply the crop, and download your cropped PDF.'
  },
  {
    q: 'Can I crop a PDF file for free?',
    a: 'Yes. You can use this PDF crop tool to crop PDF files online without installing desktop software.'
  },
  {
    q: 'Can I crop PDF pages and remove white margins?',
    a: 'Yes. You can crop PDF pages to remove unwanted white margins, borders, or excess space around the document content.'
  },
  {
    q: 'Can I crop multiple PDF pages?',
    a: 'Yes. Depending on the selected crop settings, you can apply the same crop area to multiple pages in your PDF document.'
  },
  {
    q: 'Can I crop a PDF document online?',
    a: 'Yes. Upload the PDF document, select the area you want to keep, apply the crop, and download the resulting PDF online.'
  },
  {
    q: 'How do I crop PDF pages on a computer?',
    a: 'You can crop PDF pages directly in your browser using this online PDF cropper. Upload the file, select the crop area, and download the processed PDF.'
  },
  {
    q: 'Can I crop PDF pages without installing software?',
    a: 'Yes. The online PDF cropper works in a web browser, so you do not need to install a desktop PDF editor.'
  }
];

export function FAQ_crop_pdf({ faqs = FAQS, theme }) {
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

