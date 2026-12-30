export const FAQS = [
  {
    q: 'How do I convert PPTX to PDF?',
    a: 'Upload your PPTX PowerPoint presentation, choose your conversion settings, and start the conversion. Your presentation will be converted into a PDF that you can download.',
  },

  {
    q: 'Can I convert PPT to PDF?',
    a: 'Yes. You can convert both PPT and PPTX PowerPoint presentation files to PDF.',
  },

  {
    q: 'How do I convert PowerPoint to PDF?',
    a: 'Upload your PowerPoint presentation in PPT or PPTX format, start the conversion, and download the resulting PDF file.',
  },

  {
    q: 'Can I convert PPTX to PDF without PowerPoint?',
    a: 'Yes. This online PPTX to PDF converter allows you to convert PowerPoint presentations without installing Microsoft PowerPoint on your device.',
  },

  {
    q: 'Will my PowerPoint slides keep their layout?',
    a: 'The conversion is designed to preserve the presentation layout, slide structure, images, graphics, and formatting as accurately as possible.',
  },

  {
    q: 'Can I convert a PPTX presentation on my phone?',
    a: 'Yes. You can upload a PPTX or PPT presentation from a supported mobile browser and convert it to PDF online.',
  },

  {
    q: 'What is the difference between PPT and PPTX?',
    a: 'PPT is the older PowerPoint presentation format, while PPTX is the newer XML-based PowerPoint format. Both formats can be converted to PDF.',
  },

  {
    q: 'Is the PPTX to PDF converter free?',
    a: 'You can use this online converter to convert supported PowerPoint presentations to PDF without installing desktop conversion software.',
  },
];

export function FAQ_ppt_to_pdf({ faqs = FAQS, theme }) {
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
          className="mb-8 text-center text-[26px] font-bold text-[#1a1a1a]" style={{color:primaryColor}}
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
                <p className="text-[14px] font-bold leading-snug text-[#1a1a1a]" style={{color:primaryColor}}>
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