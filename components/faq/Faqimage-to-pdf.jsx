export function FAQ_image_to_pdf({ faqs = HOME_FAQS, theme }) {
  const list = faqs?.length ? faqs : [
    {
      q: "How do I convert JPG or PNG images to PDF?",
      a: "Upload your image file(s) to the JPG to PDF converter, click 'Convert', and download the resulting PDF instantly.",
    },
    {
      q: "Can I convert multiple images into a single PDF?",
      a: "Yes — select multiple images at once, and they will be combined into one PDF document in upload order.",
    },
    {
      q: "Is there a file size limit for image-to-PDF conversion?",
      a: "You can upload images up to 100 MB for free. Larger files require a membership.",
    },
    {
      q: "Will my image quality be preserved in the PDF?",
      a: "Yes — the PDF preserves original resolution and color fidelity. No compression is applied unless you choose 'Compress PDF' separately.",
    }
  ];

  return (
    <section>
      <div>
        <h2>Frequently asked questions</h2>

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
                <p className="text-[14px] font-bold leading-snug text-[#1a1a1a]">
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
