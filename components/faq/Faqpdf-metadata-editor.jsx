





export const FAQS = [
  {
    q: 'What is a PDF metadata editor?',
    a: 'A PDF metadata editor is an online tool that lets you view and edit document properties such as the PDF title, author, subject, keywords, creator, and other available metadata fields.',
  },
  {
    q: 'How do I edit PDF metadata?',
    a: 'Upload your PDF, review the available metadata fields, update the Title, Author, Subject, or Keywords, and then download the updated PDF.',
  },
  {
    q: 'Can I edit PDF metadata online?',
    a: 'Yes. You can edit PDF metadata online without installing desktop software. Upload your PDF, make the required changes, and download the updated document.',
  },
  {
    q: 'Can I remove metadata from a PDF?',
    a: 'Yes. If the tool provides the metadata removal option, you can remove unwanted document metadata before downloading the updated PDF.',
  },
  {
    q: 'Can I use this as a PDF metadata viewer?',
    a: 'Yes. The tool can be used to inspect available PDF metadata such as the title, author, subject, keywords, and creator before making changes.',
  },
  {
    q: 'Is this PDF metadata editor free?',
    a: 'Yes. You can use the PDF metadata editor for free to view and update supported PDF metadata fields.',
  },
];

export function FAQ_pdf_metadata_editor({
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