export const FAQS = [
  {
    q: 'What is OCR image to text?',
    a: 'OCR image to text uses optical character recognition to detect letters and words inside an image and convert them into editable digital text.'
  },
  {
    q: 'How do I extract text from an image?',
    a: 'Upload your JPG, PNG, WEBP or TIFF image to the OCR image to text converter, choose the recognition language, run OCR, and then copy or download the extracted text.'
  },
  {
    q: 'Can I OCR a JPG image?',
    a: 'Yes. JPG and JPEG images can be processed with OCR to extract readable text from photos, documents, screenshots and scanned pages.'
  },
  {
    q: 'Can I convert a PNG image to text?',
    a: 'Yes. Upload a PNG image and use OCR to recognize the text contained in the image.'
  },
  {
    q: 'Is this OCR image to text converter free?',
    a: 'Yes. You can use the online OCR image to text converter to extract text from supported images without installing desktop OCR software.'
  },
  {
    q: 'What is OCR image scanning?',
    a: 'OCR image scanning identifies characters in a scanned image or photograph and converts them into machine-readable, editable text.'
  },
  {
    q: 'Can OCR extract text from photos?',
    a: 'Yes. OCR can recognize text in clear photos of documents, receipts, books, signs, screenshots and other printed material. Results are generally better when the image is sharp, well lit and contains clearly visible text.'
  },
  {
    q: 'How accurate is image OCR?',
    a: 'OCR accuracy depends on image quality, font, language, contrast, orientation and layout. Clear, high-resolution images with strong contrast generally produce better results.'
  }
];

export function FAQ_ocr_image({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="merge-pdf-faq"
    >
      <div>
        <h2
          id="merge-pdf-faq"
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