export const FAQS = [
  {
    q: 'How to convert Excel to CSV?',
    a: 'Upload your XLS or XLSX Excel file, select the worksheet you want to export, start the conversion, and download the resulting CSV file.',
  },
  {
    q: 'How do I convert an Excel file to CSV?',
    a: 'You can convert an Excel file to CSV online by uploading the XLS or XLSX workbook to the converter, choosing the sheet you need, and downloading the generated CSV file.',
  },
  {
    q: 'How to convert Excel to CSV format?',
    a: 'Upload your Excel workbook, choose the worksheet to export, and convert it to the standard comma-separated values (CSV) format.',
  },
  {
    q: 'Can I convert XLSX to CSV?',
    a: 'Yes. XLSX files can be converted to CSV online. Upload your XLSX workbook and download the converted CSV file.',
  },
  {
    q: 'Can I convert XLS to CSV?',
    a: 'Yes. Older Microsoft Excel XLS files can be converted to CSV using the Excel to CSV converter.',
  },
  {
    q: 'How to export Excel to CSV?',
    a: 'Upload your Excel workbook, select the worksheet you want to export, convert it, and download the resulting CSV file.',
  },
  {
    q: 'How to export Excel to CSV file?',
    a: 'Choose an XLS or XLSX workbook, select the sheet you want to export, then convert and download the CSV file.',
  },
  {
    q: 'Does Excel to CSV conversion preserve special characters?',
    a: 'Yes. The generated CSV uses UTF-8 text encoding so supported accents, symbols, and non-English characters can be preserved.',
  },
  {
    q: 'Can I convert a multi-sheet Excel workbook to CSV?',
    a: 'Yes. Excel workbooks can contain multiple worksheets. Select the sheet or sheets you want to export before downloading the CSV output.',
  },
  {
    q: 'Is Excel to CSV conversion free?',
    a: 'Yes. FreePDFConvert provides free online Excel to CSV conversion.',
  },
];




export function FAQ_excel_to_csv({ faqs = FAQS, theme }) {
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

