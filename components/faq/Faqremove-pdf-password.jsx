export const FAQS = [
  {
    q: 'How do I remove a password from a PDF?',
    a: 'Upload your password-protected PDF to this tool and provide the correct password when requested. The tool can then create a copy without the supported password protection.',
  },
  {
    q: 'How to remove PDF password protection online?',
    a: 'Use this online PDF password remover, upload the protected PDF, enter the correct password, and download the resulting PDF without the supported password protection.',
  },
  {
    q: 'Can I remove PDF password without the password?',
    a: 'No. This tool is designed for PDFs you are authorized to access and requires the correct password. It does not bypass or crack an unknown PDF password.',
  },
  {
    q: 'Is this a free PDF password remover?',
    a: 'Yes. You can use this online PDF password remover without installing desktop software. Usage limits, if any, depend on the service configuration.',
  },
  {
    q: 'Can I remove a PDF password online on my phone?',
    a: 'Yes. The tool works in modern mobile browsers, including common iPhone and Android browsers, as long as your device can upload the PDF file.',
  },
  {
    q: 'Can I remove a password from a PDF on Mac?',
    a: 'Yes. You can use this online PDF password remover from a Mac without installing a separate PDF application. Upload the PDF and provide the correct password.',
  },
  {
    q: 'How do I remove a PDF password in Adobe Acrobat?',
    a: 'Adobe Acrobat also provides options for changing or removing PDF security when you have permission and the correct password. The exact menu names can vary by Acrobat version. For a quick online option, you can use this PDF password remover instead.',
  },
  {
    q: 'What is the difference between removing a PDF password and unlocking a PDF?',
    a: 'Removing a PDF password generally means creating a copy that no longer requires the password or has supported password restrictions removed. Unlocking a PDF is often used as a broader term for the same type of task.',
  },
];


export function FAQ_remove_pdf_password({ faqs = FAQS, theme }) {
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


