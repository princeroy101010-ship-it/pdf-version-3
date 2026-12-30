export const FAQS = [
  {
    q: 'How do I rotate an image?',
    a: 'Upload your image to the rotate image tool, choose the rotation direction or angle, preview the result, and download the rotated image. You can rotate an image by 90°, 180°, or 270°.',
  },
  {
    q: 'Can I rotate an image online for free?',
    a: 'Yes. You can rotate images online for free using this browser-based image rotator. Upload an image, rotate it, and download the result without installing image-editing software.',
  },
  {
    q: 'Can I rotate an image 90 degrees?',
    a: 'Yes. You can rotate an image 90 degrees clockwise or counter-clockwise. You can also rotate images 180° or 270° when needed.',
  },
  {
    q: 'Can I rotate multiple images at once?',
    a: 'Yes. Multiple images can be uploaded and rotated together, making the tool useful for processing several photos quickly.',
  },
  {
    q: 'How do I rotate an image in Word?',
    a: 'In Microsoft Word, select the image, open the Picture Format options, and use Rotate to turn the image. If you only need to rotate the actual image file, you can use this online image rotator instead.',
  },
  {
    q: 'How do I rotate an image in Photoshop?',
    a: 'In Photoshop, you can rotate an image using the Image Rotation options or transform tools. For a quick rotation without opening Photoshop, upload the image to this online image rotator.',
  },
  {
    q: 'How do I rotate an image in Canva?',
    a: 'In Canva, select the image and use the rotation control to turn it. If you need a rotated image file quickly, you can also use this online rotate image tool.',
  },
  {
    q: 'How do I rotate an image in GIMP?',
    a: 'In GIMP, use the Rotate tool or the image transformation options to change the image orientation. For simple 90°, 180°, or 270° rotations, this online image rotator provides a faster alternative.',
  },
  {
    q: 'How do I rotate an image on an iPhone?',
    a: 'On an iPhone, open the photo in the Photos app, choose Edit, select Crop, and use the rotate control. You can also use this online image rotator when you need to rotate and download an image file.',
  },
  {
    q: 'Does rotating an image reduce its quality?',
    a: 'Image rotation itself does not require changing the visual dimensions, but the final file can be affected by the image format and processing method. This tool is designed to preserve image quality during rotation.',
  },
  {
    q: 'Can I rotate JPG, PNG and WEBP images?',
    a: 'Yes. The tool supports JPG, PNG and WEBP images for online rotation.',
  },
  {
    q: 'Is this image rotator free?',
    a: 'Yes. You can use the image rotator for free to rotate and flip supported image files online.',
  },
];

export function FAQ_rotate_images({ faqs = FAQS, theme }) {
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