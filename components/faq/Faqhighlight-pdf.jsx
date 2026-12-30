export const FAQS = [
  {
    q: 'How do you highlight a PDF?',
    a: 'Upload your PDF, select the highlight tool, choose a color, and select the text or area you want to highlight. When you are finished, download the highlighted PDF document.',
  },
  {
    q: 'How can I highlight PDF files online?',
    a: 'You can highlight PDF files online by uploading the document to the PDF highlighter, selecting a highlight color, marking the important text, and downloading the finished PDF.',
  },
  {
    q: 'How do I highlight a PDF?',
    a: 'Upload the PDF you want to mark, choose the highlighter, select a color, and highlight the text or sections you need. Then download your highlighted PDF.',
  },
  {
    q: 'Can I highlight a PDF document for free?',
    a: 'Yes. You can use this free PDF highlighter to mark important text and sections in a PDF and download the highlighted document.',
  },
  {
    q: 'Can I highlight a PDF in Chrome?',
    a: 'Yes. Because the PDF highlighter works in a web browser, you can use it in Chrome to upload a PDF, highlight important content, and download the result.',
  },
  {
    q: 'How do I highlight a PDF on Mac?',
    a: 'Open the PDF highlighter in your browser on Mac, upload your PDF, select the highlighting tool, mark the text you need, and download the highlighted document.',
  },
  {
    q: 'Can I change the highlight color in a PDF?',
    a: 'Yes. Choose a highlight color before marking your PDF so you can use different colors for important sections, notes, or review categories.',
  },
  {
    q: 'Can I highlight scanned PDF files?',
    a: 'Yes, you can mark scanned PDF pages using area or freehand highlighting where text selection is not available.',
  },
  {
    q: 'Will my PDF highlights be saved?',
    a: 'Yes. After you finish highlighting, download the processed PDF so your highlighted document can be saved and shared.',
  },
  {
    q: 'Is this PDF highlighter free?',
    a: 'Yes. This is a free online PDF highlighting tool for marking important content in PDF documents.',
  },
];

export function FAQ_highlight_pdf({ faqs = FAQS, theme }) {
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