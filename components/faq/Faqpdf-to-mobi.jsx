export const FAQS = [
  {
    q: "How do I convert PDF to MOBI?",
    a: "Upload your PDF file to the PDF to MOBI converter, start the conversion, and download the resulting MOBI file when processing is complete.",
  },
  {
    q: "Can I convert PDF to MOBI online?",
    a: "Yes. You can convert a PDF to MOBI directly from your browser without manually converting the file with desktop software.",
  },
  {
    q: "Can I convert PDF to MOBI for free?",
    a: "If the converter is available without a paid conversion requirement, you can convert your PDF to MOBI without purchasing desktop conversion software. Any file-size or usage limits are shown by the converter.",
  },
  {
    q: "Can I convert a PDF to Kindle MOBI?",
    a: "A converted MOBI file can be used with software or devices that support the MOBI format. Compatibility can vary by Kindle model and software version, so check the requirements of your target device before transferring the file.",
  },
  {
    q: "Will images in my PDF be converted to MOBI?",
    a: "Supported images can be included in the converted MOBI file. Complex PDF layouts, tables, columns, fonts, and positioned graphics may not reproduce exactly because PDF and MOBI use different document layouts.",
  },
  {
    q: "Will the PDF layout stay exactly the same after conversion?",
    a: "Not necessarily. PDF uses a fixed page layout, while MOBI is designed for eBook reading and can use reflowable text. Text, headings, images, tables, and complex page layouts may change during conversion.",
  },
];


export function FAQ_pdf_to_mobi({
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