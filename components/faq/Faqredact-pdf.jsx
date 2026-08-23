export const FAQS = [
  {
    q: 'What is PDF redaction?',
    a: 'PDF redaction permanently removes or obscures sensitive information from a PDF document so that the protected information is not exposed to people who view the document.'
  },
  {
    q: 'How do I redact a PDF?',
    a: 'Upload your PDF, select the information that needs to be redacted, apply the redaction, review the result, and download the redacted PDF.'
  },
  {
    q: 'Can I redact a PDF online for free?',
    a: 'Yes. You can use our online PDF redaction tool to redact PDF documents without installing desktop software.'
  },
  {
    q: 'What information can I redact from a PDF?',
    a: 'You can redact sensitive text and information such as names, addresses, phone numbers, account numbers, identification numbers, confidential business information, and other private content.'
  },
  {
    q: 'Is redacting a PDF the same as putting a black box over text?',
    a: 'No. A visual black box alone may not remove the underlying information. A proper PDF redaction workflow should permanently remove the protected content rather than simply covering it visually.'
  },
  {
    q: 'Can I redact specific pages in a PDF?',
    a: 'Yes. You can work with the pages and content that need redaction instead of changing unrelated parts of the document.'
  },
  {
    q: 'Is Redact PDF free?',
    a: 'Yes. FreePDFConvert provides an online PDF redaction tool that you can use without installing additional software.'
  }
];



export function FAQ_redact_pdf({ faqs = FAQS, theme }) {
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