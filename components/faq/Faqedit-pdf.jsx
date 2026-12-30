export const FAQS = [
  {
    q: 'How do I edit a PDF online?',
    a: 'Upload your PDF file to the editor, use the available editing tools to add text, images, drawings, signatures, or annotations, then download the edited PDF.',
  },
  {
    q: 'Can I edit a PDF file on Mac?',
    a: 'Yes. You can edit a PDF on Mac using the browser-based PDF editor. Upload the PDF, make your changes, and download the edited document without installing a desktop PDF editor.',
  },
  {
    q: 'How do I edit a PDF file on MacBook?',
    a: 'Open the PDF editor in your browser on your MacBook, upload the PDF document, make your required edits, and download the finished PDF.',
  },
  {
    q: 'Can I edit PDF text online?',
    a: 'Yes. You can add text to PDF pages and make other supported edits directly in the online editor.',
  },
  {
    q: 'Can I edit a PDF without installing software?',
    a: 'Yes. The PDF editor works in a web browser, so you can edit supported PDF documents online without installing a desktop application.',
  },
  {
    q: 'Can I add a signature to a PDF?',
    a: 'Yes. You can add an electronic signature to a PDF using the available signature and drawing tools.',
  },
  {
    q: 'Is this PDF editor free?',
    a: 'Yes. The online PDF editor is available for free.',
  },
];
export function FAQ_edit_pdf({ faqs = FAQS, theme }) {
  const list = faqs?.length ? faqs : HOME_FAQS;

  return (
    <section
      className="py-16 sm:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-[960px] px-5">
        <h2
          id="faq-heading"
          className="mb-8 text-center text-[26px] font-bold text-[#1a1a1a]"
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
                <p className="text-[14px] font-bold leading-snug text-[#1a1a1a]">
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