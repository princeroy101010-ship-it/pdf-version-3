export 
const FAQS = [
  {
    q: 'How do I sign a PDF?',
    a: 'Upload your PDF, choose a signature method, place your signature on the document, and download the signed PDF. You can draw, type, or upload your signature.',
  },
  {
    q: 'How do I electronically sign a PDF?',
    a: 'Upload the PDF document, create or upload your electronic signature, position it on the required page, and download the completed PDF.',
  },
  {
    q: 'How can I sign PDF documents with an electronic signature?',
    a: 'Use the PDF signer above to upload your document and add an electronic signature directly to the PDF. You can position the signature before downloading the signed file.',
  },
  {
    q: 'Can I sign a PDF online for free?',
    a: 'Yes. You can use this online PDF signer to add a signature to a PDF without installing desktop software.',
  },
  {
    q: 'Can I digitally sign a PDF?',
    a: 'You can add an electronic signature to a PDF using the signing tool above. A visual electronic signature is different from a certificate-based digital signature, which uses cryptographic credentials.',
  },
  {
    q: 'How do I sign a PDF electronically?',
    a: 'Upload your PDF, create or upload your signature, place it on the document, and download the signed PDF.',
  },
  {
    q: 'Is this PDF signer free?',
    a: 'Yes. The online PDF signing tool is available to use for free.',
  },
  {
    q: 'Are electronic signatures legally binding?',
    a: 'Electronic signatures can be legally valid in many jurisdictions, but their legal effect depends on the country or region, document type, and applicable electronic-signature laws. This tool does not provide legal advice.',
  },
];


export function FAQ_sign_pdf({ faqs = FAQS, theme }) {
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