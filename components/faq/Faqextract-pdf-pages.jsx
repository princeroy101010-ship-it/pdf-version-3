export const FAQS = [
  {
    q: 'How to extract pages from PDF?',
    a: 'Upload your PDF, select the pages or page ranges you want to keep, then extract and download the resulting PDF. You can select individual pages such as 2, 5, and 8 or a range such as 3-7.',
  },
  {
    q: 'How do I extract pages from a PDF?',
    a: 'Upload the PDF document to the PDF page extractor, choose the pages you need, and create a new PDF containing only those selected pages.',
  },
  {
    q: 'How to extract a page from PDF?',
    a: 'Upload your PDF and select the single page you want to extract. The tool creates a new PDF containing that page, which you can download.',
  },
  {
    q: 'How to extract one page from PDF?',
    a: 'Upload the PDF, select the page number you need, and extract it into a new PDF file.',
  },
  {
    q: 'Can I extract multiple pages from a PDF?',
    a: 'Yes. You can select multiple individual pages or a page range and create a new PDF containing only those pages.',
  },
  {
    q: 'Can I extract non-consecutive pages from a PDF?',
    a: 'Yes. You can select non-consecutive pages such as 2, 5, 9, and 12 to create a new PDF with only those pages.',
  },
  {
    q: 'Can I extract pages from a PDF for free?',
    a: 'Yes. You can use this online PDF page extractor to extract selected pages from a PDF without installing desktop software.',
  },
  {
    q: 'What is the difference between extracting and splitting a PDF?',
    a: 'Extracting lets you choose specific pages and combine them into a new PDF. Splitting usually divides one PDF into multiple separate PDF files.',
  },
  {
    q: 'Can I extract pages from a PDF online?',
    a: 'Yes. You can extract selected PDF pages directly in your web browser without installing a PDF application.',
  },
  {
    q: 'Will extracting pages change the PDF quality?',
    a: 'The extracted PDF is created from the selected pages while preserving the page content as supported by the PDF processing system.',
  },
];
export function FAQ_extract_pdf_pages({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="extract-pdf-images-faq"
    >
      <div>
        <h2
          id="extract-pdf-images-faq"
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