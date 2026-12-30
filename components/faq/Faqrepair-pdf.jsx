export const FAQS = [
  {
    q: 'How can I repair a corrupted PDF file?',
    a:
      'Upload the corrupted PDF to the repair tool, allow the file to be analyzed and processed, then download the repaired PDF. Recovery depends on how severely the original PDF is damaged.'
  },
  {
    q: 'Can I repair a damaged PDF online for free?',
    a:
      'Yes. You can use the FreePDFConvert PDF repair tool online without installing desktop software.'
  },
  {
    q: 'What types of PDF problems can be repaired?',
    a:
      'The repair process can help with damaged PDF structure, broken internal references, unreadable document data, and other PDF corruption issues when enough valid data remains in the file.'
  },
  {
    q: 'Can a completely corrupted PDF always be repaired?',
    a:
      'No. PDF repair cannot guarantee recovery when the underlying file data is missing or severely corrupted. The amount of recoverable content depends on the condition of the original PDF.'
  },
  {
    q: 'Can I repair a damaged PDF document online?',
    a:
      'Yes. Upload the damaged PDF document to the online repair tool and download the processed file when the repair is complete.'
  },
  {
    q: 'Is the PDF repair tool free?',
    a:
      'Yes. FreePDFConvert provides an online PDF repair tool that you can use to repair PDF files for free.'
  }
];


export function FAQ_repair_pdf({ faqs = FAQS, theme }) {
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


