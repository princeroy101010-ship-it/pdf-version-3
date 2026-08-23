export const FAQS = [
  {
    q: 'How do I remove the background from an image?',
    a: 'Upload your image to the background remover. The tool automatically detects the main subject and removes the surrounding background. Preview the result and download the image with a transparent background.',
  },
  {
    q: 'Can I remove a background from an image for free?',
    a: 'Yes. You can remove the background from supported images online for free using this background remover.',
  },
  {
    q: 'How do I remove the background from a photo?',
    a: 'Upload your photo, let the background remover detect the subject, review the result, and download the image with the background removed.',
  },
  {
    q: 'Can I remove the background from a picture online?',
    a: 'Yes. Upload a picture to the online background remover and the tool will automatically isolate the main subject and remove the background.',
  },
  {
    q: 'Can I make the background transparent?',
    a: 'Yes. The tool can create a transparent background so the subject can be used in designs, product listings, documents, presentations, and other projects.',
  },
  {
    q: 'Can I remove the background from a product photo?',
    a: 'Yes. Background removal is useful for product photography, ecommerce images, catalogs, marketplaces, and promotional graphics.',
  },
  {
    q: 'Can I remove the background from a portrait?',
    a: 'Yes. The background remover is designed to detect people and separate the main subject from the surrounding background.',
  },
  {
    q: 'What image formats are supported?',
    a: 'This tool supports JPG, PNG, and WEBP images.',
  },
  {
    q: 'Does the background remover work online?',
    a: 'Yes. You can use the background remover directly in your web browser without installing desktop image-editing software.',
  },
  {
    q: 'Can I replace the removed background?',
    a: 'If your editor supports background replacement, you can use a transparent result and place the subject over a white, colored, or custom background.',
  },
  {
    q: 'Is this background remover free?',
    a: 'Yes. The tool is available online for free for supported image files.',
  },
];



export function FAQ_remove_background({ faqs = FAQS, theme }) {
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

