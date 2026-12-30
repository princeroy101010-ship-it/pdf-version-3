export 
const FAQS = [
  {
    q: 'How do I unlock a PDF?',
    a:
      'Upload your protected PDF to the Unlock PDF tool, enter the document password if one is required, and start the unlock process. Once processing is complete, download the unlocked PDF.'
  },
  {
    q: 'How can I unlock a PDF file?',
    a:
      'Upload the PDF file you are authorized to unlock. If the PDF requires an open password, enter the correct password and then unlock the document. You can download the resulting PDF after processing.'
  },
  {
    q: 'How do I unlock a secured PDF file?',
    a:
      'To unlock a secured PDF file, upload it to the tool and provide the valid document password when required. The tool can remove supported PDF security and permission restrictions from documents you are authorized to modify.'
  },
  {
    q: 'How do I unlock a PDF without a password?',
    a:
      'Some PDFs only have permission restrictions and do not require an open password. In those cases, supported restrictions may be removed. If a PDF requires an unknown open password, you should obtain the password or permission from the document owner rather than attempting to bypass it.'
  },
  {
    q: 'Can I unlock PDF files online?',
    a:
      'Yes. You can unlock supported PDF files online without installing desktop software. Upload the document, provide the valid password when required, and download the unlocked PDF.'
  },
  {
    q: 'Can I unlock a PDF document for printing or editing?',
    a:
      'If the PDF contains supported permission restrictions, unlocking it can restore permitted actions such as printing, copying, or editing.'
  },
  {
    q: 'Is the Unlock PDF tool free?',
    a:
      'Yes. FreePDFConvert provides this PDF unlock tool online at no cost.'
  },
  {
    q: 'Is my PDF safe while unlocking?',
    a:
      'Your PDF is processed through the tool session. Only upload documents you are authorized to process and avoid uploading confidential files when your organization requires a specific approved document-processing environment.'
  }
];


export function FAQ_unlock_pdf({ faqs = FAQS, theme }) {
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