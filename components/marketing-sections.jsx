import Link from "next/link";

import { tools, toolBySlug } from "@/lib/tools";

/* ─────────────────────────────────────────────────────────────
   Inline SVG icons — exact outline style used by FreePDFConvert
───────────────────────────────────────────────────────────── */
function IconTrophy() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4h12v14a6 6 0 01-12 0V4z"/>
      <path d="M14 8H8a4 4 0 004 4"/>
      <path d="M26 8h6a4 4 0 01-6 4"/>
      <line x1="20" y1="24" x2="20" y2="32"/>
      <path d="M13 36h14"/>
    </svg>
  );
}
function IconBuilding() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="10" width="28" height="26" rx="2"/>
      <path d="M6 18h28"/>
      <path d="M14 10V6a2 2 0 012-2h8a2 2 0 012 2v4"/>
      <circle cx="20" cy="26" r="3"/>
    </svg>
  );
}
function IconLock() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="18" width="22" height="18" rx="2"/>
      <path d="M13 18v-5a7 7 0 0114 0v5"/>
      <circle cx="20" cy="27" r="2"/>
    </svg>
  );
}
function IconStar() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="20,4 24.9,15.4 37.6,16.4 28,24.7 31,37.1 20,30.4 9,37.1 12,24.7 2.4,16.4 15.1,15.4"/>
    </svg>
  );
}
function IconShield() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 4l14 5v10c0 8-6 14-14 17C6 33 0 27 0 19V9l14-5z" transform="translate(3,2) scale(0.85)"/>
      <polyline points="14,21 18,25 27,16" transform="translate(2,2)"/>
    </svg>
  );
}
function IconTrash() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="8,12 10,34 30,34 32,12"/>
      <path d="M6 12h28"/>
      <path d="M15 12V9a1 1 0 011-1h8a1 1 0 011 1v3"/>
      <line x1="16" y1="18" x2="16" y2="29"/>
      <line x1="24" y1="18" x2="24" y2="29"/>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   NEW outline icons — same exact style (40×40, stroke #1a1a1a,
   strokeWidth 1.8, no fill). Exported so tool pages can import
   them for their own dynamic featureDetails (see USAGE note
   above the Features() function below).
───────────────────────────────────────────────────────────── */
export function IconSlideText() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="7" width="32" height="22" rx="2"/>
      <line x1="9" y1="14" x2="20" y2="14"/>
      <line x1="9" y1="19" x2="17" y2="19"/>
      <circle cx="27" cy="20" r="4"/>
      <path d="M13 36h14"/>
      <path d="M20 29v7"/>
    </svg>
  );
}
export function IconLayoutGrid() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="6" width="14" height="11" rx="1.5"/>
      <rect x="22" y="6" width="14" height="11" rx="1.5"/>
      <rect x="4" y="23" width="14" height="11" rx="1.5"/>
      <rect x="22" y="23" width="14" height="11" rx="1.5"/>
    </svg>
  );
}
export function IconHighDpiImage() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="6" width="32" height="24" rx="2"/>
      <circle cx="13" cy="15" r="3"/>
      <path d="M4 26l9-8 7 6 6-5 10 9"/>
      <path d="M28 34l4 4 6-7"/>
    </svg>
  );
}
export function IconCloudConvert() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 28a7 7 0 010-14 9 9 0 0117-3 6 6 0 01-1 12H12z"/>
      <path d="M20 20v11"/>
      <polyline points="16,27 20,31 24,27"/>
    </svg>
  );
}

const FEATURE_ICONS = [IconTrophy, IconBuilding, IconLock, IconStar, IconShield, IconTrash];

