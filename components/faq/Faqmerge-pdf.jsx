export const FAQS = [
  {
    q: 'How do I merge PDF files into one PDF?',
    a:
      'Upload two or more PDF files to the FreePDFConvert merger, arrange them in the order you want, click Merge PDF, and download the resulting PDF. The selected files are combined into one document.'
  },
  {
    q: 'Can I merge multiple PDF files at once?',
    a:
      'Yes. You can select multiple PDF files and combine them into a single PDF document. Arrange the files in your preferred order before starting the merge.'
  },
  {
    q: 'Is the PDF merger free?',
    a:
      'Yes. FreePDFConvert provides an online PDF merger that you can use to combine PDF files without purchasing desktop PDF software.'
  },
  {
    q: 'Can I merge PDF files online without installing software?',
    a:
      'Yes. The PDF merger runs through your web browser, so you can combine PDF files online without installing a separate PDF merging application.'
  },
  {
    q: 'Can I reorder PDF files before merging?',
    a:
      'Yes. Arrange the uploaded PDF files in the desired sequence before creating the final merged PDF.'
  },
  {
    q: 'Will merging PDFs change my original files?',
    a:
      'No. Your original PDF files are not modified. The merger creates a new combined PDF document from the files you select.'
  },
  {
    q: 'What is a PDF merger?',
    a:
      'A PDF merger is a tool that combines two or more PDF files into one PDF document. It is useful for joining reports, forms, invoices, assignments, presentations, scanned documents, and other PDF files.'
  },
  {
    q: 'How can I combine PDF files into one document?',
    a:
      'Upload the PDF files you want to combine, put them in the correct order, and use the Merge PDF button. The tool creates one PDF containing the selected files.'
  }
];

export function FAQ_merge_pdf({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="merge-pdf-faq"
    >
      <div>
        <h2
          id="merge-pdf-faq"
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