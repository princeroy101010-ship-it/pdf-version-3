export const FAQS = [
  {
    q: 'How to convert a WEBP to PDF?',
    a: 'Upload your WEBP image to the converter above, arrange the file if needed, and start the conversion. The tool creates a PDF that you can download when processing is complete.',
  },
  {
    q: 'How to change WEBP to PDF?',
    a: 'To change a WEBP image to PDF, upload the WEBP file to this WEBP to PDF converter and start the conversion. You can then download the resulting PDF document.',
  },
  {
    q: 'How to convert WEBP to PDF online?',
    a: 'Open the WEBP to PDF converter, upload your WEBP image or images, arrange them if necessary, and convert them directly in your browser without installing desktop conversion software.',
  },
  {
    q: 'Can I convert multiple WEBP images to one PDF?',
    a: 'Yes. You can upload multiple WEBP images and arrange their order before converting them into a PDF document.',
  },
  {
    q: 'Can I turn WEBP into PDF for free?',
    a: 'Yes, if the free conversion provided by this tool is available to you, you can convert WEBP images into PDF without purchasing desktop software.',
  },
  {
    q: 'What is a WEBP file?',
    a: 'WEBP is an image format developed by Google that supports efficient compression while maintaining good image quality. It is commonly used for images on websites.',
  },
];

export function FAQ_webp_to_pdf({ faqs = FAQS, theme }) {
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