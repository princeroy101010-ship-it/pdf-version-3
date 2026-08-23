// components/Faqdata.jsx

export const FAQS = [
  {
    q: 'How do I convert ZIP to PDF?',
    a: 'Upload your ZIP file to the ZIP to PDF converter, let the tool extract the supported files inside the archive, choose the available PDF output option, and download the converted PDF.',
  },
  {
    q: 'How do I convert a ZIP file to PDF online?',
    a: 'You can convert a ZIP file to PDF online by uploading the ZIP archive to the converter. The tool processes the supported files inside the archive and creates PDF output without requiring desktop software.',
  },
  {
    q: 'Can I convert ZIP to PDF for free?',
    a: 'Yes. You can use this ZIP to PDF converter online without paying for the basic conversion.',
  },
  {
    q: 'What files can be converted from a ZIP to PDF?',
    a: 'The converter can process the file types supported by the conversion engine. Supported files are extracted from the ZIP archive and converted according to the available PDF conversion options.',
  },
  {
    q: 'Can I convert multiple files inside a ZIP to PDF?',
    a: 'Yes. A ZIP archive can contain multiple files. The converter processes the supported files inside the archive according to the available output options.',
  },
  {
    q: 'How do I turn a ZIP file into a PDF?',
    a: 'Upload the ZIP file, allow the archive to be processed, and download the resulting PDF output. You do not need to manually extract every supported file first.',
  },
  {
    q: 'Is this a ZIP to PDF converter online?',
    a: 'Yes. This page provides an online ZIP to PDF conversion tool that you can use directly from your web browser.',
  },
];


export function FAQ_zip_to_pdf({ faqs = FAQS, theme }) {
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