export const FAQS = [
  {
    q: 'What does flatten PDF mean?',
    a: 'Flattening a PDF converts interactive elements such as fillable form fields and supported annotations into static page content. This means those elements are no longer separately interactive in the flattened PDF.'
  },
  {
    q: 'How do I flatten a PDF online?',
    a: 'Upload your PDF to FreePDFConvert, choose the Flatten PDF option, and download the resulting flattened document. The process is designed to make supported interactive PDF elements static.'
  },
  {
    q: 'Is flattening a PDF the same as making it uneditable?',
    a: 'Flattening makes form fields and supported annotations non-interactive, but it does not guarantee that the entire PDF can never be edited. Specialized PDF editors may still modify the resulting page content.'
  },
  {
    q: 'Why should I flatten a PDF before printing?',
    a: 'Flattening can help preserve the appearance of form fields and annotations as part of the page content when sharing, printing, or submitting a PDF.'
  },
  {
    q: 'Can I flatten a PDF for free?',
    a: 'Yes. You can use this free online PDF flattening tool to flatten a PDF without installing desktop software.'
  },
  {
    q: 'How do I flatten a PDF in Adobe Acrobat?',
    a: 'Adobe Acrobat provides PDF workflows for flattening form fields and annotations. If you simply need to flatten a PDF online, you can upload it to this FreePDFConvert tool instead.'
  },
  {
    q: 'Can I flatten a PDF without Adobe Acrobat?',
    a: 'Yes. You do not need Adobe Acrobat to flatten a PDF with this online tool. Upload your PDF and create a flattened version directly in your browser.'
  },
  {
    q: 'Does flattening a PDF change the original file?',
    a: 'No. The original file on your device is not replaced by the online conversion. You download a separate flattened PDF.'
  }
];

export function FAQ_flatten_pdf({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="extract-pdf-images-faq"
    >
      <div>
        <h2
          id="extract-pdf-images-faq"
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