export const FAQS = [
  {
    q: 'How do I rotate a PDF?',
    a: 'Upload your PDF, select the page or pages you want to rotate, choose the desired rotation angle, and download the updated PDF.'
  },
  {
    q: 'Can I rotate individual PDF pages?',
    a: 'Yes. You can rotate individual pages without rotating the entire PDF document.'
  },
  {
    q: 'Can I rotate all pages in a PDF?',
    a: 'Yes. You can rotate all PDF pages when you need to change the orientation of the complete document.'
  },
  {
    q: 'How can I rotate a PDF and save it?',
    a: 'Upload the PDF, rotate the required pages, apply the changes, and download the resulting PDF. The new page orientation is saved in the downloaded file.'
  },
  {
    q: 'Can I permanently rotate a PDF?',
    a: 'Yes. The rotated orientation is applied to the PDF so the downloaded document keeps the new page orientation.'
  },
  {
    q: 'Can I rotate a PDF online for free?',
    a: 'Yes. FreePDFConvert lets you rotate PDF pages online without installing a desktop PDF application.'
  },
  {
    q: 'Can I rotate a PDF 90 degrees?',
    a: 'Yes. You can rotate PDF pages by 90 degrees clockwise or counter-clockwise depending on the available rotation controls.'
  },
  {
    q: 'Does rotating a PDF change the original file?',
    a: 'No. Your original file remains unchanged. The rotation is applied to the processed PDF that you download.'
  }
];


export function FAQ_rotate_pdf({ faqs = FAQS, theme }) {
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

