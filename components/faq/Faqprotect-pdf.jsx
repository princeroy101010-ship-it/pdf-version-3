export const FAQS = [
  {
    q: 'How do I protect a PDF with a password?',
    a: 'Upload your PDF, enter the password you want to use, choose the available permissions, and apply the protection. You can then download the protected PDF file.'
  },
  {
    q: 'Can I password protect a PDF online for free?',
    a: 'Yes. You can protect PDF files online for free using FreePDFConvert. Upload your PDF, set a password, apply the protection, and download the protected document.'
  },
  {
    q: 'Can I protect a PDF from editing, copying, or printing?',
    a: 'Yes. PDF permission settings can be used to restrict actions such as editing, copying content, and printing, depending on the protection options selected.'
  },
  {
    q: 'What encryption is used to protect the PDF?',
    a: 'This PDF protection tool supports AES-based encryption, including AES-256 protection, to help secure the contents of your PDF document.'
  },
  {
    q: 'Can I protect a PDF file without installing software?',
    a: 'Yes. FreePDFConvert works online, so you can protect a PDF file directly in your browser without installing a desktop PDF application.'
  },
  {
    q: 'Is Protect PDF free?',
    a: 'Yes. FreePDFConvert provides free online PDF protection so you can password protect a PDF without paying for a subscription.'
  }
];

export function FAQ_protect_pdf({ faqs = FAQS, theme }) {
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
