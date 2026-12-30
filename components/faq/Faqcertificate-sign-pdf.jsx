export const FAQS = [
  {
    q: 'How do I digitally sign a PDF with a certificate?',
    a:
      'Upload your PDF, provide your PKCS#12 digital certificate (.p12 or .pfx), enter the certificate password when required, and apply the certificate signature. You can then download the digitally signed PDF.',
  },
  {
    q: 'What is a certificate-based PDF signature?',
    a:
      'A certificate-based PDF signature uses a digital certificate to cryptographically sign a PDF. The certificate can help verify the signer and detect changes made to the document after signing.',
  },
  {
    q: 'Can I sign a PDF with a digital certificate?',
    a:
      'Yes. This tool is designed for certificate-based PDF signing using supported PKCS#12 certificate files such as .p12 and .pfx.',
  },
  {
    q: 'What certificate formats can I use to sign a PDF?',
    a:
      'This tool supports standard PKCS#12 certificate containers, including .p12 and .pfx files. Your certificate may contain an X.509 certificate and its corresponding private key.',
  },
  {
    q: 'What is the difference between eSign PDF and certificate signing?',
    a:
      'An electronic signature can represent a person’s approval or intent to sign. A certificate-based digital signature uses cryptographic certificate technology to help authenticate the signer and detect document changes.',
  },
  {
    q: 'Can I digitally sign a PDF with a PFX certificate?',
    a:
      'Yes, when the PFX file contains a compatible certificate and private key. Upload the PDF and PFX certificate, then provide the certificate password when required.',
  },
  {
    q: 'Can I digitally sign a PDF with a P12 certificate?',
    a:
      'Yes. PKCS#12 .p12 certificate files are supported for certificate-based PDF signing when they contain the required certificate and private key.',
  },
  {
    q: 'Will a certificate-signed PDF show that the document was changed?',
    a:
      'A properly implemented digital signature can help detect changes made after signing. The exact validation result depends on the certificate, signature format, PDF viewer, and document changes.',
  },
  {
    q: 'Is Certificate Sign PDF free?',
    a:
      'The certificate PDF signing tool is available online for free, subject to the current limits and capabilities of the service.',
  },
];
export function FAQ_certificate_sign_pdf({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="autocad-to-pdf-faq"
    >
      <div>
        <h2
          id="autocad-to-pdf-faq"
          className="mb-8 text-2xl font-bold" style={{ color: primaryColor }}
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