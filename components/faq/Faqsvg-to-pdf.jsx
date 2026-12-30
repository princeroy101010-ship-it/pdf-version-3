export const FAQS = [
  {
    q: 'How do I convert SVG to PDF?',
    a: 'Upload your SVG file to the SVG to PDF converter, start the conversion, and download the resulting PDF. The process converts your SVG vector graphic into a PDF document.',
  },

  {
    q: 'How to convert SVG to PDF online?',
    a: 'To convert SVG to PDF online, upload your SVG file, start the conversion, and download the generated PDF. You do not need to install a separate desktop converter.',
  },

  {
    q: 'Can you convert SVG to PDF?',
    a: 'Yes. SVG files can be converted to PDF documents. Upload an SVG file to the converter and download the resulting PDF after processing.',
  },

  {
    q: 'Is there a free SVG to PDF converter?',
    a: 'Yes. You can use this free SVG to PDF converter online to convert SVG vector graphics into PDF files.',
  },

  {
    q: 'Can I convert SVG to PDF without losing vector quality?',
    a: 'SVG is a vector graphics format, and PDF can also contain vector graphics. When the conversion preserves the vector content, paths and shapes can remain scalable in the resulting PDF.',
  },

  {
    q: 'How to convert an SVG file to PDF?',
    a: 'Upload the SVG file, start the SVG to PDF conversion, and download the generated PDF. The converter handles the file conversion online.',
  },

  {
    q: 'Can I convert multiple SVG files to PDF?',
    a: 'Yes, when batch upload is enabled, you can select multiple SVG files for conversion. The resulting PDF files can then be downloaded after processing.',
  },

  {
    q: 'What is an SVG file?',
    a: 'SVG stands for Scalable Vector Graphics. It is a vector image format commonly used for logos, icons, illustrations, diagrams, and other graphics that need to scale without pixelation.',
  },

  {
    q: 'Why convert SVG to PDF?',
    a: 'Converting SVG to PDF can make vector graphics easier to share, print, archive, or use in workflows that require PDF documents.',
  },

  {
    q: 'What is the difference between SVG and PDF?',
    a: 'SVG is primarily a scalable vector graphics format used for web and graphic content, while PDF is a document format designed for sharing, viewing, printing, and preserving page layouts.',
  },
];

export const FAQ_svg_to_pdf = ({ faqs = FAQS, theme }) => {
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