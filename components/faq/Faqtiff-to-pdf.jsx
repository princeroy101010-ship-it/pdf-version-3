export const FAQS = [
  {
    q: 'How to convert TIFF to PDF?',
    a: 'Upload your TIFF or TIF file to the converter above. If you have multiple files, arrange them in the order you want. Start the conversion and download the resulting PDF when processing is complete.',
  },
  {
    q: 'How to convert TIFF to PDF online?',
    a: 'You can convert TIFF to PDF online by uploading your TIFF or TIF file to the converter, starting the conversion, and downloading the generated PDF. No desktop TIFF conversion software is required.',
  },
  {
    q: 'How to turn a TIFF into a PDF?',
    a: 'Upload the TIFF image or TIFF document to the converter, start the TIFF to PDF conversion, and download the resulting PDF file.',
  },
  {
    q: 'How to change TIFF to PDF?',
    a: 'To change a TIFF file to PDF, upload the TIFF or TIF file to the converter and start the conversion. The tool creates a PDF document from your TIFF file.',
  },
  {
    q: 'How to convert from TIFF to PDF?',
    a: 'Select your TIFF or TIF file, upload it to the converter, and start the conversion. After processing finishes, download the converted PDF.',
  },
  {
    q: 'How do I convert a TIFF file to PDF?',
    a: 'The easiest way is to upload the TIFF file to an online TIFF to PDF converter. Start the conversion and download the resulting PDF document.',
  },
  {
    q: 'How to convert a TIFF to PDF?',
    a: 'Upload the TIFF image to the converter, choose any available output settings, convert the file, and download your PDF.',
  },
  {
    q: 'Can I convert a multi-page TIFF to PDF?',
    a: 'Yes. Multi-page TIFF files can be converted into PDF documents while keeping their pages in the resulting PDF, provided the source TIFF contains multiple pages.',
  },
  {
    q: 'Can I convert multiple TIFF files into one PDF?',
    a: 'Yes. Upload multiple TIFF or TIF images and arrange them in the desired order. They can then be combined into a single PDF document.',
  },
  {
    q: 'Can I convert TIF to PDF?',
    a: 'Yes. TIF is another commonly used file extension for TIFF images. Upload your .tif file and convert it to PDF using the converter above.',
  },
  {
    q: 'What is the difference between TIFF and TIF?',
    a: 'TIFF and TIF generally refer to the same Tagged Image File Format. The .tif extension is a shorter version of the .tiff extension.',
  },
  {
    q: 'Can I convert TIFF to PDF for free?',
    a: 'Yes. You can use this online TIFF to PDF converter to convert supported TIFF and TIF files without installing a desktop conversion application.',
  },
  {
    q: 'Can I convert TIFF to PDF on Windows?',
    a: 'Yes. You can convert TIFF to PDF on Windows using the online converter in a modern web browser. Upload your TIFF file, convert it, and download the PDF.',
  },
  {
    q: 'Can I convert TIFF to PDF on Mac?',
    a: 'Yes. The online converter can be used from a modern browser on Mac. Upload your TIFF or TIF file and download the converted PDF after processing.',
  },
  {
    q: 'Are TIFF files deleted after conversion?',
    a: 'If your conversion service deletes uploaded files and generated results after processing, files are not retained permanently. Only use this statement if it accurately reflects your current file-retention policy.',
  },
];
export function FAQ_tiff_to_pdf({ faqs = FAQS, theme }) {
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