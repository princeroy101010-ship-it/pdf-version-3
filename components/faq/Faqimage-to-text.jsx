export const FAQS = [
  {
    q: 'How do I convert an image to text?',
    a: 'Upload your JPG, PNG, WEBP, JPEG, or BMP image to the image to text converter. The OCR system automatically detects the text in the image and converts it into editable text that you can copy or download.',
  },
  {
    q: 'How can I convert image to text online?',
    a: 'Use an online image to text converter such as this tool. Upload your image, wait for OCR text extraction to finish, then copy or download the extracted text.',
  },
  {
    q: 'Can I convert a photo to text?',
    a: 'Yes. You can convert photos containing printed or clearly visible text into editable text. The result depends on image quality, text clarity, lighting, orientation, and the type of font used.',
  },
  {
    q: 'Can I extract text from a screenshot?',
    a: 'Yes. You can upload screenshots from phones, computers, websites, applications, documents, and messages to extract the visible text.',
  },
  {
    q: 'What is image to text OCR?',
    a: 'Image to text OCR uses optical character recognition to detect characters and words inside an image and convert them into machine-readable, editable text.',
  },
  {
    q: 'Is this image to text converter free?',
    a: 'Yes. You can use this image to text converter online without installing desktop software.',
  },
  {
    q: 'Can I convert image to text on a phone?',
    a: 'Yes. The converter works in modern mobile browsers, so you can upload an image from an iPhone, Android phone, tablet, or other supported device.',
  },
  {
    q: 'Can I convert an image to text in Word?',
    a: 'Yes. First extract the text from the image using the converter, then copy the resulting text and paste it into Microsoft Word or another document editor.',
  },
];

export function FAQ_image_to_text({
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