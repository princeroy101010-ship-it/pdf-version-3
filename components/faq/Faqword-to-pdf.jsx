export const FAQS = [
  {
    q: 'How do I convert Word to PDF?',
    a:
      'Upload your DOC or DOCX Word document to the Word to PDF converter, start the conversion, and download your PDF file when processing is complete.',
  },

  {
    q: 'Can I convert Word to PDF online for free?',
    a:
      'Yes. You can convert Word documents to PDF online for free without installing desktop software. Upload your DOC or DOCX file and download the converted PDF.',
  },

  {
    q: 'Can I convert DOCX to PDF?',
    a:
      'Yes. You can convert DOCX files to PDF online. Upload your DOCX Word document and the converter will create a PDF version of the document.',
  },

  {
    q: 'Can I convert DOC to PDF?',
    a:
      'Yes. DOC files can be converted to PDF online. Upload your Microsoft Word DOC file and download the resulting PDF after conversion.',
  },

  {
    q: 'Will my Word document formatting be preserved?',
    a:
      'The converter is designed to preserve the document structure and formatting, including text, images, tables, spacing and page layout, as closely as possible.',
  },

  {
    q: 'Can I convert a Word document to PDF without installing software?',
    a:
      'Yes. You can convert Word documents to PDF directly in your browser without installing Microsoft Word or additional PDF conversion software.',
  },

  {
    q: 'What Word formats can I convert to PDF?',
    a:
      'The converter accepts Microsoft Word DOC and DOCX files and converts them into PDF documents.',
  },

  {
    q: 'Is the Word to PDF converter free?',
    a:
      'Yes. FreePDFConvert provides online Word to PDF conversion without requiring desktop software. Any applicable file size or usage limits are shown by the service.',
  },
];

export function FAQ_word_to_pdf({ faqs = FAQS, theme }) {
  const list = faqs?.length ? faqs : HOME_FAQS;
const primaryColor = theme?.primary || "#D24726";
  return (
    <section
      className="py-16 sm:py-20 "
      aria-labelledby="faq-heading"
      
    >
      <div className="mx-auto max-w-[960px] px-5 bg-[#FDF0EC]">
        <h2
          id="faq-heading"
          className="mb-8 text-center text-[26px] font-bold"style={{color:primaryColor}}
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
                <p className="text-[14px] font-bold leading-snug" style={{color:primaryColor}}>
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