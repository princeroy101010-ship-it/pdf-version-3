export const FAQS = [
  {
    q: 'How do I compress a PDF?',
    a: 'Upload your PDF to the compressor, choose the compression level you need, apply compression, and download the smaller PDF. The process is designed to reduce file size while keeping important text and document content readable.'
  },
  {
    q: 'Can I compress a PDF online for free?',
    a: 'Yes. You can compress a PDF online for free with FreePDFConvert without installing desktop software.'
  },
  {
    q: 'How can I compress a PDF to 200KB?',
    a: 'Upload your PDF and choose a stronger compression level to reduce its file size. The final size depends on the original PDF, its images, fonts and other embedded content.'
  },
  {
    q: 'How can I compress a PDF to 100KB?',
    a: 'Upload the PDF and use a higher compression level. Reaching 100KB depends on the original file size and the amount of content that can be optimized.'
  },
  {
    q: 'How can I compress a PDF to 300KB?',
    a: 'Upload your PDF, select an appropriate compression level and download the compressed version. PDFs with large images generally have more room for size reduction.'
  },
  {
    q: 'How can I compress a PDF to 500KB?',
    a: 'Upload your PDF and select a compression level that reduces the file toward your target size. The achievable result depends on the original PDF contents.'
  },
  {
    q: 'How do I compress PDF documents for email?',
    a: 'Compress the PDF before attaching it to your email. Reducing the file size can make the document easier to upload and send when an email service has attachment-size limits.'
  },
  {
    q: 'How do I compress a PDF on Mac?',
    a: 'You can compress a PDF online from a Mac browser. Upload the PDF, choose your compression level, process the file and download the smaller PDF.'
  },
  {
    q: 'How do I compress a PDF on iPhone?',
    a: 'Open the PDF compressor in your iPhone browser, upload the PDF, select the compression level and download the compressed file.'
  },
  {
    q: 'Can I compress a PDF without losing quality?',
    a: 'PDF compression can reduce file size while preserving readable text and document structure. The amount of quality change depends on the compression level and the images contained in the PDF.'
  },
  {
    q: 'What does compress PDF mean?',
    a: 'Compressing a PDF means reducing the file size by optimizing content such as images, embedded resources and other data while keeping the document usable.'
  },
  {
    q: 'Is PDF compression safe?',
    a: 'PDF compression should preserve the document content needed for normal use. Avoid uploading documents containing highly sensitive information unless you are comfortable using the service.'
  }
];
export function FAQ_compress_pdf({ faqs = FAQS, theme }) {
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