export const FAQS = [
  {
    q: 'Can OCR detect handwriting?',

    a: 'Yes. Handwriting OCR can detect and recognize characters in handwritten documents and convert them into editable digital text. Recognition accuracy depends on handwriting style, image quality, language and document layout.'
  },

  {
    q: 'Can OCR read handwriting?',

    a: 'Yes. OCR technology can read many types of handwritten text, including clear printed handwriting and some cursive writing. Clear, well-lit and high-resolution images generally produce better results.'
  },

  {
    q: 'Can OCR recognize handwriting?',

    a: 'Yes. Handwriting recognition uses OCR and related recognition technologies to identify characters and words in handwritten documents and convert them into machine-readable text.'
  },

  {
    q: 'Does OCR work on handwriting?',

    a: 'Yes. OCR can work on handwriting, although handwriting is generally more difficult to recognize than printed text. Clear writing, good contrast and a high-quality scan or photograph can improve recognition results.'
  },

  {
    q: 'Can AI read cursive handwriting?',

    a: 'AI-powered handwriting recognition can recognize many examples of cursive handwriting when the writing is sufficiently clear. Results vary depending on the handwriting style, language, image quality and complexity of the document.'
  },

  {
    q: 'Can OCR read cursive handwriting?',

    a: 'OCR can recognize some cursive handwriting, but cursive is usually more challenging than clearly separated printed characters. Using a sharp, well-lit image can improve recognition.'
  },

  {
    q: 'How do I convert handwriting to text?',

    a: 'Upload a photo, scan or PDF containing handwritten text, select the appropriate language, and run handwriting OCR. The recognized content can then be copied or downloaded as digital text.'
  },

  {
    q: 'What is handwriting OCR?',

    a: 'Handwriting OCR is technology that analyzes handwritten characters in an image or document and converts them into machine-readable and editable text.'
  },

  {
    q: 'How accurate is handwriting OCR?',

    a: 'Accuracy depends on handwriting clarity, image resolution, lighting, contrast, language, writing style and document layout. Clear handwriting in a high-quality image generally produces better results.'
  },

  {
    q: 'Is handwriting OCR free?',

    a: 'Yes. This online handwriting OCR tool is designed to let you convert supported handwritten documents into digital text for free.'
  }
];

export function FAQ_handwriting_ocr({ faqs = FAQS, theme }) {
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