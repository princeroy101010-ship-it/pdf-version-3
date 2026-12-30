export const FAQS = [
  {
    q: 'How to annotate a PDF?',
    a: 'Upload your PDF, choose an annotation tool, and add notes, comments, highlights, drawings, or stamps to the document. Review your changes and download the annotated PDF when finished.'
  },
  {
    q: 'What is PDF annotation?',
    a: 'PDF annotation means adding notes, comments, highlights, drawings, underlines, strikeouts, or other markup to a PDF without changing the original document content.'
  },
  {
    q: 'Can I annotate a PDF for free?',
    a: 'Yes. You can use this online PDF annotator to add common notes, comments, highlights, drawings, and markup to PDF documents without installing desktop software.'
  },
  {
    q: 'Can I annotate a PDF online?',
    a: 'Yes. Upload your PDF and use the available annotation tools directly in your browser. When finished, download the annotated PDF document.'
  },
  {
    q: 'Can I annotate a PDF on iPad?',
    a: 'Yes. The browser-based PDF annotation tool can be used on supported iPad browsers for common annotation tasks such as notes, markup, highlights, and comments.'
  },
  {
    q: 'Can I annotate a PDF on Mac or Windows?',
    a: 'Yes. You can annotate PDF documents from a modern browser on Mac or Windows without needing to install a separate PDF annotation application.'
  },
  {
    q: 'Can I annotate a PDF in Chrome?',
    a: 'Yes. You can open the PDF annotation tool in a modern version of Chrome and use the supported annotation features directly in your browser.'
  },
  {
    q: 'Can I add comments and highlights to a PDF?',
    a: 'Yes. You can use PDF annotation tools to add comments, notes, highlights, underlines, strikeouts, and other markup to help review a document.'
  }
];
export function FAQ_annotate_pdf({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="autocad-to-pdf-faq"
    >
      <div>
        <h2
          id="autocad-to-pdf-faq"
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