export const FAQS = [
  {
    q: 'How do I convert images online?',
    a: 'Upload your image files to the online image converter, select the output format you want, and start the conversion. You can then download the converted images.',
  },
  {
    q: 'How do I convert images to JPG?',
    a: 'Upload your images, select JPG as the output format, and start the conversion. The converted JPG files can then be downloaded to your device.',
  },
  {
    q: 'How do I convert images to PNG?',
    a: 'Upload your images to the converter, choose PNG as the output format, and convert the files. Your converted PNG images will be ready to download.',
  },
  {
    q: 'How do I convert images to WEBP?',
    a: 'Upload your images, select WEBP as the target format, and start the conversion. WEBP is useful for websites because it can provide efficient image compression.',
  },
  {
    q: 'Can I convert multiple images at once?',
    a: 'Yes. You can upload multiple image files and convert them in a batch instead of converting each image individually.',
  },
  {
    q: 'Is the image converter free?',
    a: 'Yes. This online image converter is available as a free browser-based conversion tool.',
  },
  {
    q: 'Which image formats can I convert?',
    a: 'The converter supports popular image formats including JPG, PNG, WEBP, GIF, TIFF, BMP and HEIC, depending on the formats enabled by the converter.',
  },
  {
    q: 'Can I convert images on Windows?',
    a: 'Yes. You can use the image converter from a modern web browser on Windows without installing separate image conversion software.',
  },
  {
    q: 'Can I convert images on Mac?',
    a: 'Yes. The converter works in modern web browsers on Mac, allowing you to convert supported image files online.',
  },
  {
    q: 'What is the best format for website images?',
    a: 'WEBP is often a useful choice for websites because it can provide good visual quality with relatively small file sizes. JPG and PNG are also widely supported and remain useful for different types of images.',
  },
];
export function FAQ_convert_images({ faqs = FAQS, theme }) {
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

