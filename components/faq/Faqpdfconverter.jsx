export const FAQS = [
  {
    q: "What is the best free PDF converter?",
    a: "FreePDFConvert is a free online PDF converter that lets you convert documents, spreadsheets, presentations, images, and other supported files to PDF without installing desktop software.",
  },
  {
    q: "Is FreePDFConvert really free?",
    a: "Yes. FreePDFConvert provides online PDF conversion at no cost for supported files. Upload a supported file, convert it, and download the resulting PDF.",
  },
  {
    q: "Can I convert Word documents to PDF for free?",
    a: "Yes. You can convert supported DOC and DOCX Word documents to PDF online for free.",
  },
  {
    q: "Can I convert Excel files to PDF?",
    a: "Yes. Supported XLS and XLSX Excel files can be converted to PDF online.",
  },
  {
    q: "Can I convert PowerPoint to PDF?",
    a: "Yes. Supported PPT and PPTX presentation files can be converted to PDF.",
  },
  {
    q: "Can I convert JPG or PNG images to PDF?",
    a: "Yes. Supported JPG, JPEG, PNG, GIF, BMP, and TIFF image files can be converted to PDF.",
  },
  {
    q: "Can I use a PDF converter on iPhone?",
    a: "Yes. FreePDFConvert is designed to work in modern mobile browsers, so you can use the PDF converter on an iPhone or other supported mobile device without installing desktop software.",
  },
  {
    q: "Do I need to install PDF converter software?",
    a: "No. The converter works online, so supported files can be converted through your web browser without installing traditional PDF converter software.",
  },
  {
    q: "Is an online PDF converter safe to use?",
    a: "FreePDFConvert is designed for secure online file processing. Only upload files you are comfortable processing through an online service, and download your converted PDF after processing.",
  },
  {
    q: "What files can I convert to PDF?",
    a: "Depending on the supported conversion, FreePDFConvert supports formats including DOC, DOCX, XLS, XLSX, PPT, PPTX, JPG, JPEG, PNG, GIF, BMP, TIFF, TXT, RTF, HTML, and other supported file types.",
  },
];

export function FAQ_pdf_converter({ faqs = FAQS, theme }) {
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