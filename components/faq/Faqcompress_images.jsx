export const FAQS = [
  {
    q: 'How do I compress images online?',
    a: 'Upload your JPG, PNG, or WebP images, choose the available compression option, start the compression process, and download the smaller files.',
  },
  {
    q: 'How can I compress images without losing quality?',
    a: 'Use moderate image compression to reduce unnecessary file data while preserving visual quality. The best compression level depends on the original image format, dimensions, and contents.',
  },
  {
    q: 'Can I compress multiple images at once?',
    a: 'Yes. You can upload multiple supported images and compress them together when batch image compression is available.',
  },
  {
    q: 'How do I compress images on Mac?',
    a: 'You can compress images on Mac directly in your browser. Upload the images, choose the compression option, process them, and download the smaller files without installing desktop software.',
  },
  {
    q: 'Does Discord compress images?',
    a: 'Discord may process uploaded images depending on the image, upload method, and platform. If you need control over the final file size, compress the image before uploading it.',
  },
  {
    q: 'Does Google Photos compress images?',
    a: 'Google Photos can process photos differently depending on the storage quality setting and upload options. If you need a smaller file before uploading, compress the image first.',
  },
  {
    q: 'What image formats can I compress?',
    a: 'This image compressor supports common formats including JPG, JPEG, PNG, and WebP.',
  },
  {
    q: 'Is image compression free?',
    a: 'Yes. You can compress images online for free using this tool.',
  },
];

export function FAQ_compress_images({ faqs = FAQS, theme }) {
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