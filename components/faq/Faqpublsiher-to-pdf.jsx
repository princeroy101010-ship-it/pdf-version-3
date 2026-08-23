

export const FAQS = [
  {
    q: 'How do I convert a Publisher file to PDF?',
    a: 'To convert a Publisher file to PDF, upload your .pub file to our online Publisher to PDF converter, start the conversion, and download the resulting PDF. You do not need Microsoft Publisher installed on your device.',
  },
  {
    q: 'How do I convert a Microsoft Publisher file to PDF?',
    a: 'Upload your Microsoft Publisher .pub document to the converter and start processing. The tool converts the Publisher file into a PDF that can be opened, shared, and printed on devices that support PDF files.',
  },
  {
    q: 'Can I convert PUB to PDF online?',
    a: 'Yes. You can convert PUB to PDF online by uploading a supported Microsoft Publisher .pub file. The converted PDF is easier to share and view across different devices and operating systems.',
  },
  {
    q: 'Can I convert Publisher to PDF without Microsoft Publisher?',
    a: 'Yes. An online Publisher to PDF converter can convert supported .pub files without requiring Microsoft Publisher to be installed on your computer.',
  },
  {
    q: 'What is a PUB file?',
    a: 'A PUB file is a Microsoft Publisher document. Publisher files are commonly used for creating brochures, newsletters, flyers, invitations, catalogs, and other page-layout documents.',
  },
  {
    q: 'What can I use a Publisher to PDF converter for?',
    a: 'You can convert Publisher documents to PDF for sharing, printing, archiving, submitting documents, or viewing them on devices where Microsoft Publisher is not available.',
  },
  {
    q: 'Will my Publisher layout be preserved in the PDF?',
    a: 'The conversion is designed to retain the original page structure, text placement, images, graphics, and overall layout as closely as supported by the source PUB document.',
  },
  {
    q: 'Can I convert a large Publisher file to PDF?',
    a: 'Supported file size and processing limits depend on the converter. For the best result, use a valid .pub document and allow the conversion process to finish before downloading the PDF.',
  },
  {
    q: 'Is the Publisher to PDF converter free?',
    a: 'Yes. FreePDFConvert provides an online Publisher to PDF conversion tool so you can convert supported PUB documents without installing desktop conversion software.',
  },
];

export function FAQ_publisher_to_pdf({ faqs = FAQS, theme }) {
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