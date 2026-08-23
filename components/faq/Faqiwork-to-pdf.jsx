export const FAQS = [
  {
    q: 'How do I convert iWork Pages to PDF?',
    a: 'To convert an iWork Pages document to PDF, upload your Pages file to the iWork to PDF converter, start the conversion, and download the resulting PDF. You do not need to install additional PDF software.',
  },
  {
    q: 'How do I convert iWork to PDF?',
    a: 'Upload an Apple iWork file such as a Pages document, Numbers spreadsheet, or Keynote presentation. Start the conversion and download the resulting PDF when processing is complete.',
  },
  {
    q: 'Can I convert iWork Pages to PDF online?',
    a: 'Yes. You can convert supported iWork Pages files to PDF online without opening the document in a desktop PDF application. Upload the file, convert it, and download the PDF.',
  },
  {
    q: 'Can I convert iWork Keynote to PDF?',
    a: 'Yes. Supported Keynote files can be converted to PDF. The presentation is exported as PDF pages so the slides can be viewed, shared, or printed using standard PDF software.',
  },
  {
    q: 'Can I convert an iWork Numbers file to PDF?',
    a: 'Yes. Supported Apple Numbers files can be converted to PDF for easier sharing, viewing, and printing on devices that may not have Numbers installed.',
  },
  {
    q: 'What iWork files can I convert to PDF?',
    a: 'This converter supports common Apple iWork document types including Pages, Numbers, and Keynote files. Select the supported file from your device and upload it to begin.',
  },
  {
    q: 'Can I convert iWork files to PDF without a Mac?',
    a: 'Yes. An online iWork to PDF converter can be used from a supported web browser, so you do not need to use a Mac just to create a PDF from a supported iWork file.',
  },
  {
    q: 'Can I convert iWorks to PDF?',
    a: 'Yes. If you are searching for an iWorks to PDF converter, the tool is designed for supported Apple iWork documents such as Pages, Numbers, and Keynote files.',
  },
  {
    q: 'Is the iWork to PDF converter free?',
    a: 'Yes. FreePDFConvert provides this iWork to PDF conversion tool online without requiring you to purchase desktop PDF software.',
  },
  {
    q: 'Can I use the iWork to PDF converter on Windows?',
    a: 'Yes. The conversion tool runs online, so you can use it from a modern browser on Windows and other supported operating systems without installing Apple iWork.',
  },
  {
    q: 'Can I use the converted PDF for printing?',
    a: 'Yes. PDF files are designed for consistent viewing and printing across devices. Your converted document can be opened with a standard PDF reader and printed when needed.',
  },
  {
    q: 'Are my uploaded iWork files secure?',
    a: 'Files uploaded for conversion are processed by the service to generate the requested PDF. Avoid uploading confidential documents unless the service terms and privacy policy meet your requirements.',
  },
];

export function FAQ_iwork_to_pdf({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="iwork-to-pdf-faq"
    >
      <div>
        <h2
          id="iwork-to-pdf-faq"
          className="mb-8 text-2xl font-bold"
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