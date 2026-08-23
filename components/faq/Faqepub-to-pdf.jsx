export 
const FAQS = [
  {
    q: 'How to convert EPUB to PDF?',
    a: 'Upload your EPUB file to the EPUB to PDF converter, choose your PDF settings if available, click Convert to PDF, and download the resulting PDF file.',
  },
  {
    q: 'How can I convert EPUB to PDF?',
    a: 'You can convert an EPUB to PDF online by uploading the EPUB eBook to this converter and selecting Convert to PDF. The converted PDF can then be downloaded to your device.',
  },
  {
    q: 'How do you convert EPUB to PDF?',
    a: 'To convert EPUB to PDF, upload your EPUB book, start the conversion, and download the generated PDF. The process runs directly in your browser.',
  },
  {
    q: 'Can I convert EPUB to PDF for free?',
    a: 'Yes. This EPUB to PDF converter is available online for free with no subscription required.',
  },
  {
    q: 'How to change EPUB to PDF?',
    a: 'Upload the EPUB file, start the EPUB to PDF conversion, and download the resulting PDF document. No desktop conversion software is required.',
  },
  {
    q: 'Can I convert an EPUB book to PDF on my phone?',
    a: 'Yes. You can use the online EPUB to PDF converter from a supported mobile browser on Android or iPhone without installing desktop software.',
  },
  {
    q: 'Are images preserved when converting EPUB to PDF?',
    a: 'Images and illustrations contained in the EPUB are preserved in the converted PDF when supported by the source EPUB and its layout.',
  },
  {
    q: 'Can I convert a large EPUB file to PDF?',
    a: 'Large EPUB files can be converted when they meet the converter limits. Processing time depends on the file size, number of chapters, images, and device.',
  },
];



export function FAQ_epub_to_pdf({ faqs = FAQS, theme }) {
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

