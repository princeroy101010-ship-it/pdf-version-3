export const FAQS = [
  {
    q: 'What is a Word to HTML converter?',
    a: 'A Word to HTML converter changes Microsoft Word documents such as DOC and DOCX files into HTML code that can be used on websites, blogs, CMS platforms and web pages.'
  },
  {
    q: 'How do I convert Word to HTML?',
    a: 'Upload your DOC or DOCX file to the Word to HTML converter, start the conversion, and then download or copy the resulting HTML code.'
  },
  {
    q: 'Can I convert DOCX to HTML online for free?',
    a: 'Yes. You can convert supported DOC and DOCX documents to HTML online without installing desktop software.'
  },
  {
    q: 'Does the converter preserve Word formatting?',
    a: 'The converter is designed to preserve useful document structure such as headings, paragraphs, lists, links and supported formatting while removing unnecessary Word-specific markup.'
  },
  {
    q: 'Can Word images be converted to HTML?',
    a: 'Yes. Embedded document images can be extracted and included with the converted HTML output when supported by the conversion process.'
  },
  {
    q: 'Can I convert a Word document to HTML code?',
    a: 'Yes. The tool converts Word documents into HTML markup that can be copied or used for web publishing.'
  },
  {
    q: 'How do I convert Microsoft Word to HTML?',
    a: 'Upload your Microsoft Word DOC or DOCX file, run the conversion, and download or copy the generated HTML output.'
  },
  {
    q: 'Is the Word to HTML converter free?',
    a: 'Yes. FreePDFConvert provides this online Word to HTML conversion tool for free.'
  }
];
export function FAQ_word_to_html({ faqs = FAQS, theme }) {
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
          className="mb-8 text-center text-[26px] font-bold text-[#1a1a1a] "style={{ color: primaryColor }}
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
