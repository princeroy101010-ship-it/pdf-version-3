export const FAQS = [
  {
    q: "How do I duplicate a page in PDF?",
    a:
      "Upload your PDF, select the page you want to duplicate, choose the number of copies, place the duplicated pages where you want them, and download the updated PDF.",
  },

  {
    q: "How do I duplicate PDF pages online?",
    a:
      "Upload your PDF to the tool, select the pages you want to copy, choose the number of duplicates, arrange the pages if needed, and download the new PDF.",
  },

  {
    q: "Can I duplicate a single PDF page?",
    a:
      "Yes. You can select a specific page and create one or more copies of that page inside the PDF.",
  },

  {
    q: "Can I duplicate multiple pages in a PDF?",
    a:
      "Yes. Select the PDF pages you need to copy and create duplicates as part of the same document.",
  },

  {
    q: "Can I copy a page in a PDF without copying the whole document?",
    a:
      "Yes. Select only the page you want to copy instead of duplicating the entire PDF.",
  },

  {
    q: "Is the duplicate PDF pages tool free?",
    a:
      "Yes. You can use the duplicate PDF pages tool online without registration.",
  },
];

export function FAQ_duplicate_pdf_pages({ faqs = FAQS, theme }) {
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

