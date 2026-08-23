export const FAQS = [
  {
    q: 'How do I add a watermark to a PDF?',
    a: 'Upload your PDF, enter the watermark text, choose the watermark position and adjust its opacity. Apply the watermark and download the updated PDF document.',
  },
  {
    q: 'How do you add a watermark to PDF?',
    a: 'You can add a watermark to a PDF online by uploading the document, entering your watermark text, adjusting the position and transparency, and then downloading the watermarked PDF.',
  },
  {
    q: 'How do I add a watermark to a PDF document?',
    a: 'Upload your PDF document to the online watermark tool, enter your watermark text, customize the opacity and position, then apply the watermark and download the finished PDF.',
  },
  {
    q: 'How do I add a watermark in PDF?',
    a: 'Upload your PDF and use the watermark settings to add custom text to the document. You can adjust the watermark position and opacity before downloading the PDF.',
  },
  {
    q: 'Can I add a watermark to a PDF for free?',
    a: 'Yes. You can use this online PDF watermark tool to add a text watermark to a PDF without paying for the basic watermarking feature.',
  },
  {
    q: 'Can I change the position and transparency of a PDF watermark?',
    a: 'Yes. You can customize the watermark position and adjust its opacity so it appears clearly without unnecessarily covering the document content.',
  },
  {
    q: 'Can I watermark a PDF document online?',
    a: 'Yes. Upload your PDF document directly in the browser, customize the watermark, apply it, and download the watermarked PDF online.',
  },
];
export function FAQ_add_watermark({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="autocad-to-pdf-faq"
    >
      <div>
        <h2
          id="autocad-to-pdf-faq"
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