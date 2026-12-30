export const FAQS = [
  {
    q: "How to convert JPG to PDF on Windows 10?",
    a: "To convert JPG to PDF on Windows 10, open the FreePDFConvert JPG to PDF tool in your browser, upload your JPG image, start the conversion, and download the resulting PDF. No desktop software installation is required.",
  },
  {
    q: "How to convert JPG to PDF on Windows 11?",
    a: "On Windows 11, upload your JPG or JPEG image to the FreePDFConvert JPG to PDF converter, start the conversion, and download your PDF file when processing is complete.",
  },
  {
    q: "How to convert JPG to PDF on Android?",
    a: "On Android, open the JPG to PDF converter in a mobile browser, select a JPG or JPEG image from your device, start the conversion, and download the resulting PDF. You do not need to install a separate app.",
  },
  {
    q: "How to convert a JPG to PDF on Mac?",
    a: "On Mac, open the JPG to PDF converter in your browser and upload your JPG or JPEG image. Start the conversion and download the resulting PDF file when it is ready.",
  },
  {
    q: "How to save a picture as a PDF?",
    a: "To save a picture as a PDF, upload the JPG or JPEG image to the FreePDFConvert JPG to PDF converter and start the conversion. The resulting PDF can then be downloaded and saved to your device.",
  },
  {
    q: "How to change a photo to PDF?",
    a: "You can change a photo to PDF by uploading the JPG or JPEG image to the online converter, starting the conversion, and downloading the generated PDF file.",
  },
  {
    q: "How to make a photo a PDF?",
    a: "Upload your photo to the JPG to PDF converter, start the conversion, and download the resulting PDF. The process works directly in a modern web browser.",
  },
  {
    q: "Can I convert multiple JPG images into one PDF?",
    a: "Yes. You can upload multiple supported JPG or JPEG images and convert them into PDF files using the online converter. When multiple-file conversion is supported by the tool, the images can be processed together.",
  },
  {
    q: "Is the JPG to PDF converter free?",
    a: "Yes. FreePDFConvert provides online PDF conversion tools that can be used without installing desktop PDF software or creating an account.",
  },
  {
    q: "Do I need to install software to convert JPG to PDF?",
    a: "No. The JPG to PDF converter works through your web browser, so you can convert supported images without installing a desktop PDF application.",
  },
];
export function FAQ_jpg_to_pdf({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="jpg-to-pdf-faq"
    >
      <div>
        <h2
          id="jpg-to-pdf-faq"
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