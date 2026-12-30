export const FAQS = [
  {
    q: 'How do I convert Word to JPG?',
    a: 'Upload your DOC or DOCX file to the Word to JPG converter, start the conversion, and download the resulting JPG images. Each Word document page is converted into an image.'
  },
  {
    q: 'Can I convert a Word document to JPG online?',
    a: 'Yes. You can convert a Word document to JPG online without installing Microsoft Word. Upload your DOC or DOCX document and download the converted JPG images.'
  },
  {
    q: 'Can I convert DOCX to JPG?',
    a: 'Yes. The converter supports DOCX files and converts Word document pages into JPG images while preserving the document content and visual layout.'
  },
  {
    q: 'Can I convert DOC to JPG?',
    a: 'Yes. DOC files can be converted to JPG images using the online Word to JPG converter.'
  },
  {
    q: 'Will each Word page become a separate JPG?',
    a: 'Yes. Each page of the Word document is rendered as an individual JPG image, making the converted pages easy to view, share, or use online.'
  },
  {
    q: 'Do I need Microsoft Word to convert Word to JPG?',
    a: 'No. You do not need Microsoft Word installed. Upload your DOC or DOCX document and use the online converter.'
  },
  {
    q: 'Is the Word to JPG converter free?',
    a: 'Yes. You can use the Word to JPG converter online for free.'
  }
];

export function FAQ_word_to_jpg({ faqs = FAQS, theme }) {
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