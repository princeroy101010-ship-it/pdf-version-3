





export const FAQS = [
  {
    q: 'How do I check the size of a PDF file?',
    a: 'Upload your PDF to the PDF File Size Checker. The tool analyzes the document and shows its file size along with useful details about pages, images, fonts, DPI, and other objects that can contribute to the PDF size.',
  },
  {
    q: 'How do I check PDF file size online?',
    a: 'Upload your PDF to this free online PDF File Size Checker. You can inspect the document size without installing desktop software.',
  },
  {
    q: 'How do I check the file size of a PDF on Mac?',
    a: 'On Mac, you can check a PDF file size from Finder by selecting the file and viewing its information. You can also upload the PDF to this online PDF File Size Checker to inspect its size and document structure in more detail.',
  },
  {
    q: 'Can I check PDF file size and page size at the same time?',
    a: 'Yes. The PDF File Size Checker can analyze the document file size and provide information about PDF page dimensions.',
  },
  {
    q: 'Can I check the font size in a PDF file?',
    a: 'The analysis can identify information about fonts used in a PDF. Font size and typography details depend on how the PDF was created and how the document stores its text.',
  },
  {
    q: 'Why is my PDF file so large?',
    a: 'Large PDF files are often caused by high-resolution images, uncompressed images, embedded fonts, duplicated objects, or other document resources. Analyzing the PDF can help identify which elements contribute most to its size.',
  },
  {
    q: 'Can this tool help me reduce PDF file size?',
    a: 'Yes. The analysis can help identify large images, excessive resolution, fonts, and other resources that may contribute to a large PDF. After identifying the cause, you can use a PDF compression or optimization tool to reduce the file size.',
  },
  {
    q: 'Is PDF File Size Checker free?',
    a: 'Yes. You can use the PDF File Size Checker online for free.',
  },
  {
    q: 'Are my PDF files stored online?',
    a: 'Files are processed according to the privacy and storage behavior implemented by this tool. If your implementation processes files locally or removes uploaded files after analysis, describe that behavior here accurately.',
  },
];

export function FAQ_pdf_file_size_checker({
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