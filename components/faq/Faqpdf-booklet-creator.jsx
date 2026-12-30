





export const FAQS = [
  {
    q: 'What is a PDF booklet creator?',
    a: 'A PDF booklet creator rearranges the pages of a PDF into a booklet-friendly order so the document can be printed double-sided, folded, and read as a booklet.',
  },
  {
    q: 'How do I create a booklet from a PDF?',
    a: 'Upload your PDF to the online PDF booklet creator, choose the available booklet and printing options, arrange the pages, and download the resulting print-ready booklet PDF.',
  },
  {
    q: 'Is there a free online PDF booklet creator?',
    a: 'Yes. This PDF booklet creator is available online as a free utility for creating booklet-style PDF layouts from your documents.',
  },
  {
    q: 'Can I create a printable booklet from a PDF?',
    a: 'Yes. The tool arranges PDF pages into a print-friendly booklet layout designed for double-sided printing and folding.',
  },
  {
    q: 'Can I use the PDF booklet creator online?',
    a: 'Yes. The PDF booklet creator runs in your browser, so you can create a booklet from a PDF online without installing dedicated desktop booklet software.',
  },
  {
    q: 'Can I print a PDF as a booklet?',
    a: 'Yes. A booklet PDF places pages in the correct imposition order so that double-sided printed sheets can be folded into a booklet.',
  },
  {
    q: 'What is booklet imposition?',
    a: 'Booklet imposition is the process of arranging PDF pages in a special order so that printed sheets can be folded and assembled into consecutive booklet pages.',
  },
  {
    q: 'Do I need a special printer to print a PDF booklet?',
    a: 'You generally need a printer that supports the paper size and printing method you want to use. Duplex printing is useful for automatically printing both sides of each sheet.',
  },
  {
    q: 'Is this PDF booklet creator free?',
    a: 'Yes. You can use the online PDF booklet creator as a free tool to prepare PDF pages for booklet-style printing.',
  },
];


export function FAQ_pdf_booklet_creator({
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