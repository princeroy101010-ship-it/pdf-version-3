export const FAQS = [
  {
    q: 'How to convert PNG to PDF?',
    a: 'Upload or drag and drop your PNG image into the PNG to PDF converter above. If you have multiple PNG images, add them in the order you want them to appear. Choose your preferred layout or orientation, start the conversion, and download the resulting PDF.',
  },
  {
    q: 'How to convert PNG to PDF online?',
    a: 'You can convert PNG to PDF online without installing desktop software. Upload your PNG file to the converter, adjust the available PDF settings, convert the image, and download your PDF document.',
  },
  {
    q: 'How to change PNG to PDF?',
    a: 'To change a PNG image to PDF, upload the PNG to the converter, start the PNG to PDF conversion, and download the generated PDF file.',
  },
  {
    q: 'How to convert a PNG to PDF?',
    a: 'Select your PNG image or drag it into the converter. The tool converts the PNG image into a PDF document that you can download after processing.',
  },
  {
    q: 'How to turn PNG to PDF?',
    a: 'Upload your PNG image to the PNG to PDF converter and start the conversion. Your PNG will be turned into a PDF document that can be downloaded to your device.',
  },
  {
    q: 'How to make PNG to PDF?',
    a: 'To make a PDF from a PNG image, upload the PNG file, choose your preferred page settings if available, convert the file, and download the resulting PDF.',
  },
  {
    q: 'How to convert from PNG to PDF?',
    a: 'Upload one or more PNG images, arrange them if needed, and select the conversion option. The converter creates a PDF from your PNG files for download.',
  },
  {
    q: 'How to save PNG to PDF?',
    a: 'Upload your PNG image to the converter and convert it to PDF. When processing is complete, use the download option to save the new PDF file to your device.',
  },
  {
    q: 'How can I convert PNG to PDF?',
    a: 'The easiest way is to use an online PNG to PDF converter. Add your PNG image, start the conversion, and download the generated PDF.',
  },
  {
    q: 'How do I convert PNG to PDF?',
    a: 'Drag and drop your PNG file into the converter or select it from your device. Convert the image and download the PDF when the conversion finishes.',
  },
  {
    q: 'Can I convert multiple PNG images into one PDF?',
    a: 'Yes. Add multiple PNG images to the converter and arrange them in the order you want. The images can then be combined into a single PDF document.',
  },
  {
    q: 'Does PNG to PDF preserve transparency?',
    a: 'PNG files can contain transparent areas. The converter handles PNG transparency when creating the PDF, with the final appearance depending on the PDF page background and conversion settings.',
  },
  {
    q: 'Can I convert PNG to PDF for free?',
    a: 'Yes. This PNG to PDF converter is designed for free online conversion. You can upload your PNG files, convert them to PDF, and download the result.',
  },
  {
    q: 'Can I convert PNG to PDF without installing software?',
    a: 'Yes. The converter works through your web browser, so you do not need to install a desktop PNG to PDF application.',
  },
];
export function FAQ_png_to_pdf({ faqs = FAQS, theme }) {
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