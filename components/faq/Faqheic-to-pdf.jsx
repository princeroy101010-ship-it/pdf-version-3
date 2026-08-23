export const FAQS = [
  {
    q: 'How to convert HEIC to PDF?',
    a: 'Upload your HEIC or HEIF photos to the converter, arrange them in the order you want, and start the conversion. Your images will be combined into a downloadable PDF document.',
  },
  {
    q: 'How do I convert a HEIC to PDF?',
    a: 'Upload the HEIC image to this free online HEIC to PDF converter and start the conversion. After processing is complete, download the resulting PDF file.',
  },
  {
    q: 'Can I convert HEIC to PDF for free?',
    a: 'Yes. You can use this HEIC to PDF converter online for free without installing desktop conversion software.',
  },
  {
    q: 'How do I convert HEIC to PDF on iPhone?',
    a: 'Save or select your HEIC photos on your iPhone, open the HEIC to PDF converter in your browser, upload the photos, and convert them to PDF. The resulting PDF can then be downloaded or shared.',
  },
  {
    q: 'How do I convert HEIC to PDF on Mac?',
    a: 'Open the HEIC to PDF converter in a browser on your Mac, upload your HEIC or HEIF photos, convert them to PDF, and download the resulting document.',
  },
  {
    q: 'How do I convert HEIC to PDF on Windows?',
    a: 'Upload your HEIC or HEIF photos using a supported browser on Windows, convert them to PDF, and download the finished document. No dedicated HEIC-to-PDF application is required.',
  },
  {
    q: 'Can I convert multiple HEIC photos into one PDF?',
    a: 'Yes. Upload multiple HEIC or HEIF images and convert them into a single multi-page PDF. You can arrange the photos in the desired page order before conversion.',
  },
  {
    q: 'What is the difference between HEIC and HEIF?',
    a: 'HEIF is an image container format, while HEIC is a common HEIF image format used by Apple devices. Both HEIC and HEIF files can be converted into PDF when supported by the converter.',
  },
  {
    q: 'Will converting HEIC to PDF reduce image quality?',
    a: 'The conversion is designed to preserve the visual quality of the source photos as closely as possible while placing them into a standard PDF document.',
  },
  {
    q: 'Can I convert .HEIC files to PDF online?',
    a: 'Yes. Files using the .heic extension can be uploaded to the online converter and converted into PDF without installing additional conversion software.',
  },
];


export function FAQ_heic_to_pdf({ faqs = FAQS, theme }) {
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