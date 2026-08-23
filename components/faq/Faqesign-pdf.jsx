export const FAQS = [
  {
    q: 'What is eSign PDF?',
    a: 'eSign PDF lets you add an electronic signature to a PDF document online. You can upload a PDF, add your signature and other required information, review the document, and download the signed PDF.',
  },
  {
    q: 'How do I eSign a PDF?',
    a: 'Upload your PDF, add your electronic signature or signature information, place it on the document, review the completed PDF, and download the signed file.',
  },
  {
    q: 'How to eSign PDF documents online?',
    a: 'To eSign PDF documents online, upload the document, add your electronic signature and any required details such as your name or date, position the information on the page, and download the completed PDF.',
  },
  {
    q: 'Can I eSign a PDF for free?',
    a: 'Yes. This eSign PDF tool is available online for free. Upload your PDF, add the required signature information, and download the completed document.',
  },
  {
    q: 'Can I sign a PDF online without installing software?',
    a: 'Yes. You can use the online eSign PDF tool directly in a supported web browser without installing a desktop PDF application.',
  },
  {
    q: 'How do I electronically sign a PDF?',
    a: 'Upload the PDF document, create or add your electronic signature, position the signature where it is required, check the completed document, and download the signed PDF.',
  },
  {
    q: 'How do I eSign a PDF document?',
    a: 'Open the eSign PDF tool, upload your PDF document, add your signature and other required information, then download the signed PDF after reviewing it.',
  },
  {
    q: 'How do I eSign a PDF on Mac?',
    a: 'On Mac, open the eSign PDF tool in a supported browser, upload your PDF, add your electronic signature, position it on the document, and download the signed PDF.',
  },
  {
    q: 'How do I eSign a PDF in Chrome?',
    a: 'Open the eSign PDF tool in Chrome, upload your PDF document, add your electronic signature, place it on the required page, and download the completed PDF.',
  },
  {
    q: 'How do I eSign a PDF on Android?',
    a: 'On Android, open the eSign PDF tool in a supported mobile browser, upload your PDF, add your signature, review the document, and download the signed PDF.',
  },
  {
    q: 'Are electronic signatures legally binding?',
    a: 'Electronic signatures can be legally valid in many jurisdictions, but the legal effect depends on the applicable laws, the type of document, and the circumstances of the transaction. Check the requirements that apply to your situation.',
  },
  {
    q: 'What is the difference between eSign PDF and Sign PDF?',
    a: 'Both tools can be used to add signatures to PDF documents. eSign PDF focuses on electronic signing workflows and signature information, while a basic Sign PDF workflow may focus primarily on placing a signature on a document.',
  },
];


export function FAQ_esign_to_pdf({ faqs = FAQS, theme }) {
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

