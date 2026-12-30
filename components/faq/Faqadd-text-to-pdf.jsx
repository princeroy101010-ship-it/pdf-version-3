export const FAQS = [
  {
    q: 'How do I add text to a PDF?',
    a: 'Upload your PDF, select the text tool, click where you want the text to appear, type your text, position it on the page, and download the edited PDF.',
  },
  {
    q: 'How do I add text to a PDF file online?',
    a: 'Upload the PDF to the online editor, choose the text tool, place a text box on the page, enter your text, and download the updated PDF file.',
  },
  {
    q: 'How do I add text to a PDF document?',
    a: 'Open your PDF in the editor, select the text tool, click on the document where you want to type, and save or download the completed PDF.',
  },
  {
    q: 'Can I add a text box to a PDF?',
    a: 'Yes. You can place a text box on a PDF page and enter text wherever it is needed.',
  },
  {
    q: 'Can I type text on a PDF online for free?',
    a: 'Yes. You can add text to a PDF online without installing desktop PDF editing software.',
  },
  {
    q: 'Can I add text to a PDF on a phone?',
    a: 'Yes. The PDF editor can be used from a modern mobile browser to add text to PDF pages.',
  },
  {
    q: 'Can I add text to more than one page?',
    a: 'Yes. You can add text to the pages where you need it and then download the updated PDF document.',
  },
];

export function FAQ_add_text_to_pdf({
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