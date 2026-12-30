export function HowTo({ steps, theme, headline }) {
  const primaryColor = theme?.primary || "#D24726";

  const stepList = steps?.length
    ? steps
    : [
        "Choose the PDF converter you need and upload your PDF, Word document, image, Excel file, or other supported file.",
        "Start the conversion and let FreePDFConvert process your file online. No desktop software or complicated settings are required.",
        "Download your converted file, such as a Word document, PDF, JPG image, Excel file, or another supported format.",
      ];

  const labels = [
    "Choose a file",
    "Convert online",
    "Download",
  ];

  return (
    <section className="py-16 sm:py-20" aria-labelledby="how-to-convert">
      <div className="mx-auto max-w-[960px] px-5">
        <h2
          id="how-to-convert"
          className="mb-12 text-[26px] text-center font-bold" style={{color:primaryColor}}
        >
          {headline || "How to Convert Files to and from PDF"}
        </h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {stepList.map((text, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center"
            >
              <span
                className="flex size-12 items-center justify-center rounded-full text-[20px] font-bold text-white"
                style={{ backgroundColor: primaryColor }}
                aria-hidden="true"
              >
                {i + 1}
              </span>

              <p className="mt-3 text-[15px] font-bold text-[#1a1a1a]">
                {labels[i] ?? `Step ${i + 1}`}
              </p>

              <p className="mt-2 text-[14px] leading-relaxed text-[#666]">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}