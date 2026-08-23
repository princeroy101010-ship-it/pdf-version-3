





export const FAQS = [
  {
    q: 'How do I convert OpenOffice to PDF?',
    a: 'To convert OpenOffice to PDF, upload your OpenOffice document to our online converter, start the conversion, and download the resulting PDF. The process works directly in your web browser without requiring you to install additional software.',
  },
  {
    q: 'Can I convert OpenOffice to PDF online?',
    a: 'Yes. You can convert OpenOffice to PDF online using FreePDFConvert. Upload your document, start the conversion, and download the PDF when processing is complete.',
  },
  {
    q: 'Is there an OpenOffice to PDF converter online?',
    a: 'Yes. FreePDFConvert provides an online OpenOffice to PDF converter that lets you convert documents through your browser without installing a desktop PDF converter.',
  },
  {
    q: 'How do I change an OpenOffice document to PDF?',
    a: 'Upload the OpenOffice document to this page, click the conversion button, and download the generated PDF. You do not need to manually configure PDF export settings for a basic conversion.',
  },
  {
    q: 'Can I convert OpenOffice to PDF without installing OpenOffice?',
    a: 'Yes. Our online converter is designed to handle the conversion through your browser, so you can convert a supported OpenOffice document without installing OpenOffice on the device you are using.',
  },
  {
    q: 'Can I convert a document to PDF using OpenOffice?',
    a: 'Yes. OpenOffice itself can export documents as PDF using its built-in PDF export functionality. If you prefer an online workflow, you can also upload your document to our OpenOffice to PDF converter.',
  },
  {
    q: 'Can I use the OpenOffice to PDF converter on Windows and Mac?',
    a: 'Yes. The converter works through modern web browsers, so you can use it on Windows, macOS, Linux, and other supported desktop operating systems.',
  },
  {
    q: 'Is the OpenOffice to PDF converter free?',
    a: 'You can use FreePDFConvert to convert OpenOffice documents to PDF online without creating an account. Available conversion limits and file-processing rules are shown by the tool when applicable.',
  },
  {
    q: 'Can I convert OpenOffice to PDF on a Chromebook?',
    a: 'Yes. Because the converter runs in a web browser, you can use it on a Chromebook as long as the browser and file-upload functionality are supported.',
  },
];


export function FAQ_openoffice_to_pdf({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;
  const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="jpg-to-pdf-faq"
    >
      <div>
        <h2
          id="jpg-to-pdf-faq"
          className="mb-8 text-2xl font-bold" style={{color:primaryColor}}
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