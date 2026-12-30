export const FAQS = [
  {
    q: "How to convert ODS file to PDF?",
    a: "Upload your ODS file to the ODS to PDF converter, click Convert to PDF, and download the resulting PDF. You do not need to install OpenOffice or LibreOffice to use the online converter."
  },
  {
    q: "How to convert ODS to PDF?",
    a: "To convert ODS to PDF online, upload your ODS spreadsheet, start the conversion, and download the generated PDF. The converter is designed for OpenOffice and LibreOffice spreadsheet files."
  },
  {
    q: "Can I convert ODS to PDF for free?",
    a: "Yes. You can use this ODS to PDF converter online without a subscription. Upload an ODS spreadsheet and convert it to PDF."
  },
  {
    q: "Can I convert ODS to PDF online?",
    a: "Yes. The ODS to PDF converter works online, so you can convert an ODS spreadsheet without installing desktop spreadsheet software."
  },
  {
    q: "Do I need OpenOffice or LibreOffice installed?",
    a: "No. You can convert an ODS file online without having OpenOffice or LibreOffice installed on your computer."
  },
  {
    q: "Will ODS tables and formatting be preserved in PDF?",
    a: "The converter is designed to retain spreadsheet structure, tables and formatting when creating the PDF. Complex spreadsheets may render differently depending on their original layout."
  },
  {
    q: "Can I convert an ODS spreadsheet with multiple sheets?",
    a: "Yes. Multi-sheet ODS workbooks can be converted to PDF, with the spreadsheet content represented across the resulting PDF pages."
  },
  {
    q: "Can I change an ODS file to PDF on Windows?",
    a: "Yes. You can convert an ODS file to PDF online from Windows using this converter without installing additional office software."
  }
];


export function FAQ_ods_to_pdf({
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
          className="mb-8 text-2xl font-bold"style={{ color: primaryColor }}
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