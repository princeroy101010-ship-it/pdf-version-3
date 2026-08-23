





export const FAQS = [
  {
    q: 'What is a PDF page counter?',
    a: 'A PDF page counter is an online tool that counts the total number of pages in a PDF file. Upload a PDF to instantly see its page count without manually opening and checking every page.'
  },
  {
    q: 'How do I count pages in a PDF?',
    a: 'Upload your PDF to the PDF Page Counter. The tool scans the document and displays the total number of PDF pages automatically.'
  },
  {
    q: 'How can I count pages in multiple PDF files?',
    a: 'Upload multiple PDF files at once. The PDF Page Counter calculates the page count for each file and can also provide a combined total.'
  },
  {
    q: 'Can I count PDF pages without opening the PDF?',
    a: 'Yes. Upload the PDF to the online PDF Page Counter and the tool reads the document structure to calculate its page count without requiring you to open and inspect every page.'
  },
  {
    q: 'Can I count PDF pages online for free?',
    a: 'Yes. You can use this free online PDF Page Counter to count pages in PDF documents.'
  },
  {
    q: 'Can I count PDF pages in a folder?',
    a: 'If your PDF files are available together, you can select multiple PDF files and upload them at once. The tool then reports the page count for each document.'
  },
  {
    q: 'Can I count pages in multiple PDF files on Windows or Mac?',
    a: 'Yes. The online PDF Page Counter works in a modern web browser, so you can count pages in PDF files on Windows, Mac, and other supported devices.'
  },
  {
    q: 'Can I export PDF page counts?',
    a: 'Yes. The page count list can be exported as a CSV file with the PDF file names and their corresponding page counts.'
  },
  {
    q: 'Is PDF Page Counter free?',
    a: 'Yes. PDF Page Counter is available as a free online utility for counting PDF pages.'
  }
];
export function FAQ_pdf_counter({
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