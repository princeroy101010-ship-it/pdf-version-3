export const FAQS = [
  {
    q: 'How do I convert RTF to PDF?',
    a: 'Upload your RTF file to the converter, click Convert to PDF, and download the resulting PDF file. No desktop software is required.',
  },
  {
    q: 'How to change RTF to PDF format?',
    a: 'You can change an RTF document to PDF format online by uploading the RTF file to the RTF to PDF converter and downloading the converted PDF.',
  },
  {
    q: 'Can I convert RTF to PDF online for free?',
    a: 'Yes. FreePDFConvert lets you convert RTF files to PDF online without installing Microsoft Word or another desktop PDF program.',
  },
  {
    q: 'Will my RTF formatting be preserved in PDF?',
    a: 'The converter is designed to preserve common RTF document formatting such as text styles, fonts, colors, and embedded images when creating the PDF.',
  },
  {
    q: 'What is an RTF file?',
    a: 'RTF stands for Rich Text Format. It is a document format that supports formatted text, fonts, colors, and other basic document styling across different applications.',
  },
  {
    q: 'Do I need Microsoft Word to convert RTF to PDF?',
    a: 'No. You can convert RTF to PDF online without having Microsoft Word installed on your computer.',
  },
];


export function FAQ_rtf_to_pdf({ faqs = FAQS, theme }) {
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
          className="mb-8 text-center text-[26px] font-bold text-[#1a1a1a]"style={{ color: primaryColor }}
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