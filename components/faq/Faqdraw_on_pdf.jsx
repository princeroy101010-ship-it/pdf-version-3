export const FAQS = [
  {
    q: 'How to draw on a PDF?',
    a: 'Upload your PDF, select the drawing or pen tool, and draw directly on the page. You can add freehand marks, lines, arrows, and shapes, then download the PDF with your drawings when you are finished.',
  },
  {
    q: 'How to draw on PDF online?',
    a: 'Open the online PDF drawing tool, upload your PDF file, choose a drawing tool, and mark up the pages directly in your browser. You can draw on PDF documents without installing desktop PDF software.',
  },
  {
    q: 'How can I draw on a PDF?',
    a: 'You can draw on a PDF by uploading the document to an online PDF drawing tool and using the pen, line, arrow, or shape tools. Drawings can be placed directly over the PDF pages and saved with the document.',
  },
  {
    q: 'How do you draw on a PDF document?',
    a: 'Upload the PDF document, select the drawing tool, and use your mouse, trackpad, touchscreen, or stylus to draw on the page. You can use freehand strokes, lines, arrows, and shapes to mark important areas.',
  },
  {
    q: 'How to draw lines on a PDF?',
    a: 'Upload your PDF and choose the line tool. Drag across the page to create a straight line, then position it where you need it. The same workflow can be used for arrows and other PDF shapes.',
  },
  {
    q: 'Can I draw on PDF files for free?',
    a: 'Yes. This online PDF drawing tool is designed for free PDF markup. Upload a PDF, draw or mark up its pages, and download the resulting document when finished.',
  },
  {
    q: 'Can I draw on a PDF on Mac?',
    a: 'Yes. You can draw on a PDF from a Mac using a modern web browser. Upload the PDF, use the drawing tools to add marks, lines, arrows, or shapes, and then download the completed document.',
  },
  {
    q: 'Can I draw on a PDF on iPad?',
    a: 'Yes. You can draw on PDF files on an iPad using a supported browser and touchscreen or stylus input. Upload the PDF and use the drawing tools to mark the document.',
  },
];



export function FAQ_draw_on_pdf({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;

const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="dicom-to-pdf-faq"
    >
      <div>
        <h2
          id="dicom-to-pdf-faq"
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