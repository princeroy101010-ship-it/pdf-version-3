export const FAQS = [
  {
    q: "How do I convert PDF to PowerPoint?",
    a: "Upload your PDF file to the converter, start the PDF to PowerPoint conversion, and download the resulting PPTX presentation when processing is complete.",
  },
  {
    q: "Can I convert a PDF to PPT for free?",
    a: "Yes. You can use this online PDF to PPT converter to convert PDF documents into PowerPoint presentations without installing desktop software.",
  },
  {
    q: "What is the difference between PDF to PPT and PDF to PPTX?",
    a: "PPT and PPTX are PowerPoint presentation formats. PPTX is the modern PowerPoint format and is generally recommended for new presentations.",
  },
  {
    q: "Can I edit the PowerPoint after converting a PDF?",
    a: "Yes, when the source PDF content can be reconstructed, the converted PowerPoint can contain editable text, images, and presentation elements. Complex PDFs may require some formatting adjustments.",
  },
  {
    q: "Will my PDF layout be preserved in PowerPoint?",
    a: "The converter is designed to preserve the original PDF page proportions, layout, images, and visual structure as closely as possible in the resulting PowerPoint slides.",
  },
  {
    q: "Can I convert a PDF to PowerPoint online?",
    a: "Yes. This browser-based PDF to PowerPoint converter lets you upload a PDF and convert it to a PowerPoint presentation without installing additional software.",
  },
  {
    q: "Can I convert a PDF to PPTX instead of PPT?",
    a: "Yes. PPTX is the primary modern PowerPoint output format and is recommended for compatibility with recent versions of Microsoft PowerPoint.",
  },
];


export function FAQ_pdf_to_powerpoint({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;
  const primaryColor = theme?.primary || "#D24726";
  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="pdf-to-powerpoint-faq"
    >
      <div>
        <h2
          id="pdf-to-powerpoint-faq"
          className="mb-8 text-2xl font-bold"style={{ color: primaryColor }}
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