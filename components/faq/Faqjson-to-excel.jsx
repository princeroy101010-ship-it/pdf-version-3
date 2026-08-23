export const FAQS = [
  {
    q: 'How to convert JSON to Excel?',
    a: 'Upload a JSON file or paste JSON data into the converter, review the detected fields, and click Convert to Excel. The converted data can then be downloaded as an XLSX spreadsheet.'
  },
  {
    q: 'How do I convert JSON to Excel online?',
    a: 'Use the FreePDFConvert JSON to Excel converter. Upload a .json file or paste your JSON data, convert it online, and download the resulting Excel XLSX file.'
  },
  {
    q: 'How to open a JSON file in Excel?',
    a: 'You can convert the JSON file to an Excel XLSX spreadsheet first. Upload the JSON file to the converter and download the generated Excel workbook. This is useful when you want to view JSON records as rows and columns.'
  },
  {
    q: 'How to convert JSON into Excel?',
    a: 'Upload or paste your JSON data, then use the converter to transform JSON objects into spreadsheet rows and columns. Download the result as an XLSX Excel file.'
  },
  {
    q: 'How to convert a JSON file to Excel?',
    a: 'Upload your .json file to the JSON to Excel converter, start the conversion, and download the resulting XLSX spreadsheet.'
  },
  {
    q: 'How to import JSON into Excel?',
    a: 'A simple way to import JSON data into Excel is to convert the JSON into an XLSX spreadsheet. The converter turns JSON objects and fields into structured spreadsheet columns.'
  },
  {
    q: 'Can I convert nested JSON to Excel?',
    a: 'Yes. Nested JSON objects can be flattened into readable spreadsheet columns so that structured JSON data is easier to analyze in Excel.'
  },
  {
    q: 'Can I paste raw JSON instead of uploading a file?',
    a: 'Yes. You can paste JSON text directly into the converter when the tool interface provides the text input option, or upload a .json file.'
  },
  {
    q: 'Does JSON to Excel preserve data types?',
    a: 'The converter is designed to preserve common JSON data types such as text, numbers, booleans, and structured values while creating spreadsheet columns.'
  },
  {
    q: 'Is JSON to Excel free?',
    a: 'Yes. FreePDFConvert provides free online JSON to Excel conversion.'
  }
];


export function FAQ_json_to_excel({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="json-to-excel-faq"
    >
      <div>
        <h2
          id="json-to-excel-faq"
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