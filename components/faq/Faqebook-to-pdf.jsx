export const FAQS = [
  {
    q: 'How do I convert an eBook to PDF?',
    a: 'To convert an eBook to PDF, upload your eBook to the converter above and start the conversion. When processing is complete, download the resulting PDF file. The process does not require desktop software or an account.',
  },

  {
    q: 'How to convert eBooks to PDF online?',
    a: 'You can convert eBooks to PDF online by uploading your supported eBook file to our converter, starting the conversion, and downloading the resulting PDF. The process is designed to work directly in a web browser.',
  },

  {
    q: 'Is there a free eBook to PDF converter?',
    a: 'Yes. FreePDFConvert provides an online eBook to PDF converter that you can use without creating an account. Upload your file, convert it, and download the PDF.',
  },

  {
    q: 'Can I convert an eBook to PDF without installing software?',
    a: 'Yes. The online converter handles the conversion through your browser, so you do not need to install a desktop eBook or PDF conversion application.',
  },

  {
    q: 'Can I convert multiple eBooks to PDF?',
    a: 'The converter processes files according to the current upload and conversion limits shown in the tool. For multiple books, convert each supported file separately unless batch conversion is enabled for your account or tool.',
  },

  {
    q: 'Will my eBook formatting be preserved?',
    a: 'The converter is designed to retain the important structure and content of supported eBooks when creating the PDF. Exact pagination and visual layout can vary because eBooks use reflowable layouts while PDF uses fixed pages.',
  },

  {
    q: 'Can I read the converted eBook PDF on my phone?',
    a: 'Yes. PDF files can be opened on most modern smartphones, tablets, computers, and other devices using a compatible PDF reader.',
  },

  {
    q: 'Can I print an eBook after converting it to PDF?',
    a: 'Yes. Once your eBook has been converted to PDF, the resulting file can be opened in a PDF reader and printed if you have the necessary rights to print the content.',
  },

  {
    q: 'Can I convert a DRM-protected eBook to PDF?',
    a: 'DRM restrictions may prevent conversion of protected eBooks. Only convert files that you are authorized to process and that are supported by the converter.',
  },

  {
    q: 'Is it safe to convert an eBook online?',
    a: 'File security depends on the service and its processing policies. FreePDFConvert is designed to process uploaded files for conversion and should only be used with documents you are comfortable uploading to an online service.',
  },
];
export function FAQ_ebook_to_pdf({ faqs = FAQS, theme }) {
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
          className="mb-8 text-center text-[26px] font-bold text-[#1a1a1a]"style={{ color: primaryColor }}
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