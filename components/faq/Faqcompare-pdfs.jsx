export const FAQS = [
  {
    q: 'How do I compare two PDF files?',
    a:
      'Upload the original PDF and the revised PDF to the comparison tool, then start the comparison. The tool analyzes the two document versions so you can review their differences.',
  },
  {
    q: 'Can I compare PDFs online for free?',
    a:
      'Yes. This PDF comparison tool is available online so you can compare two PDF documents without installing desktop PDF software.',
  },
  {
    q: 'How do I compare PDFs for differences?',
    a:
      'Upload both PDF versions and run the comparison. You can then review differences between the original and revised documents, including changes in text and page content supported by the comparison engine.',
  },
  {
    q: 'Can you compare two PDFs?',
    a:
      'Yes. The tool is designed to compare two PDF files so you can review differences between document versions.',
  },
  {
    q: 'How do I compare two PDFs without Adobe Acrobat?',
    a:
      'You can compare two PDF files online with this tool instead of installing or opening a desktop PDF application. Upload both versions and review the comparison results in your browser.',
  },
  {
    q: 'Can I use PDF comparison for contracts and reports?',
    a:
      'Yes. Comparing PDF versions can be useful when reviewing contracts, reports, proposals, forms, academic documents, manuals, and other documents that have been revised.',
  },
];


export function FAQ_compare_pdfs({ faqs = FAQS, theme }) {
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