/* ─── HOW TO ─── */
export function HowTo({ steps, theme, headline }) {
  const primaryColor = theme?.primary || '#D24726';

  const stepList = steps?.length
    ? steps
    : [
        'Select and upload your file to the converter.',
        'Our engine processes and converts your document.',
        'Download the converted file to your device.',
      ];

  const labels = ['Upload', 'Start processing', 'Download'];

  return (
    <section className="py-14">
      <div className="mx-auto max-w-[900px] px-5 text-center">
        <h2
          className="mb-12 text-[26px] font-bold text-[#1a1a1a]"
          
        >
          {headline || `How to Convert Free`}
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {stepList.map((text, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <span
                className="flex size-12 items-center justify-center rounded-full text-[20px] font-bold text-white"
                style={{ backgroundColor: primaryColor }}
              >
                {i + 1}
              </span>
              <p
                className="mt-3 text-[15px] font-bold text-[#1a1a1a]"
              >
                {labels[i] ?? `Step ${i + 1}`}
              </p>
              <p
                className="mt-2 text-[14px] leading-relaxed text-[#666]"              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// export function Features({ features, theme, featureDetails }) {
//   // featureDetails = [{title, body, Icon?}]
//   // features = plain string array (legacy) — converted to objects
//   const items = featureDetails?.length
//     ? featureDetails
//     : features?.length
//       ? features.map((f, i) => ({
//           title: f,
//           body: '',
//           Icon: FEATURE_ICONS[i % FEATURE_ICONS.length],
//         }))
//       : [
//           {
//             title: 'The Best Converter',
//             body: 'Our free converter is the best solution for converting documents to PDF while preserving the precise formatting and layout.',
//             Icon: IconTrophy,
//           },
//           {
//             title: 'A suite of useful tools',
//             body: 'Our easy-to-use tools make it possible to merge PDFs, split PDFs, compress PDFs, and even delete PDF pages. Editing your files has never been easier.',
//             Icon: IconBuilding,
//           },
//           {
//             title: 'Consider a membership',
//             body: 'Continue using our converter for free, or sign up for a paid subscription for instant and limitless access to our full suite of tools — including unlimited file sizes.',
//             Icon: IconLock,
//           },
//           {
//             title: 'Easy online access',
//             body: 'As long as you have Internet access, you can convert files whenever you need them. Our converter works on any device or OS, like Mac or Windows.',
//             Icon: IconStar,
//           },
//           {
//             title: 'Encryption',
//             body: 'All uploaded files are encrypted using 256-bit SSL encryption at the time of download. We will not share or sell your data to anyone else.',
//             Icon: IconShield,
//           },
//           {
//             title: 'Automatic file deletion',
//             body: 'After conversion, our tool automatically deletes any remaining files from our servers, just in case you forgot to delete them manually, to ensure your data remains secure.',
//             Icon: IconTrash,
//           },
//         ];

//   return (
//     <section className="py-10">
//       <div className="mx-auto max-w-[900px] px-5">
//         <div className="grid grid-cols-1 gap-x-16 gap-y-10 sm:grid-cols-2">
//           {items.map((item, i) => {
//             const IconComp = item.Icon ?? FEATURE_ICONS[i % FEATURE_ICONS.length];
//             return (
//               <div key={i} className="flex items-start gap-5">
//                 {/* Icon — large, outline, no color */}
//                 <div className="mt-0 shrink-0 w-10">
//                   <IconComp />
//                 </div>
//                 <div>
//                   <p
//                     className="text-[16px] font-bold text-[#1a1a1a] leading-tight"
//                   >
//                     {item.title}
//                   </p>
//                   {item.body && (
//                     <p
//                       className="mt-2 text-[14px] leading-[1.7] text-[#444]"
//                     >
//                       {item.body}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

/* ─── FAQ ───
   Exactly like FreePDFConvert:
   - "Frequently asked questions" bold heading centered
   - Full-width table rows: bordered top/bottom
   - Left col (35%): bold question text
   - Right col (65%): answer text
   - No colored badges or boxes
────────────── */
export function FAQ({ faqs, theme }) {
  const list = faqs?.length
    ? faqs
    : [
        {
          q: 'Is this tool free to use?',
          a: 'Yes, you can process your files completely free online with no installation required.',
        },
        {
          q: 'Are my files and data kept secure?',
          a: 'All uploaded files are encrypted in transit and purged automatically from servers shortly after processing.',
        },
        {
          q: 'Do I need to install any software?',
          a: 'No software installation is necessary. Everything runs directly in your browser on any device.',
        },
        {
          q: 'Is there a file size limit?',
          a: 'You can upload files up to 100 MB for free. Sign up for a membership to process larger files.',
        },
      ];

  return (
    <section className="py-12">
      <div className="mx-auto max-w-[900px] px-5">
        <h2
          className="mb-8 text-center text-[26px] font-bold text-[#1a1a1a]"
          
        >
          Frequently asked questions
        </h2>
        {/* Table-style rows with dividers */}
        <div className="rounded-xl border border-[#e0e0e0] overflow-hidden">
          {list.map((item, i) => (
            <div
              key={i}
              className={[
                'flex flex-col gap-3 px-7 py-6 sm:flex-row sm:gap-8',
                i !== 0 ? 'border-t border-[#e0e0e0]' : '',
              ].join(' ')}
            >
              {/* Question — bold, left col ~35% */}
              <div className="sm:w-[35%] shrink-0">
                <p
                  className="text-[14px] font-bold text-[#1a1a1a] leading-snug"
                >
                  {item.q}
                </p>
              </div>
              {/* Answer — right col */}
              <div className="flex-1">
                <p
                  className="text-[14px] leading-[1.7] text-[#444]"
                >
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

/* ─── API BANNER ─── */
export function ApiBanner() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-10">
      <div className="flex flex-col items-start gap-5 rounded-2xl bg-[#1a1a1a] px-8 py-7 text-white md:flex-row md:items-center">
        <div className="shrink-0">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6"/>
            <polyline points="8 6 2 12 8 18"/>
          </svg>
        </div>
        <div className="flex-1">
          <p
            className="text-[17px] font-bold"
          >
            Generate PDFs from your documents automatically
          </p>
          <p
            className="mt-1 text-[14px] text-[#bbb]"
          >
            Integrate document conversions, OCR, compression, and editing directly inside your application with a simple REST API.
          </p>
        </div>
        <Link
          href="/api"
          className="shrink-0 rounded-full bg-[#D24726] px-7 py-3 text-[15px] font-bold text-white hover:bg-[#b83d1f] transition-colors"
        >
          Start building
        </Link>
      </div>
    </section>
  );
}

/* ─── SUPPORTED FORMATS ─── */

export function SupportedFormats({ formats, theme }) {
  const primaryColor = theme?.primary || '#D24726';
  const lightColor = theme?.light || '#FDF0EC';

  const list = formats?.length
    ? formats
    : ['PDF', 'DOCX', 'XLSX', 'PPTX', 'JPG'];

  return (
    <div className="mx-auto flex w-full max-w-[900px] flex-wrap items-center gap-2 px-4 py-4 sm:px-5">
      <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-[#999] sm:text-[12px]">
        Supported Formats:
      </span>

      {list.map((fmt, i) => (
        <span
          key={i}
          style={{
            color: primaryColor,
            backgroundColor: lightColor,
            border: `1px solid ${primaryColor}25`,
          }}
          className="rounded-full px-2.5 py-1 text-[10px] font-bold leading-none sm:px-3 sm:py-1.5 sm:text-[12px]"
        >
          {fmt}
        </span>
      ))}
    </div>
  );
}



/* ─── RELATED TOOLS (legacy) ─── */
export function RelatedTools({ slugs, theme }) {
  const primaryColor = theme?.primary || '#D24726';
  let list = slugs?.length ? slugs.map((s) => toolBySlug(s)).filter(Boolean) : tools.slice(0, 4);

  return (
    <section className="mx-auto max-w-[1200px] px-5 py-10">
      <h3
        className="mb-5 text-[18px] font-bold text-[#1a1a1a]"
      >
        Related Tools
      </h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {list.slice(0, 4).map((tool) => (
          <Link
            key={tool.slug}
            href={`/${tool.slug}`}
            className="flex flex-col items-center gap-2 rounded-xl border border-[#e5e5e5] bg-white p-5 text-center transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div
              className="flex size-10 items-center justify-center rounded-lg text-base font-bold text-white"
            >
              {tool.name.charAt(0)}
            </div>
            <span className="text-[13px] font-medium text-[#333]">{tool.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}