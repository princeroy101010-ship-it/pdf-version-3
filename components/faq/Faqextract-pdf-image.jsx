export const FAQS = [
  {
    q: "How do I extract images from a PDF?",
    a: "Upload your PDF to the Extract Images from PDF tool, start the extraction process, and download the images found in the document. The tool is designed to extract images without requiring desktop PDF software.",
  },
  {
    q: "Can I extract images from PDF online?",
    a: "Yes. You can extract images from a PDF online using your web browser. Upload the PDF, start the extraction, and download the resulting image files.",
  },
  {
    q: "How do I extract an image from a PDF?",
    a: "Upload the PDF containing the image you need, run the image extraction tool, and download the extracted image. If the PDF contains multiple images, the tool can return the available images from the document.",
  },
  {
    q: "How do I extract images from a PDF for free?",
    a: "You can use FreePDFConvert's online PDF image extractor to extract images from supported PDF files without installing additional software.",
  },
  {
    q: "Can I extract multiple images from a PDF?",
    a: "Yes. If a PDF contains multiple embedded images, the extractor can identify the available images so they can be downloaded separately.",
  },
  {
    q: "Does extracting an image from a PDF reduce its quality?",
    a: "Image quality depends on how the image was stored in the original PDF. When an embedded image can be extracted directly, the extraction does not require re-compressing the image as part of the extraction process.",
  },
  {
    q: "Can I extract images from a PDF on Windows or Mac?",
    a: "Yes. You can use the online PDF image extractor from a supported browser on Windows or Mac without installing a separate PDF application.",
  },
  {
    q: "Can I extract images from a PDF on iPhone?",
    a: "You can use the online extractor from a supported mobile browser. Upload the PDF, run the extraction, and download the available images.",
  },
];
export function FAQ_extract_pdf_images({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="extract-pdf-images-faq"
    >
      <div>
        <h2
          id="extract-pdf-images-faq"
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