export const FAQS = [
  {
    q: 'How do I reorder PDF pages?',
    a: 'Upload your PDF, then drag and drop the page thumbnails into the order you want. When the pages are arranged correctly, download the reordered PDF.',
  },
  {
    q: 'Can I reorder PDF pages online for free?',
    a: 'Yes. You can reorder PDF pages online without installing desktop software. Upload your PDF, arrange the pages in the desired order, and download the new PDF.',
  },
  {
    q: 'How do I reorder pages in a PDF?',
    a: 'To reorder pages in a PDF, upload the document, move the page thumbnails into the correct sequence, review the page order, and download the reordered PDF.',
  },
  {
    q: 'Can you reorder PDF pages without changing the content?',
    a: 'Yes. Reordering changes the sequence of pages while keeping the page content intact.',
  },
  {
    q: 'Can I move non-consecutive PDF pages?',
    a: 'Yes. You can move individual pages to different positions and create the page sequence you need.',
  },
  {
    q: 'Is this PDF page reorder tool free?',
    a: 'Yes. The tool is available for free PDF page reordering.',
  },
];



export function FAQ_reorder_pdf_pages({ faqs = FAQS, theme }) {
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


