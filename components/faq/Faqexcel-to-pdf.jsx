
export const FAQS = [
  {
    q: 'How do I convert XLSX to PDF?',
    a: 'Upload your XLSX Excel file, choose your preferred PDF settings, and start the conversion. Once processing is complete, you can download the converted PDF file.',
  },

  {
    q: 'Can I convert XLS files to PDF?',
    a: 'Yes. You can convert both XLS and XLSX Excel spreadsheets to PDF online.',
  },

  {
    q: 'How do I save an Excel file as a PDF?',
    a: 'Upload your XLS or XLSX spreadsheet to the converter and convert it to PDF. The resulting PDF can be downloaded and shared without installing additional conversion software.',
  },

  {
    q: 'Can I convert XLSX to PDF online for free?',
    a: 'Yes. You can convert supported XLSX and XLS Excel files to PDF online without installing desktop software.',
  },

  {
    q: 'Will my Excel formatting be preserved when converting to PDF?',
    a: 'The converter is designed to preserve spreadsheet formatting, tables, worksheets, and page layouts during Excel to PDF conversion.',
  },

  {
    q: 'Can I convert an Excel workbook with multiple sheets to PDF?',
    a: 'Yes. Excel workbooks can contain multiple worksheets, and supported workbooks can be converted to PDF while keeping the spreadsheet content organized.',
  },

  {
    q: 'What Excel files can I convert to PDF?',
    a: 'This Excel to PDF converter supports XLS and XLSX spreadsheet files.',
  },

  {
    q: 'Do I need Microsoft Excel to convert XLSX to PDF?',
    a: 'No. You can use the online converter directly from a modern web browser without installing Microsoft Excel.',
  },
];

export function FAQ_excel_to_pdf({ faqs = FAQS, theme }) {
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

