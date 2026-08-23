export const FAQS = [
  {
    q: 'How to resize a page in PDF?',
    a: 'Upload your PDF, choose the desired page size such as A4, Letter, Legal or A3, adjust the dimensions if needed, and apply the new size. You can then download the resized PDF.',
  },
  {
    q: 'How to resize PDF pages?',
    a: 'Upload your PDF and select a standard paper size or enter custom width and height values. The PDF page resizer scales the pages to the selected dimensions before you download the file.',
  },
  {
    q: 'How to resize a PDF page?',
    a: 'Choose the PDF page you want to resize, select a standard size or enter custom dimensions, then apply the changes and download your resized PDF.',
  },
  {
    q: 'Can I resize PDF pages to A4?',
    a: 'Yes. You can resize PDF pages to standard A4 dimensions. This is useful when preparing documents for printing, sharing or archiving.',
  },
  {
    q: 'Can I change the PDF page size to Letter or Legal?',
    a: 'Yes. You can change PDF page size to Letter, Legal, A3, A4, or another supported dimension.',
  },
  {
    q: 'Can I resize PDF pages to a custom size?',
    a: 'Yes. You can enter custom page width and height values when you need a PDF size that is different from standard paper formats.',
  },
  {
    q: 'Will my PDF content scale when I resize the pages?',
    a: 'Yes. The page content can be scaled to fit the new page dimensions while maintaining the document layout as closely as possible.',
  },
  {
    q: 'Is the PDF page resizer free?',
    a: 'Yes. You can resize PDF pages online for free using this tool.',
  },
];
export function FAQ_resize_pdf_pages({ faqs = FAQS, theme }) {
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