// components/Faqdata.jsx

export const HOME_FAQS = [
  {
    q: "What can I convert with FreePDFConvert?",
    a:
      "FreePDFConvert lets you convert files to and from PDF, including Word, Excel, PowerPoint, JPG and PNG. You can also use online tools to merge, split and compress PDF files.",
  },
  {
    q: "How do I convert a PDF to Word?",
    a:
      "Upload your PDF to the PDF to Word converter, start the conversion and download the resulting Word document. The process works online without requiring desktop software.",
  },
  {
    q: "How do I convert a JPG or image to PDF?",
    a:
      "Choose the JPG to PDF converter, upload your image and start the conversion. Your image will be converted into a PDF that you can download.",
  },
  {
    q: "How do I convert a Word document to PDF?",
    a:
      "Upload your Word document to the Word to PDF converter and start the conversion. Once processing is complete, you can download your PDF file.",
  },
  {
    q: "Is FreePDFConvert free to use?",
    a:
      "Yes. FreePDFConvert provides free online PDF conversion and PDF tools without requiring you to install desktop PDF software.",
  },
  {
    q: "Are my files safe when I use the PDF converter?",
    a:
      "Files are processed through the conversion service and are not intended to be permanently stored. Files are automatically removed after processing according to our file-handling policy.",
  },
  {
    q: "Do I need to install software to convert PDF files?",
    a:
      "No. FreePDFConvert works in your web browser, so you can convert PDF and document files without installing a desktop PDF converter.",
  },
  {
    q: "Can I convert PDF files on my phone?",
    a:
      "Yes. FreePDFConvert works in modern web browsers on phones, tablets, Windows, Mac and other supported devices with an internet connection.",
  },
];

export function FAQ({ faqs = HOME_FAQS, theme }) {
  const list = faqs?.length ? faqs : HOME_FAQS;
const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="py-16 sm:py-20 bg-[#FDF0EC]"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-[960px] px-5">
        <h2
          id="faq-heading"
          className="mb-8 text-center text-[26px] font-bold " style={{color:primaryColor}}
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
                <p className="text-[14px] font-bold leading-snug " style={{color:primaryColor}}>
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