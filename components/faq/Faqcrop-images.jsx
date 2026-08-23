export const FAQS = [
  {
    q: 'How do I crop an image online?',
    a: 'Upload your image, select the area you want to keep, choose an aspect ratio or custom dimensions if needed, and download the cropped image.',
  },
  {
    q: 'Can I crop images online for free?',
    a: 'Yes. You can use this online image cropper to crop supported images without installing desktop software.',
  },
  {
    q: 'What image formats can I crop?',
    a: 'You can crop JPG, PNG, and WEBP images with the online crop tool.',
  },
  {
    q: 'Can I crop an image to 1:1, 4:3, or 16:9?',
    a: 'Yes. Use the crop controls to create common aspect ratios such as square 1:1, 4:3, and widescreen 16:9 crops.',
  },
  {
    q: 'Can I crop a photo to a custom size?',
    a: 'Yes. You can specify custom crop dimensions when you need a particular width and height.',
  },
  {
    q: 'Does cropping reduce image quality?',
    a: 'Cropping removes pixels outside the selected area. The remaining image can retain its original quality depending on the output and conversion settings.',
  },
  {
    q: 'Can I crop images for social media?',
    a: 'Yes. You can use custom dimensions or common aspect ratios to prepare images for different social media layouts.',
  },
  {
    q: 'Is this image cropper free?',
    a: 'Yes. The crop image tool is available online without requiring desktop image-editing software.',
  },
];

export function FAQ_crop_images({ faqs = FAQS, theme }) {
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

