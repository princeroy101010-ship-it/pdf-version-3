export const FAQS = [
  {
    q: 'How do I remove watermark from a PDF?',
    a: 'Upload your PDF to the watermark remover, select or detect the watermark, review the result, and download the cleaned PDF. The process works directly online without requiring desktop PDF software.',
  },
  {
    q: 'How do I remove a watermark from a PDF document?',
    a: 'Upload the PDF document, choose the watermark or watermark area to remove, then process the file and download the cleaned PDF. Results can depend on how the watermark was added to the original PDF.',
  },
  {
    q: 'How do I remove a watermark from a PDF online?',
    a: 'You can remove a PDF watermark online by uploading your document to the tool, selecting the watermark, processing the PDF, and downloading the cleaned file.',
  },
  {
    q: 'How do I remove a watermark from a PDF for free?',
    a: 'You can use this online PDF watermark remover to clean supported PDF watermarks for free. Upload your file, remove the watermark, and download the result.',
  },
  {
    q: 'How do I remove watermarks from a PDF?',
    a: 'Upload the PDF containing the watermark, select or detect the watermark, and process the document. You can then download the cleaned PDF.',
  },
  {
    q: 'How do I remove a watermark from a PDF without software?',
    a: 'Use an online PDF watermark remover instead of installing desktop software. Upload the PDF, remove the supported watermark, and download the cleaned document from your browser.',
  },
  {
    q: 'Will removing a watermark change the rest of my PDF?',
    a: 'The tool is designed to remove supported watermark and stamp elements while preserving the main PDF content. The final result can vary depending on how the original watermark was embedded.',
  },
  {
    q: 'Can I remove a Draft or Confidential watermark from a PDF?',
    a: 'Supported Draft, Confidential, and similar text or background watermark elements can be removed when they are detectable by the PDF processing tool.',
  },
  {
    q: 'Can I remove a watermark from any PDF?',
    a: 'Not every PDF watermark can be removed in the same way. Results depend on how the watermark was created and embedded in the PDF. Always review the processed document before using it.',
  },
  {
    q: 'Is it legal to remove a watermark from a PDF?',
    a: 'Only remove watermarks from documents you own or have permission to edit. Do not use a watermark remover to bypass ownership, copyright, licensing, or access restrictions.',
  },
];


export function FAQ_remove_watermark({ faqs = FAQS, theme }) {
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


