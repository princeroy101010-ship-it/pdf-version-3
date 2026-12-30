export const FAQS = [
  {
    q: 'How do I save AutoCAD to PDF?',
    a: 'Upload your supported AutoCAD drawing such as DWG, DXF or DGN to the converter. Choose the available PDF settings, start the conversion, and download the resulting PDF file.',
  },
  {
    q: 'How can I convert AutoCAD to PDF?',
    a: 'To convert AutoCAD to PDF, upload your DWG, DXF or supported CAD file, select the available PDF settings, and start the conversion. You can then download the generated PDF.',
  },
  {
    q: 'How to save AutoCAD to PDF?',
    a: 'Upload your AutoCAD drawing to the online converter, select the available PDF options, and convert the drawing. The resulting PDF can then be downloaded and shared.',
  },
  {
    q: 'How to save AutoCAD to PDF file?',
    a: 'Upload your AutoCAD drawing file, choose your available PDF output settings, and convert it. Once processing finishes, download the PDF file to your device.',
  },
  {
    q: 'How do I export from AutoCAD to PDF?',
    a: 'Upload the AutoCAD drawing you want to export, configure the available PDF settings, and click Convert. The tool creates a PDF version of your drawing for download.',
  },
  {
    q: 'How to export AutoCAD to PDF?',
    a: 'You can export AutoCAD drawings to PDF by uploading a supported DWG, DXF or DGN file to this online converter and converting it to PDF.',
  },
  {
    q: 'How to convert AutoCAD to PDF in A4 size?',
    a: 'Upload your AutoCAD drawing and select A4 as the page size if that option is available in the converter. Then convert the drawing and download the resulting PDF.',
  },
  {
    q: 'How to convert AutoCAD to PDF in black and white?',
    a: 'If black and white output is available in the converter settings, select the black and white or monochrome option before converting your AutoCAD drawing to PDF.',
  },
  {
    q: 'How to export AutoCAD to PDF in color?',
    a: 'If color output is supported by the converter, choose the color output option before converting your AutoCAD drawing. The resulting PDF will use the supported color output settings.',
  },
  {
    q: 'How to export a drawing from AutoCAD to PDF?',
    a: 'Upload the AutoCAD drawing to the converter, select the available PDF settings, and start the conversion. Download the finished PDF after processing is complete.',
  },
  {
    q: 'How to export AutoCAD to PDF to scale?',
    a: 'If scale settings are available, choose the required scale before converting your drawing. The resulting PDF will be generated according to the selected conversion settings.',
  },
  {
    q: 'What AutoCAD files can I convert to PDF?',
    a: 'The converter supports the CAD file formats listed in the upload area. Depending on your implementation, these can include DWG, DXF, DGN and other supported CAD formats.',
  },
  {
    q: 'Can I convert DWG to PDF online?',
    a: 'Yes. Upload a supported DWG file to the AutoCAD to PDF converter, start the conversion, and download the resulting PDF.',
  },
  {
    q: 'Can I convert DXF to PDF?',
    a: 'Yes. If DXF is supported by the converter, upload your DXF drawing and convert it to PDF using the available output settings.',
  },
  {
    q: 'Do I need AutoCAD installed to convert a file to PDF?',
    a: 'No desktop AutoCAD installation is required to use an online converter. Upload your supported CAD file through your browser and convert it using the available tool.',
  },
];
export function FAQ_autocad_to_pdf({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;
  const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="autocad-to-pdf-faq"
    >
      <div>
        <h2
          id="autocad-to-pdf-faq"
          className="mb-8 text-2xl font-bold" style={{color:primaryColor}}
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
                <p className="text-[14px] font-bold leading-snug text-[#1a1a1a]" style={{color:primaryColor}}>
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