export const FAQS = [
  {
    q: 'How to convert ODT to PDF?',
    a: 'Upload your ODT file to the converter above, click Convert to PDF, and download the resulting PDF. You do not need OpenOffice or LibreOffice installed.'
  },
  {
    q: 'How do I convert ODT to PDF?',
    a: 'You can convert ODT to PDF online by uploading your .odt document and selecting the PDF conversion option. The converted PDF can then be downloaded directly.'
  },
  {
    q: 'How to change ODT to PDF?',
    a: 'To change an ODT document to PDF, upload the ODT file to this online converter and click Convert to PDF. The tool creates a PDF version of your document.'
  },
  {
    q: 'Can I convert ODT to PDF for free?',
    a: 'Yes. You can convert ODT files to PDF online for free using this converter.'
  },
  {
    q: 'Can I convert ODT to PDF in LibreOffice?',
    a: 'Yes. LibreOffice can export ODT documents as PDF. If you prefer an online solution, upload your ODT file to this converter instead.'
  },
  {
    q: 'Do I need OpenOffice installed to convert ODT to PDF?',
    a: 'No. This online ODT to PDF converter does not require OpenOffice or LibreOffice to be installed on your device.'
  },
  {
    q: 'Will ODT tables and images convert to PDF?',
    a: 'Yes. The converter is designed to preserve common document elements such as text, images, tables, margins, and formatting when creating the PDF.'
  },
  {
    q: 'Can I convert an ODT file to PDF on Mac?',
    a: 'Yes. You can convert an ODT file to PDF from a Mac using the online converter in a supported web browser.'
  }
];

export function FAQ_odt_to_pdf({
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