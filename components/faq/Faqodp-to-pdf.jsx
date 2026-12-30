export const FAQS = [
  {
    q: 'How to convert ODP to PDF?',
    a: 'Upload your ODP presentation to the converter, click Convert to PDF, and download the resulting PDF file. You do not need to install OpenOffice or LibreOffice.',
  },
  {
    q: 'How do I convert ODP to PDF?',
    a: 'To convert an ODP file to PDF, upload the ODP presentation, start the conversion, and download the generated PDF. The converter is designed to preserve the presentation layout and formatting.',
  },
  {
    q: 'How do I convert an ODP file into PDF?',
    a: 'Upload your ODP file to the online ODP to PDF converter and select the conversion option. After processing finishes, download the PDF presentation.',
  },
  {
    q: 'Can I convert ODP to PDF online?',
    a: 'Yes. You can convert an ODP presentation to PDF online without installing OpenOffice or LibreOffice on your computer.',
  },
  {
    q: 'Is there a free ODP to PDF converter?',
    a: 'Yes. This online ODP to PDF converter is free to use for converting ODP presentation files into PDF documents.',
  },
  {
    q: 'How to change ODP to PDF?',
    a: 'The easiest way to change an ODP presentation to PDF is to upload the ODP file to the converter, start the conversion, and download the PDF output.',
  },
  {
    q: 'Can I convert an ODP file from LibreOffice to PDF?',
    a: 'Yes. ODP files created with LibreOffice Impress can be converted to PDF. The PDF output is designed for easy sharing, viewing, and printing.',
  },
  {
    q: 'Can I convert an ODP file from OpenOffice to PDF?',
    a: 'Yes. ODP presentations created with OpenOffice Impress are supported by the ODP to PDF converter.',
  },
];


export function FAQ_odp_to_pdf({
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