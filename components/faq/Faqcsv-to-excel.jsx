export const FAQS = [
  {
    q: 'How do I convert CSV to Excel?',
    a: 'Upload your CSV file, confirm the delimiter if needed, and convert it to an Excel XLSX spreadsheet. Once processing is complete, download the converted Excel file.'
  },
  {
    q: 'Can I convert a CSV file to Excel online?',
    a: 'Yes. You can convert a CSV file to an Excel XLSX spreadsheet online without installing additional conversion software.'
  },
  {
    q: 'How do I convert CSV to XLSX?',
    a: 'Upload the CSV file, let the converter detect the delimiter and organize the rows and columns, then convert and download the resulting XLSX Excel workbook.'
  },
  {
    q: 'Can I open a CSV file in Excel?',
    a: 'Yes. Microsoft Excel can open CSV files. If you want a standard Excel workbook instead, you can convert the CSV file to XLSX and download the Excel spreadsheet.'
  },
  {
    q: 'How do I import CSV into Excel?',
    a: 'You can import a CSV file into Excel by opening or importing the file and selecting the correct delimiter. Alternatively, use this online CSV to Excel converter to create an XLSX workbook.'
  },
  {
    q: 'Can CSV to Excel handle semicolon or tab-separated files?',
    a: 'Yes. The converter supports common CSV delimiters including commas, semicolons and tabs, helping organize different types of delimited text files into Excel columns.'
  },
  {
    q: 'Are leading zeros preserved when converting CSV to Excel?',
    a: 'The converter is designed to preserve text values such as identifiers and leading zeros where possible instead of unnecessarily converting them into numeric values.'
  },
  {
    q: 'Is the CSV to Excel converter free?',
    a: 'Yes. FreePDFConvert provides free online CSV to Excel conversion.'
  },
  {
    q: 'How do I save an Excel file as CSV?',
    a: 'In Microsoft Excel, you can use Save As and choose CSV as the output format. If you need to convert an Excel workbook in the opposite direction, use the Excel to CSV converter.'
  }
];





export function FAQ_csv_to_excel({ faqs = FAQS, theme }) {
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