import {
  FileText as IconFileText,
  RefreshCw as IconConvert,
  Zap as IconFast,
  Smartphone as IconDevice,
  Layers as IconTools,
  ShieldCheck as IconShield,
} from "lucide-react";

const defaultItems = [
  {
    title: "Convert Files to PDF",
    body:
      "Turn Word documents, Excel spreadsheets, PowerPoint presentations, JPG images and other supported files into PDF directly in your browser.",
    Icon: IconFileText,
  },
  {
    title: "Convert PDF to Other Formats",
    body:
      "Convert PDF files to editable Word documents, JPG images, Excel spreadsheets and other supported formats without installing desktop software.",
    Icon: IconConvert,
  },
  {
    title: "Fast PDF Conversion",
    body:
      "Upload your file, start the conversion and download the result in a few simple steps with a straightforward online workflow.",
    Icon: IconFast,
  },
  {
    title: "Works on Any Device",
    body:
      "Use FreePDFConvert from a modern browser on Windows, Mac, Android, iPhone, tablets and other internet-connected devices.",
    Icon: IconDevice,
  },
  {
    title: "More PDF Tools",
    body:
      "Use additional tools to merge, split, compress and manage PDF files alongside your everyday document conversions.",
    Icon: IconTools,
  },
  {
    title: "Simple File Processing",
    body:
      "Convert your documents through a clean and easy-to-use interface designed for everyday PDF tasks without unnecessary steps.",
    Icon: IconShield,
  },
];

const dynamicIcons = [
  IconFileText,
  IconConvert,
  IconFast,
  IconDevice,
  IconTools,
  IconShield,
];

export function Features({ features ,theme}) {
const primaryColor = theme?.primary || "#D24726";
  const items = features?.length
    ? features.map((item, index) => {
        // Supports:
        // "Fully Editable Text & Tables"
        // OR
        // { title: "...", body: "...", Icon: IconFileText }

        if (typeof item === "string") {
          return {
            title: item,
            body: "",
            Icon: dynamicIcons[index % dynamicIcons.length],
          };
        }

        return {
          ...item,
          Icon: item.Icon || dynamicIcons[index % dynamicIcons.length],
        };
      })
    : defaultItems;

  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="mb-10 text-center">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl" style={{color:primaryColor}}>
            Why Choose FreePDFConvert?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
            Free PDF conversion and document tools designed to help you
            convert, manage and work with PDF files from any device.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const IconComp = item.Icon;

            return (
              <article
                key={item.title || index}
                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-7"
              >
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100"
                  aria-hidden="true"
                >
                  <IconComp
                    size={25}
                    strokeWidth={2}
                    className="text-gray-800"
                  />
                </div>

                <h3 className="text-md font-semibold leading-tight text-[#D24726]"style={{color:primaryColor}}>
                  {item.title}
                </h3>

                {item.body && (
                  <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
                    {item.body}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}