export const FAQS = [
  {
    q: 'How do I add a header and footer to a PDF?',
    a: 'Upload your PDF, enter the header or footer text you want to add, configure the available settings, apply the changes, and download the updated PDF.',
  },
  {
    q: 'Can I add a header and footer to a PDF online?',
    a: 'Yes. This online PDF tool lets you add header and footer text directly from your browser without needing a desktop PDF editor.',
  },
  {
    q: 'Can I add page numbers to a PDF header or footer?',
    a: 'Yes, when page-number functionality is available in the tool settings, you can use it to place page numbers in the header or footer area of your PDF.',
  },
  {
    q: 'Can I add a date to a PDF header or footer?',
    a: 'Yes, the tool supports header and footer content such as document dates when the corresponding date option is available in the editor.',
  },
  {
    q: 'Can I add a header to only part of a PDF?',
    a: 'If page-range controls are available in the editor, you can apply the header or footer to the pages you select. Otherwise, the tool applies the configured content according to its available page settings.',
  },
  {
    q: 'Can I add both a header and a footer to the same PDF?',
    a: 'Yes. You can enter header and footer content separately and apply them to your PDF as part of the same editing workflow.',
  },
  {
    q: 'Is this PDF header and footer tool free?',
    a: 'The tool is available online without requiring a paid desktop PDF editor. Any usage or file-size limits shown in the editor apply.',
  },
];
export function FAQ_add_header_footer_to_pdf({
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