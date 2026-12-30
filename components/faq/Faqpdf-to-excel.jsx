export const FAQS = [
  {
    q: 'How do I convert PDF to Excel?',
    a: 'Upload your PDF file to the PDF to Excel converter, allow the tool to process the document, and download the resulting Excel spreadsheet. Tables and spreadsheet data are converted into editable cells.',
  },
  {
    q: 'Can I convert PDF to Excel online?',
    a: 'Yes. You can convert PDF files to Excel online without installing desktop software. Upload your PDF, process it, and download the converted XLSX file.',
  },
  {
    q: 'Can I convert PDF to XLSX?',
    a: 'Yes. PDF documents containing tables and structured data can be converted to XLSX, the standard Excel workbook format.',
  },
  {
    q: 'Will PDF table formatting be preserved in Excel?',
    a: 'The converter is designed to preserve table structures, rows, columns, headers, and values as closely as possible when creating the editable Excel spreadsheet.',
  },
  {
    q: 'Can I convert a multi-page PDF to Excel?',
    a: 'Yes. Multi-page PDF documents can be processed, including reports, invoices, statements, and other documents containing tables.',
  },
  {
    q: 'Can scanned PDFs be converted to Excel?',
    a: 'Yes, when OCR processing is supported for the document. OCR can recognize text and table data from scanned PDF pages and help convert it into editable spreadsheet cells.',
  },
  {
    q: 'Is this PDF to Excel converter free?',
    a: 'You can use the online PDF to Excel converter without installing software. Usage limits may apply depending on the service and file size.',
  },
];
export function FAQ_pdf_to_excel({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="pdf-to-excel-faq"
    >
      <div>
        <h2
          id="pdf-to-excel-faq"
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