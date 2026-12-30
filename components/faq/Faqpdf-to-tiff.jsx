export const FAQS = [
  {
    q: 'How to convert PDF to TIFF?',
    a: 'Upload your PDF file to the converter, choose your TIFF output settings if available, start the conversion, and download the resulting TIFF file. Each PDF page can be rendered as a TIFF image, and multi-page output can be used when supported by the converter.',
  },
  {
    q: 'Can I convert PDF to TIFF online?',
    a: 'Yes. You can convert a PDF to TIFF online without installing desktop software. Upload your PDF, convert it with the online PDF to TIFF converter, and download the TIFF output.',
  },
  {
    q: 'How do I change a PDF to TIFF?',
    a: 'To change a PDF to TIFF, upload the PDF to this converter and start the conversion. The PDF pages are rendered into TIFF image format for download.',
  },
  {
    q: 'Can I convert a PDF to a TIFF image?',
    a: 'Yes. PDF pages can be converted into TIFF images. TIFF is useful when you need high-quality raster images for scanning, archiving, printing, document workflows, or image processing.',
  },
  {
    q: 'Can I convert PDF to TIFF format?',
    a: 'Yes. This PDF to TIFF converter converts PDF documents into TIFF format and is designed for high-quality image output.',
  },
  {
    q: 'Can I convert PDF to TIFF for free?',
    a: 'Yes, you can use the online PDF to TIFF converter for free, subject to the file and usage limits of the service.',
  },
  {
    q: 'Can a PDF be converted into a multi-page TIFF?',
    a: 'Yes. When multi-page TIFF output is supported, multiple PDF pages can be stored in a single TIFF file rather than creating a separate image for every page.',
  },
  {
    q: 'Can I convert PDF to TIFF at 300 DPI?',
    a: 'If the converter provides DPI or resolution controls, select 300 DPI before converting. A higher DPI generally produces a larger TIFF file with more raster detail.',
  },
];

export function FAQ_pdf_to_tiff({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="pdf-to-tiff-faq"
    >
      <div>
        <h2
          id="pdf-to-tiff-faq"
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