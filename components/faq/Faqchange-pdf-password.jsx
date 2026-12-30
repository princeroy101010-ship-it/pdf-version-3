export const FAQS = [
  {
    q: 'How do I change my PDF password?',
    a: 'Upload your password-protected PDF, enter the current password, choose a new password, and create the updated PDF. You must have the correct current password and permission to modify the document.',
  },

  {
    q: 'How to change a PDF password online?',
    a: 'You can change a PDF password online by uploading the protected PDF, entering its current password, setting a new password, and downloading the updated PDF.',
  },

  {
    q: 'Can I change the password on a PDF file?',
    a: 'Yes. If you know the existing password and have permission to modify the document, you can replace the current PDF password with a new one.',
  },

  {
    q: 'How do I change a password-protected PDF file?',
    a: 'Upload the password-protected PDF to the tool, enter the current password, set a new password, and download the newly protected PDF file.',
  },

  {
    q: 'How do I change a password-protected PDF to a normal PDF?',
    a: 'If by normal PDF you mean a PDF that no longer requires a password, use a PDF password removal tool instead. This page is specifically for changing an existing PDF password.',
  },

  {
    q: 'How do I change PDF password protection?',
    a: 'To change PDF password protection, provide the current password and replace it with a new password. The new PDF will use the updated password settings supported by the tool.',
  },

  {
    q: 'Can I change a PDF password on mobile?',
    a: 'Yes. You can use the online PDF password tool from a supported mobile browser. Upload the PDF, enter the current password, set the new password, and download the updated file.',
  },

  {
    q: 'How do I change a PDF password in Adobe Reader?',
    a: 'Adobe Acrobat provides PDF security and password options depending on the version and license. If you want a browser-based alternative, you can use this online PDF password tool when you know the existing password.',
  },

  {
    q: 'How do I change a PDF password in Preview on Mac?',
    a: 'On supported macOS workflows, Preview can be used for some PDF security tasks. For a browser-based option, upload your authorized PDF here and use the current password to set a new one.',
  },

  {
    q: 'Is this PDF password changer free?',
    a: 'The online PDF password changer is available to use for free, subject to any usage limits or service restrictions shown by the tool.',
  },
];

export function FAQ_change_pdf_password({ faqs = FAQS, theme }) {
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