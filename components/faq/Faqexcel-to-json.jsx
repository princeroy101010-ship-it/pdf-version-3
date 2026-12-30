export const FAQS = [
  {
    q: 'How do I convert Excel to JSON?',
    a: 'Upload an XLS or XLSX spreadsheet to the Excel to JSON converter, select the worksheet and header settings if available, then start the conversion. The resulting JSON data can be downloaded or copied for use in applications and development projects.',
  },
  {
    q: 'Can I convert Excel to JSON online?',
    a: 'Yes. You can convert Excel XLS and XLSX files to JSON online without installing Microsoft Excel or additional conversion software.',
  },
  {
    q: 'Can I convert XLSX to JSON?',
    a: 'Yes. This Excel to JSON converter supports XLSX spreadsheets as well as older XLS Excel files.',
  },
  {
    q: 'Can I convert XLS to JSON?',
    a: 'Yes. XLS Excel workbooks can be converted to structured JSON data using the online converter.',
  },
  {
    q: 'How does Excel to JSON conversion work?',
    a: 'Spreadsheet rows are converted into JSON objects, with column headers used as keys for the corresponding values. The resulting JSON can then be downloaded or copied for use in software applications.',
  },
  {
    q: 'How can I export Excel data to JSON?',
    a: 'Upload your Excel workbook, choose the worksheet and header settings, and convert the file. The converter generates JSON that you can download or copy.',
  },
  {
    q: 'Is the Excel to JSON converter free?',
    a: 'Yes. FreePDFConvert provides a free online Excel to JSON conversion tool.',
  },
  {
    q: 'Do I need Microsoft Excel to convert Excel to JSON?',
    a: 'No. You can use the online converter without having Microsoft Excel installed on your computer.',
  },
];
export function FAQ_excel_to_json({ faqs = FAQS, theme }) {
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
          className="mb-8 text-center text-[26px] font-bold text-[#1a1a1a]"style={{ color: primaryColor }}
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