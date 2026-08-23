export const FAQS = [
  {
    q: "How do I split a PDF file?",
    a: "Upload your PDF to FreePDFConvert, choose the pages or page ranges you want to separate, and start the split. You can download the resulting PDF files after processing.",
  },
  {
    q: "How do I split PDF pages into separate files?",
    a: "Upload your PDF, choose the pages you want to separate, and use the split option to create individual PDF files from the selected pages.",
  },
  {
    q: "How do I split a PDF into multiple files?",
    a: "Upload your PDF and select the page ranges or split options you need. The tool separates the original document into multiple PDF files based on your selection.",
  },
  {
    q: "Can I split a PDF into separate pages?",
    a: "Yes. You can split a multi-page PDF so that individual pages are saved as separate PDF documents.",
  },
  {
    q: "Can I extract specific pages from a PDF?",
    a: "Yes. Select the page numbers or page ranges you need and create a new PDF containing only those pages.",
  },
  {
    q: "Can I split a PDF into two files?",
    a: "Yes. Select the page range for the first part and the remaining pages for the second part to divide one PDF into two separate PDF files.",
  },
  {
    q: "Is this PDF splitter free?",
    a: "Yes. FreePDFConvert provides an online PDF splitting tool that you can use for free.",
  },
  {
    q: "Can I split a PDF online without installing software?",
    a: "Yes. FreePDFConvert lets you split PDF files directly in a web browser without requiring desktop PDF software.",
  },
];



export function FAQ_split_pdf({ faqs = FAQS, theme }) {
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