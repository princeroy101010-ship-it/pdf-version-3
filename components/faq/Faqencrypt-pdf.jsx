export const FAQS = [
  {
    q: 'How do I encrypt a PDF?',
    a: 'Upload your PDF file, choose a password and available encryption options, then start the encryption process. After processing, download the encrypted PDF document.',
  },
  {
    q: 'How do I encrypt a PDF file?',
    a: 'To encrypt a PDF file, upload the document to the PDF encryption tool, set a password, and start the conversion. Download the resulting protected PDF when processing is complete.',
  },
  {
    q: 'How do I encrypt a PDF document?',
    a: 'Upload the PDF document, configure password protection, and encrypt the file. The protected PDF can then be downloaded and shared.',
  },
  {
    q: 'Can I encrypt a PDF with a password?',
    a: 'Yes. You can use password protection to help prevent unauthorized people from opening the PDF. Keep the password private and share it only with intended recipients.',
  },
  {
    q: 'How do I encrypt a PDF for email?',
    a: 'Encrypt the PDF before attaching it to your email. Set a strong password, download the protected PDF, and send the password to the recipient through a separate communication channel.',
  },
  {
    q: 'How do I encrypt a PDF on Mac?',
    a: 'You can encrypt a PDF on Mac using an online PDF encryption tool. Upload the PDF from your Mac, set password protection, encrypt the document, and download the protected file.',
  },
  {
    q: 'Can I encrypt PDF files for free?',
    a: 'Yes, this tool is available for free. Upload your PDF, configure the available protection options, and download the encrypted PDF.',
  },
  {
    q: 'Is my PDF safe when I encrypt it?',
    a: 'Encryption helps protect a PDF from unauthorized access, but you should always use a strong, unique password and avoid sharing the password through the same channel as the protected file.',
  },
];




export function FAQ_encrypt_pdf({ faqs = FAQS, theme }) {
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

