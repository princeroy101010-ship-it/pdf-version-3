export const FAQS = [
  {
    q: 'How do I convert TXT to PDF?',
    a: 'Upload your TXT file to the TXT to PDF converter, click Convert to PDF, and then download the generated PDF document. The conversion works online without requiring Microsoft Word or other software.'
  },
  {
    q: 'How can I convert a TXT file to PDF online?',
    a: 'You can convert a TXT file to PDF online by uploading the text file to our free converter, starting the conversion, and downloading the resulting PDF.'
  },
  {
    q: 'How do I change TXT to PDF?',
    a: 'To change TXT to PDF, upload your .txt file, select the conversion option, and download the resulting PDF document after the conversion finishes.'
  },
  {
    q: 'Can I convert TXT to PDF for free?',
    a: 'Yes. FreePDFConvert lets you convert TXT files to PDF online for free.'
  },
  {
    q: 'Can I convert TXT to PDF without installing software?',
    a: 'Yes. The TXT to PDF converter works online, so you can convert a text file to PDF without installing a desktop application.'
  },
  {
    q: 'Does the TXT to PDF converter support UTF-8 characters?',
    a: 'Yes. UTF-8 text, international characters, symbols, and other supported text characters can be preserved in the converted PDF.'
  },
  {
    q: 'Can I convert a large TXT file to PDF?',
    a: 'TXT files can be converted into PDF documents directly through the online converter. Very large files may take longer to process depending on file size and system resources.'
  }
];


export function FAQ_txt_to_pdf({ faqs = FAQS, theme }) {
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