export const FAQS = [
  {
    q: 'How do I convert PPT to images?',
    a: 'Upload your PPT or PPTX PowerPoint presentation, choose JPG or PNG, and start the conversion. Each PowerPoint slide is converted into a separate image that you can download as a ZIP file.'
  },
  {
    q: 'Can I convert PowerPoint to JPG?',
    a: 'Yes. You can convert PPT and PPTX PowerPoint presentations into JPG images. Each slide is exported as an individual JPG image.'
  },
  {
    q: 'Can I convert PowerPoint to PNG?',
    a: 'Yes. Select PNG as the output format to convert each PowerPoint slide into a separate PNG image.'
  },
  {
    q: 'Can I convert PPTX to images?',
    a: 'Yes. The converter supports both PPT and PPTX PowerPoint presentations and can export their slides as JPG or PNG images.'
  },
  {
    q: 'Will each PowerPoint slide become a separate image?',
    a: 'Yes. Each slide is rendered as an individual JPG or PNG image and the converted images can be downloaded together as a ZIP file.'
  },
  {
    q: 'Is the PPT to Images converter free?',
    a: 'Yes. You can convert PPT and PPTX presentations to JPG or PNG images online for free.'
  }
];

export function FAQ_ppt_to_images({ faqs = FAQS, theme }) {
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