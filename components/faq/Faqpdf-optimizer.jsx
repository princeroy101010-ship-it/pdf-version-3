





export 
const FAQS = [
  {
    q: 'What is a PDF optimizer?',
    a: 'A PDF optimizer is a tool that reduces unnecessary data and improves the internal structure of a PDF so the document can be more efficient to store, transfer, and display. Depending on the optimization settings, this can include PDF linearization, redundant object removal, and other structural optimizations.',
  },
  {
    q: 'How do I optimize a PDF?',
    a: 'Upload your PDF to the optimizer, choose the available optimization settings, start the optimization process, and download the optimized PDF. The goal is to improve the PDF structure while preserving the document appearance.',
  },
  {
    q: 'What is an optimized PDF?',
    a: 'An optimized PDF is a PDF that has been processed to remove unnecessary internal data or improve its structure for more efficient storage, transfer, or web viewing.',
  },
  {
    q: 'Can I optimize a PDF online?',
    a: 'Yes. You can optimize a PDF online by uploading the document to an online PDF optimizer, selecting the available optimization options, and downloading the resulting optimized PDF.',
  },
  {
    q: 'Does optimizing a PDF reduce its quality?',
    a: 'PDF optimization is designed to improve the internal structure of a document. Whether file size or visual quality changes depends on the optimization operations applied to the PDF.',
  },
  {
    q: 'Is this PDF optimizer free?',
    a: 'Yes. This online PDF optimizer is available to use for free.',
  },
  {
    q: 'What is PDF optimization used for?',
    a: 'PDF optimization can help prepare documents for web delivery, improve loading efficiency, remove unnecessary internal objects, and make PDF files more efficient to process and transfer.',
  },
];

export function FAQ_pdf_optimizer({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="jpg-to-pdf-faq"
    >
      <div>
        <h2
          id="jpg-to-pdf-faq"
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