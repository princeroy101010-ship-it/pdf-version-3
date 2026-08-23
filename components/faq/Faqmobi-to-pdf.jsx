export const FAQS = [
  {
    q: 'How to convert MOBI to PDF?',
    a: 'Upload your MOBI file to the converter, click Convert to PDF, wait for the conversion to finish, and then download the resulting PDF file.',
  },
  {
    q: 'Can you convert MOBI to PDF?',
    a: 'Yes. You can convert a supported MOBI ebook to PDF directly with this online MOBI to PDF converter.',
  },
  {
    q: 'How do I convert MOBI to PDF?',
    a: 'Choose or upload your .mobi ebook, start the conversion, and download the generated PDF when processing is complete.',
  },
  {
    q: 'How to change MOBI to PDF?',
    a: 'Changing a MOBI file to PDF means converting the ebook into a PDF document. Upload the MOBI file above and use the Convert to PDF button.',
  },
  {
    q: 'Is there a free online MOBI to PDF converter?',
    a: 'Yes. This page provides an online MOBI to PDF conversion tool so you can convert supported MOBI files without installing desktop conversion software.',
  },
  {
    q: 'Can I convert a .mobi file to PDF?',
    a: 'Yes. A standard .mobi ebook can be uploaded to the converter and converted into a PDF document.',
  },
  {
    q: 'Can I convert a MOBI file without installing software?',
    a: 'Yes. The converter works online, so you can upload your MOBI file from a supported browser without installing a separate conversion program.',
  },
  {
    q: 'Will images in my MOBI ebook be preserved?',
    a: 'Images supported by the conversion process are included in the generated PDF. The final appearance can vary depending on the original ebook structure.',
  },
  {
    q: 'Can I convert Kindle MOBI files to PDF?',
    a: 'Supported DRM-free MOBI files can be converted to PDF. DRM-protected ebooks cannot be converted unless you have the necessary rights and the file is not protected by DRM.',
  },
];


export function FAQ_mobi_to_pdf({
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