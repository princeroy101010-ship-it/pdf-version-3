export const FAQS = [
  {
    q: 'How do I resize an image?',
    a: 'Upload your image, enter the desired width and height in pixels or choose a percentage scale, keep the aspect ratio locked if you want proportional dimensions, and then download the resized image.',
  },
  {
    q: 'Can I batch resize images online?',
    a: 'Yes. You can upload multiple JPG, PNG, or WEBP images and resize them together using the same width, height, or percentage settings.',
  },
  {
    q: 'How do I resize images without losing quality?',
    a: 'Use dimensions appropriate for the final use, keep the aspect ratio locked, and avoid enlarging a small image more than necessary. For best results, resize images only as much as your project requires.',
  },
  {
    q: 'Can I resize images by pixels?',
    a: 'Yes. Enter the exact width and height in pixels to resize an image to specific dimensions.',
  },
  {
    q: 'Can I resize images by percentage?',
    a: 'Yes. Percentage scaling lets you make an image smaller or larger relative to its original dimensions.',
  },
  {
    q: 'Can I bulk resize images?',
    a: 'Yes. Upload multiple images and apply the same resizing settings to process them together instead of resizing each image individually.',
  },
  {
    q: 'How do I resize images in HTML?',
    a: 'HTML can display an image at a different rendered size using width and height attributes or CSS. If you need to actually create a smaller image file, use an image resizing tool before uploading it to your website.',
  },
  {
    q: 'How do I resize images with CSS?',
    a: 'CSS can change how an image is displayed on a page using width, height, max-width, and related properties. This does not necessarily reduce the original file size. For a smaller file, resize the image itself.',
  },
  {
    q: 'How do I resize images in Canva?',
    a: 'In Canva, you can change the design dimensions or export an image at different dimensions. For a quick standalone image resize, you can also use this online image resizer.',
  },
  {
    q: 'Can I resize images for Shopify?',
    a: 'Yes. Resize product and store images to the dimensions required by your Shopify theme before uploading them. Keeping images appropriately sized can also help avoid unnecessarily large files.',
  },
  {
    q: 'Can I resize images in Photoshop?',
    a: 'Yes. Photoshop includes image size controls for changing pixel dimensions and resolution. For simple resizing of JPG, PNG, or WEBP files, an online image resizer can be faster.',
  },
  {
    q: 'Is this image resizer free?',
    a: 'Yes. You can resize images online for free using this tool.',
  },
];
export function FAQ_resize_images({ faqs = FAQS, theme }) {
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