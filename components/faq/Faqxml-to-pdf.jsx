// components/Faqdata.jsx

export const FAQS = [
  {
    q: 'How do I convert XML to PDF?',
    a: 'Upload your XML file to the XML to PDF converter, start the conversion, and download the resulting PDF document when processing is complete.',
  },
  {
    q: 'Can I convert an XML file to PDF online?',
    a: 'Yes. You can convert an XML file to PDF online by uploading the XML document to the converter and downloading the generated PDF.',
  },
  {
    q: 'Is this XML to PDF converter free?',
    a: 'Yes. The XML to PDF converter is available as a free online tool.',
  },
  {
    q: 'How do I convert XML to PDF without installing software?',
    a: 'Use the online XML to PDF converter. Upload your XML file, run the conversion, and download the PDF directly from the browser.',
  },
  {
    q: 'How do I change an XML file to PDF?',
    a: 'Upload the XML file to the converter and start the XML to PDF conversion. The converted document can then be downloaded as a PDF.',
  },
  {
    q: 'Can I convert XML to PDF online for free?',
    a: 'Yes. You can use this free online XML to PDF converter to convert an XML document into a PDF file.',
  },
  {
    q: 'What is an XML to PDF converter?',
    a: 'An XML to PDF converter transforms XML document data into a PDF document that is easier to download, share, print, and read.',
  },
  {
    q: 'Can I convert an .xml file to PDF?',
    a: 'Yes. Upload an .xml file to the converter and use the XML to PDF conversion process to create a PDF document.',
  },
];


export function FAQ_xml_to_pdf({ faqs = FAQS, theme }) {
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