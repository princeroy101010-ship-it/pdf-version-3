export const FAQS = [
  {
    q: 'How do I verify a PDF signature?',
    a: 'Upload your signed PDF to the PDF signature verification tool. The tool checks the digital signature information available in the document and shows the verification result.',
  },
  {
    q: 'How do I verify a digital signature in PDF?',
    a: 'To verify a digital signature in PDF, upload the signed PDF and review its digital signature and certificate information. This helps you determine whether the signature information is valid and whether the signed document has been modified.',
  },
  {
    q: 'Can I verify a PDF signature online?',
    a: 'Yes. You can verify a PDF signature online by uploading a signed PDF to this verification tool. No desktop PDF application is required for the online check.',
  },
  {
    q: 'How do I verify a signature in a PDF document?',
    a: 'Upload the PDF document containing the digital signature. The verification process checks the signature information contained in the PDF and provides the available verification status.',
  },
  {
    q: 'What does PDF signature verification check?',
    a: 'PDF signature verification can check the digital signature information, certificate information, and document integrity associated with a signed PDF.',
  },
  {
    q: 'Can I verify a PDF digital signature for free?',
    a: 'Yes. You can use this online PDF signature verification tool for free to check a signed PDF.',
  },
  {
    q: 'What is the difference between a PDF signature and a digital signature?',
    a: 'A digital signature uses cryptographic information and a digital certificate to help verify the signer and document integrity. A visual signature image or typed name alone does not provide the same cryptographic verification.',
  },
  {
    q: 'Can a modified PDF still have a valid digital signature?',
    a: 'A change to a digitally signed PDF can affect its signature or document-integrity status. The verification result helps identify whether the signed document and its signature information remain consistent.',
  },
];

export function Faq_verify_signature({ faqs = FAQS, theme }) {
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