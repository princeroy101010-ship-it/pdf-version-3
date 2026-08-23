export const FAQS = [
  {
    q: "How do I convert images to PPT?",
    a:
      "Upload your JPG, PNG, or WEBP images, arrange them in your preferred order, and start the conversion. Each image is placed on its own PowerPoint slide. When the conversion finishes, download the generated PPTX file."
  },

  {
    q: "Can I convert multiple images to PPT at once?",
    a:
      "Yes. You can upload multiple supported image files and convert them into a single PowerPoint presentation. Each image becomes a separate slide."
  },

  {
    q: "Can I convert JPG images to PowerPoint?",
    a:
      "Yes. JPG images can be converted to a PowerPoint PPTX presentation. Each uploaded JPG image is placed on an individual slide."
  },

  {
    q: "Can I convert PNG images to PPT?",
    a:
      "Yes. PNG images are supported. Upload your PNG files and convert them into a PowerPoint presentation with one image per slide."
  },

  {
    q: "Can I convert WEBP images to PowerPoint?",
    a:
      "Yes. WEBP images are supported by the converter and can be included in a PowerPoint PPTX presentation."
  },

  {
    q: "Will each image become a separate PowerPoint slide?",
    a:
      "Yes. Each uploaded image is automatically placed on its own PowerPoint slide and scaled to fit the slide."
  },

  {
    q: "Can I edit the PowerPoint file after converting images?",
    a:
      "Yes. The generated PPTX file can be opened and edited in Microsoft PowerPoint and other compatible presentation applications."
  },

  {
    q: "Is the images to PPT converter free?",
    a:
      "Yes. FreePDFConvert provides this images to PPT conversion tool online at no cost."
  }
];


export function FAQ_images_to_ppt({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="images-to-ppt-faq"
    >
      <div>
        <h2
          id="images-to-ppt-faq"
          className="mb-8 text-2xl font-bold"style={{ color: primaryColor }}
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