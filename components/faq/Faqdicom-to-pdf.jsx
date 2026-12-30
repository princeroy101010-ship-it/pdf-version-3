export const FAQS = [
  {
    q: 'How do I convert DICOM to PDF?',
    a: 'Upload your DICOM (.dcm or .dicom) file to the DICOM to PDF converter, start the conversion, and download the resulting PDF when processing is complete. The PDF can then be opened with a standard PDF reader.',
  },
  {
    q: 'What is a DICOM file?',
    a: 'DICOM stands for Digital Imaging and Communications in Medicine. It is a standard used to store, process, transmit, and manage medical imaging information. DICOM files can contain medical images together with associated information and metadata.',
  },
  {
    q: 'Can I convert DCM to PDF?',
    a: 'Yes. DCM is a common file extension associated with DICOM files. If your DCM file is supported by the converter, you can upload it and convert it to PDF.',
  },
  {
    q: 'What is the difference between DICOM and DCM?',
    a: 'DICOM is the medical imaging standard, while .dcm is one of the file extensions commonly used for DICOM files. In everyday use, DCM and DICOM are often used to refer to the same type of medical imaging file.',
  },
  {
    q: 'How can I open a DCM file?',
    a: 'DCM files are normally opened with software that supports the DICOM standard. If you need a broadly supported document format for viewing or sharing, converting a supported DCM file to PDF can make the resulting document easier to open with standard PDF software.',
  },
  {
    q: 'Can I convert DICOM to PDF online?',
    a: 'Yes. This DICOM to PDF converter works online, so you can upload a supported DICOM file and convert it without installing a desktop conversion application.',
  },
  {
    q: 'Is the DICOM to PDF converter free?',
    a: 'The online DICOM to PDF conversion tool is available for free. Usage limits, file-size limits, or other service restrictions may apply depending on the current service configuration.',
  },
  {
    q: 'Can I convert DICOM files on Windows or Mac?',
    a: 'Yes. You can use the web converter from modern browsers on Windows and macOS. The resulting PDF can then be opened using common PDF applications or browser-based PDF viewers.',
  },
  {
    q: 'Can I convert a DICOM X-ray, CT or MRI image to PDF?',
    a: 'DICOM is used for many types of medical imaging, including X-ray, CT, MRI, ultrasound, and other modalities. Whether a particular file converts successfully depends on the DICOM structure and features contained in that file.',
  },
  {
    q: 'Does converting DICOM to PDF remove the original DICOM file?',
    a: 'The PDF conversion creates a separate PDF output. Your original DICOM file remains under the control of the upload and processing system according to the service’s file-handling and retention policy.',
  },
];




export function FAQ_dicom_to_pdf({
  faqs = FAQS,
  theme,
}) {
  const list = faqs?.length ? faqs : FAQS;
  const primaryColor = theme?.primary || "#D24726";

  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12 "
      aria-labelledby="dicom-to-pdf-faq "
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