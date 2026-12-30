export const FAQS = [
  {
    q: 'How do I delete pages from a PDF?',
    a: 'Upload your PDF, select the pages you want to remove, apply the deletion, and download the updated PDF. The remaining pages stay in the document.',
  },
  {
    q: 'Can I delete multiple pages from a PDF?',
    a: 'Yes. Select multiple page thumbnails before applying the deletion, then download the PDF with the unwanted pages removed.',
  },
  {
    q: 'Can I delete a single page from a PDF?',
    a: 'Yes. Upload the PDF, select the single page you want to remove, and download the updated document.',
  },
  {
    q: 'Can I delete pages from a PDF online for free?',
    a: 'Yes. FreePDFConvert lets you remove unwanted pages from a PDF online without installing desktop software.',
  },
  {
    q: 'Can I delete pages from a PDF document?',
    a: 'Yes. You can upload a PDF document, select unwanted pages, remove them, and download the remaining document as a PDF.',
  },
  {
    q: 'Can I remove pages from a PDF on Mac?',
    a: 'Yes. Because the tool works online in a web browser, you can use it on a Mac without installing a separate PDF editor.',
  },
  {
    q: 'Will deleting a PDF page change the other pages?',
    a: 'The selected pages are removed while the remaining pages stay in the PDF. Page numbering and document navigation may change because the document becomes shorter.',
  },
  {
    q: 'Is it possible to undo a page selection before deleting it?',
    a: 'Yes. You can change your selected page thumbnails before applying the deletion.',
  },
];



export function FAQ_delete_pdf({ faqs = FAQS, theme }) {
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