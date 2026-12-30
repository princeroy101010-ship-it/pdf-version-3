export const FAQS = [
  {
    q: 'How do I decrypt a PDF?',
    a:
      'Upload your protected PDF file to the Decrypt PDF tool, provide the required password when prompted, start the decryption process, and download the resulting PDF file.'
  },
  {
    q: 'How do I decrypt a PDF file?',
    a:
      'To decrypt a PDF file, upload it to the tool, enter the password if the document requires one, and start the decryption process. Once complete, download the decrypted PDF.'
  },
  {
    q: 'How do I decrypt an encrypted PDF file?',
    a:
      'Upload the encrypted PDF file, provide the password required to open or process the document, and start decryption. The tool creates a decrypted copy that you can download.'
  },
  {
    q: 'Can I decrypt a PDF document online?',
    a:
      'Yes. You can decrypt a supported PDF document online without installing desktop software. Upload the PDF, provide the required password, and download the decrypted document.'
  },
  {
    q: 'Can I decrypt a PDF without a password?',
    a:
      'A password-protected PDF generally requires the correct password to decrypt it. This tool is intended for documents you are authorized to access and does not bypass unknown passwords.'
  },
  {
    q: 'Can I decrypt a PDF with a password?',
    a:
      'Yes. If you know the password for the protected PDF, enter it when requested and start the decryption process.'
  },
  {
    q: 'Does decrypting a PDF reduce its quality?',
    a:
      'Decryption itself does not intentionally reduce the visual quality of the PDF. The resulting file is created from the document data processed by the converter.'
  },
  {
    q: 'Can I decrypt a PDF for free?',
    a:
      'Yes. You can use this PDF decryptor for free to process supported PDF documents.'
  },
  {
    q: 'Can I decrypt a PDF online?',
    a:
      'Yes. The tool works online, so you can decrypt supported PDF files without installing additional PDF software.'
  },
  {
    q: 'Can I decrypt a PDF on Mac or Windows?',
    a:
      'Yes. The online PDF decryptor can be used from modern browsers on Mac, Windows, and other supported devices.'
  }
];




export function FAQ_decrypt_pdf({ faqs = FAQS, theme }) {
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

