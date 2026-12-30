import React from "react";

type DocIconProps = {
  color: string;
  label?: string;
  fontSize?: number;
  kind?: "document" | "image" | "pdf" | "custom";
  variant?: "front" | "corner";
  icon?: React.ReactNode;
};

function LinedSheet({
  color,
  x,
  y,
  w,
  h,
  full = false,
}: {
  color: string;
  x: number;
  y: number;
  w: number;
  h: number;
  full?: boolean;
}) {
  const lx = x + 7;
  const lw = w - 14;
  const d = full
    ? `M${lx} ${y + h * 0.35}H${lx + lw}M${lx} ${y + h * 0.52}H${lx + lw}M${lx} ${y + h * 0.69}H${lx + lw}`
    : `M${lx} ${y + h * 0.32}H${lx + lw}M${lx} ${y + h * 0.52}H${lx + lw}M${lx} ${y + h * 0.72}H${lx + lw}`;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="6"
        fill="#FFFFFF"
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d={d} stroke={color} strokeWidth="2.3" strokeLinecap="round" />
    </g>
  );
}

function FilledTile({
  color,
  label,
  fontSize,
  kind = "document",
  x,
  y,
  size,
  textX,
  textY,
  icon,
}: {
  color: string;
  label?: string;
  fontSize?: number;
  kind?: "document" | "image" | "pdf" | "custom";
  x: number;
  y: number;
  size: number;
  textX: number;
  textY: number;
  icon?: React.ReactNode;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        rx="7"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
      {kind === "image" ? (
        <g stroke="#FFFFFF" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${x + size * 0.22} ${y + size * 0.75}L${x + size * 0.45} ${y + size * 0.45}L${x + size * 0.62} ${y + size * 0.62}L${x + size * 0.72} ${y + size * 0.52}L${x + size * 0.85} ${y + size * 0.75}`} />
          <rect x={x + size * 0.2} y={y + size * 0.2} width={size * 0.6} height={size * 0.6} rx="2" strokeWidth="1.8" />
        </g>
      ) : kind === "custom" && icon ? (
        <g transform={`translate(${x}, ${y})`}>{icon}</g>
      ) : (
        <text
          x={textX}
          y={textY}
          textAnchor="middle"
          fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          fontWeight="800"
          fontSize={fontSize}
          fill="#FFFFFF"
        >
          {label}
        </text>
      )}
    </g>
  );
}

function DocIconBase({
  color,
  label,
  fontSize = 11,
  kind = "document",
  variant = "front",
  icon,
}: DocIconProps) {
  if (variant === "corner") {
    // PDF to X: FilledTile (PDF / format icon) behind top-right; LinedSheet in front bottom-left
    return (
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <FilledTile
          color={color}
          label={label}
          fontSize={fontSize}
          kind={kind}
          icon={icon}
          x={28}
          y={10}
          size={26}
          textX={41}
          textY={27}
        />
        <LinedSheet color={color} x={10} y={20} w={28} h={34} full />
      </svg>
    );
  }

  // X to PDF: LinedSheet behind top-right; FilledTile in front bottom-left
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <LinedSheet color={color} x={26} y={10} w={28} h={34} />
      <FilledTile
        color={color}
        label={label}
        fontSize={fontSize}
        kind={kind}
        icon={icon}
        x={10}
        y={22}
        size={28}
        textX={24}
        textY={40}
      />
    </svg>
  );
}

function ActionIconBase({
  color,
  children,
}: {
  color: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="12" y="12" width="40" height="40" rx="12" fill={color} />
      <g
        stroke="#FFFFFF"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </g>
    </svg>
  );
}

const PDF_RED = "#EC1C24";

/* Custom Icons embedded inside Filled Tile */
const BookIcon = (
  <path
    d="M7 8C8.5 7 11 7 13 8.5V20C11 18.5 8.5 18.5 7 20V8Z M19 8C17.5 7 15 7 13 8.5V20C15 18.5 17.5 18.5 19 20V8Z"
    stroke="#FFFFFF"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    fill="none"
  />
);

const AppleIcon = (
  <path
    d="M15.5 8.5C15 8.5 13.8 9.2 13 9.2C12.1 9.2 11 8.5 9.7 8.5C7.8 8.5 6 10 6 13C6 16.8 8.8 21 11.2 21C12.2 21 12.7 20.3 13.8 20.3C14.8 20.3 15.3 21 16.3 21C18.6 21 21 17.2 21 13.5C19.2 12.7 18.8 10.2 20.2 9.1C18.8 7.8 16.8 8.4 15.5 8.5ZM15 7.5C15.8 6.5 16.2 5.2 16 4C14.8 4.2 13.6 4.9 13 5.9C12.3 6.8 11.8 8.1 12 9.3C13.2 9.3 14.3 8.5 15 7.5Z"
    fill="#FFFFFF"
  />
);

const BirdIcon = (
  <path
    d="M6 14C10 10 14 11 18 8C16 13 13 16 6 14Z"
    fill="#FFFFFF"
  />
);

const ExtractImageIcon = (
  <g transform="translate(10, 22)">
    <rect x="0" y="0" width="28" height="28" rx="7" fill="#7B3FA0" stroke="#FFFFFF" strokeWidth="2.5" />
    <path d="M7 19L13 13L18 18L21 15L25 19" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <rect x="5" y="5" width="18" height="18" rx="2" stroke="#FFFFFF" strokeWidth="1.8" fill="none" />
    <path d="M20 7L24 3M24 3H20M24 3V7" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export function IconWordToPdf() { return <DocIconBase color="#2B579A" label="W" fontSize={14} />; }
export function IconDocToPdf() { return <DocIconBase color="#2B579A" label="D" fontSize={14} />; }
export function IconDocxToPdf() { return <DocIconBase color="#2B579A" label="X" fontSize={14} />; }
export function IconExcelToPdf() { return <DocIconBase color="#217346" label="X" fontSize={14} />; }
export function IconPptToPdf() { return <DocIconBase color="#D24726" label="P" fontSize={14} />; }
export function IconPptxToPdf() { return <DocIconBase color="#D24726" label="P" fontSize={14} />; }
export function IconPptsToPdf() { return <DocIconBase color="#D24726" label="P" fontSize={14} />; }
export function IconJpgToPdf() { return <DocIconBase color="#7B3FA0" kind="image" />; }
export function IconAutocadToPdf() { return <DocIconBase color="#CC2222" label="A" fontSize={14} />; }
export function IconOpenOfficeToPdf() { return <DocIconBase color="#0E85CD" kind="custom" icon={BirdIcon} />; }
export function IconEbooksToPdf() { return <DocIconBase color="#E67E22" kind="custom" icon={BookIcon} />; }
export function IconIWorkToPdf() { return <DocIconBase color="#1C1C1E" kind="custom" icon={AppleIcon} />; }
export function IconPublisherToPdf() { return <DocIconBase color="#077568" label="P" fontSize={14} />; }
export function IconDicomToPdf() { return <DocIconBase color="#00838F" label="D" fontSize={14} />; }

export function IconPdfToWord() { return <DocIconBase color="#2B579A" label="W" fontSize={13} variant="corner" />; }
export function IconPdfToExcel() { return <DocIconBase color="#217346" label="X" fontSize={13} variant="corner" />; }
export function IconPdfToPpt() { return <DocIconBase color="#D24726" label="P" fontSize={13} variant="corner" />; }
export function IconPdfToJpg() { return <DocIconBase color="#7B3FA0" kind="image" variant="corner" />; }
export function IconPdfToPng() { return <DocIconBase color="#7B3FA0" kind="image" variant="corner" />; }
export function IconExtractImages() { return <DocIconBase color="#7B3FA0" kind="custom" icon={ExtractImageIcon} />; }
export function IconPdfToPdfa() { return <DocIconBase color="#2B579A" label="A" fontSize={13} variant="corner" />; }

export function IconWordToHtml() { return <DocIconBase color="#2B579A" label="W" fontSize={14} />; }
export function IconWordToJpg() { return <DocIconBase color="#2B579A" label="W" fontSize={14} />; }
export function IconRtfToPdf() { return <DocIconBase color="#2B579A" label="RTF" fontSize={8} />; }
export function IconTxtToPdf() { return <DocIconBase color="#2B579A" label="TXT" fontSize={8} />; }
export function IconPdfToRtf() { return <DocIconBase color="#2B579A" label="RTF" fontSize={8} variant="corner" />; }
export function IconPdfToTxt() { return <DocIconBase color="#2B579A" label="TXT" fontSize={8} variant="corner" />; }
export function IconExcelToCsv() { return <DocIconBase color="#217346" label="CSV" fontSize={8} />; }
export function IconExcelToJson() { return <DocIconBase color="#217346" label="JSON" fontSize={7} />; }
export function IconCsvToExcel() { return <DocIconBase color="#217346" label="CSV" fontSize={8} />; }
export function IconJsonToExcel() { return <DocIconBase color="#217346" label="JSON" fontSize={7} />; }
export function IconPptToImages() { return <DocIconBase color="#D24726" label="P" fontSize={14} kind="image" />; }
export function IconImagesToPpt() { return <DocIconBase color="#D24726" label="P" fontSize={14} kind="image" />; }
export function IconPngToPdf() { return <DocIconBase color="#7B3FA0" kind="image" />; }
export function IconTiffToPdf() { return <DocIconBase color="#7B3FA0" kind="image" />; }
export function IconPdfToTiff() { return <DocIconBase color="#7B3FA0" kind="image" variant="corner" />; }
export function IconWebpToPdf() { return <DocIconBase color="#7B3FA0" kind="image" />; }
export function IconPdfToWebp() { return <DocIconBase color="#7B3FA0" kind="image" variant="corner" />; }
export function IconPdfToBmp() { return <DocIconBase color="#7B3FA0" kind="image" variant="corner" />; }
export function IconSvgToPdf() { return <DocIconBase color="#7B3FA0" kind="image" />; }
export function IconPdfToSvg() { return <DocIconBase color="#7B3FA0" kind="image" variant="corner" />; }
export function IconHeicToPdf() { return <DocIconBase color="#7B3FA0" kind="image" />; }
export function IconPdfToGif() { return <DocIconBase color="#7B3FA0" kind="image" variant="corner" />; }
export function IconConvertImages() { return <DocIconBase color="#7B3FA0" kind="image" />; }
export function IconResizeImages() { return <DocIconBase color="#7B3FA0" kind="image" />; }
export function IconCropImages() { return <DocIconBase color="#7B3FA0" kind="image" />; }
export function IconRotateImages() { return <DocIconBase color="#7B3FA0" kind="image" />; }
export function IconRemoveBackground() { return <DocIconBase color="#7B3FA0" kind="image" />; }
export function IconCompressImages() { return <DocIconBase color="#7B3FA0" kind="image" />; }
export function IconImageToText() { return <DocIconBase color="#7B3FA0" label="TXT" fontSize={8} kind="image" />; }
export function IconOcrImage() { return <DocIconBase color="#7B3FA0" label="OCR" fontSize={8} kind="image" />; }
export function IconHandwritingOcr() { return <DocIconBase color="#7B3FA0" label="OCR" fontSize={8} kind="image" />; }
export function IconOdtToPdf() { return <DocIconBase color="#0E85CD" label="ODT" fontSize={8} />; }
export function IconOdsToPdf() { return <DocIconBase color="#0E85CD" label="ODS" fontSize={8} />; }
export function IconOdpToPdf() { return <DocIconBase color="#0E85CD" label="ODP" fontSize={8} />; }
export function IconEpubToPdf() { return <DocIconBase color="#E67E22" kind="custom" icon={BookIcon} />; }
export function IconMobiToPdf() { return <DocIconBase color="#E67E22" kind="custom" icon={BookIcon} />; }
export function IconPdfToEpub() { return <DocIconBase color="#E67E22" kind="custom" icon={BookIcon} variant="corner" />; }
export function IconPdfToMobi() { return <DocIconBase color="#E67E22" kind="custom" icon={BookIcon} variant="corner" />; }
export function IconPdfaConverter() { return <DocIconBase color="#EC1C24" label="A" fontSize={14} />; }
export function IconPdfToZip() { return <DocIconBase color="#EC1C24" label="ZIP" fontSize={8} variant="corner" />; }
export function IconZipToPdf() { return <DocIconBase color="#EC1C24" label="ZIP" fontSize={8} />; }
export function IconHtmlToPdf() { return <DocIconBase color="#EC1C24" label="HTML" fontSize={7} />; }
export function IconPdfToHtml() { return <DocIconBase color="#EC1C24" label="HTML" fontSize={7} variant="corner" />; }
export function IconXmlToPdf() { return <DocIconBase color="#EC1C24" label="XML" fontSize={8} />; }
export function IconAiDocumentQa() { return <DocIconBase color="#EC1C24" label="AI" fontSize={11} />; }
export function IconAiInvoiceReader() { return <DocIconBase color="#EC1C24" label="AI" fontSize={11} />; }
export function IconAiPdfChat() { return <DocIconBase color="#EC1C24" label="AI" fontSize={11} />; }
export function IconAiPdfRewrite() { return <DocIconBase color="#EC1C24" label="AI" fontSize={11} />; }
export function IconAiPdfSummary() { return <DocIconBase color="#EC1C24" label="AI" fontSize={11} />; }
export function IconAiPdfTranslator() { return <DocIconBase color="#EC1C24" label="AI" fontSize={11} />; }
export function IconAiResumeParser() { return <DocIconBase color="#EC1C24" label="AI" fontSize={11} />; }
export function IconAiTableExtraction() { return <DocIconBase color="#EC1C24" label="AI" fontSize={11} />; }

export function IconMergePdf() {
  return <ActionIconBase color={PDF_RED}><rect x="18" y="19" width="10" height="20" rx="2"/><rect x="36" y="19" width="10" height="20" rx="2"/><path d="M28 29H36"/><path d="M33 25L37 29L33 33"/></ActionIconBase>;
}
export function IconSplitPdf() {
  return <ActionIconBase color={PDF_RED}><rect x="18" y="18" width="11" height="22" rx="2"/><rect x="35" y="18" width="11" height="22" rx="2"/><path d="M32 18V40" strokeDasharray="3 3"/></ActionIconBase>;
}
export function IconProtectPdf() {
  return <ActionIconBase color={PDF_RED}><rect x="20" y="27" width="24" height="16" rx="3"/><path d="M25 27V22C25 17 39 17 39 22V27"/></ActionIconBase>;
}
export function IconUnlockPdf() {
  return <ActionIconBase color={PDF_RED}><rect x="20" y="27" width="24" height="16" rx="3"/><path d="M25 27V22C25 17 33 16 37 20"/></ActionIconBase>;
}
export function IconRedactPdf() {
  return <ActionIconBase color={PDF_RED}><rect x="18" y="21" width="28" height="22" rx="3"/><path d="M22 28H42M22 34H37"/></ActionIconBase>;
}
export function IconPdfConverter() {
  return <ActionIconBase color={PDF_RED}><path d="M23 25C25 19 33 17 39 20L43 22"/><path d="M41 18V24H35"/><path d="M41 35C39 41 31 43 25 40L21 38"/><path d="M23 42V36H29"/></ActionIconBase>;
}
export function IconCompressPdf() {
  return <ActionIconBase color={PDF_RED}><path d="M20 20L29 29M44 20L35 29M20 44L29 35M44 44L35 35"/><path d="M20 27V20H27M37 20H44V27M20 37V44H27M37 44H44V37"/></ActionIconBase>;
}
export function IconDeletePages() {
  return <ActionIconBase color={PDF_RED}><path d="M22 20L42 40M42 20L22 40"/><path d="M20 17H44"/></ActionIconBase>;
}
export function IconRotatePdf() {
  return <ActionIconBase color={PDF_RED}><path d="M42 25C40 20 35 17 30 18C23 19 19 25 20 32C21 39 27 43 34 42C39 41 42 38 44 34"/><path d="M42 18V25H35"/></ActionIconBase>;
}
export function IconFlattenPdf() {
  return <ActionIconBase color={PDF_RED}><path d="M32 18V39"/><path d="M25 32L32 39L39 32"/><path d="M22 44H42"/></ActionIconBase>;
}
export function IconRepairPdf() {
  return <ActionIconBase color={PDF_RED}><path d="M39 19C34 17 29 20 29 25C29 27 30 29 31 30L21 40L25 44L35 34C36 35 38 35 40 34C44 32 45 27 43 24L39 28L35 24L39 19Z"/></ActionIconBase>;
}
export function IconPrintReadyPdf() {
  return <ActionIconBase color={PDF_RED}><rect x="20" y="24" width="24" height="15" rx="2"/><path d="M24 24V18H40V24M25 39V44H39V39"/></ActionIconBase>;
}
export function IconEncryptPdf() { return <ActionIconBase color={PDF_RED}><rect x="20" y="27" width="24" height="16" rx="3"/><path d="M25 27V22C25 17 39 17 39 22V27"/></ActionIconBase>; }
export function IconDecryptPdf() { return <ActionIconBase color={PDF_RED}><rect x="20" y="27" width="24" height="16" rx="3"/><path d="M25 27V22C25 17 33 16 37 20"/></ActionIconBase>; }
export function IconRemovePdfPassword() { return <ActionIconBase color={PDF_RED}><circle cx="25" cy="25" r="3"/><path d="M28 28L43 43M36 36L40 32M40 40L44 36"/></ActionIconBase>; }
export function IconChangePdfPassword() { return <ActionIconBase color={PDF_RED}><path d="M23 27C24 21 31 18 37 21L41 23"/><path d="M39 19V25H33"/><path d="M41 37C40 42 33 45 27 42L23 40"/><path d="M25 44V38H31"/></ActionIconBase>; }
export function IconExtractPdfPages() { return <ActionIconBase color={PDF_RED}><rect x="20" y="24" width="20" height="18" rx="2"/><path d="M34 20L43 13M43 13H36M43 13V20"/></ActionIconBase>; }
export function IconReorderPdfPages() { return <ActionIconBase color={PDF_RED}><path d="M24 40V20M20 24L24 20L28 24M40 24V44M36 40L40 44L44 40"/></ActionIconBase>; }
export function IconDuplicatePdfPages() { return <ActionIconBase color={PDF_RED}><rect x="18" y="18" width="18" height="22" rx="2"/><rect x="28" y="26" width="18" height="22" rx="2"/></ActionIconBase>; }
export function IconCropPdf() { return <ActionIconBase color={PDF_RED}><path d="M22 18V37C22 40 24 42 27 42H46"/><path d="M18 24H37C40 24 42 26 42 29V46"/></ActionIconBase>; }
export function IconResizePdfPages() { return <ActionIconBase color={PDF_RED}><path d="M21 41L43 19M21 41V32M21 41H30M43 19V28M43 19H34"/></ActionIconBase>; }
export function IconPdfMetadataEditor() { return <ActionIconBase color={PDF_RED}><circle cx="32" cy="32" r="10"/><path d="M32 29V29.5M32 33V38"/></ActionIconBase>; }
export function IconPdfOptimizer() { return <ActionIconBase color={PDF_RED}><path d="M36 18L25 32H33L29 46L41 30H33L36 18Z"/></ActionIconBase>; }
export function IconPdfFileSizeChecker() { return <ActionIconBase color={PDF_RED}><rect x="20" y="28" width="24" height="9" rx="2"/><path d="M26 28V32M32 28V32M38 28V32"/></ActionIconBase>; }
export function IconPdfPageCounter() { return <ActionIconBase color={PDF_RED}><path d="M24 22L22 42M39 22L37 42M20 29H41M19 36H40"/></ActionIconBase>; }
export function IconPdfBookletCreator() { return <ActionIconBase color={PDF_RED}><path d="M32 24C27 20 22 21 19 24V42C23 39 28 39 32 42V24Z"/><path d="M32 24C37 20 42 21 45 24V42C41 39 36 39 32 42V24Z"/></ActionIconBase>; }
export function IconSignPdf() { return <ActionIconBase color={PDF_RED}><path d="M19 38C22 32 24 42 27 36C30 30 32 42 35 36C38 30 40 40 45 35"/></ActionIconBase>; }
export function IconEsignPdf() { return <ActionIconBase color={PDF_RED}><path d="M19 38C22 32 24 42 27 36C30 30 32 42 35 36C38 30 40 40 45 35"/></ActionIconBase>; }
export function IconCertificateSignPdf() { return <ActionIconBase color={PDF_RED}><circle cx="32" cy="27" r="8"/><path d="M28 27L31 30L36 24M27 34L25 44L32 40L39 44L37 34"/></ActionIconBase>; }
export function IconVerifyPdfSignature() { return <ActionIconBase color={PDF_RED}><path d="M32 18L44 22V31C44 39 38 43 32 45C26 43 20 39 20 31V22L32 18Z"/><path d="M26 31L30 35L38 27"/></ActionIconBase>; }
export function IconEditPdf() { return <ActionIconBase color={PDF_RED}><path d="M21 42L23 34L39 18L45 24L29 40L21 42Z"/><path d="M36 21L42 27"/></ActionIconBase>; }
export function IconAnnotatePdf() { return <ActionIconBase color={PDF_RED}><path d="M21 22H43C45 22 46 23 46 25V35C46 37 45 38 43 38H31L24 44V38H21C19 38 18 37 18 35V25C18 23 19 22 21 22Z"/></ActionIconBase>; }
export function IconDrawOnPdf() { return <ActionIconBase color={PDF_RED}><path d="M21 42L23 34L39 18L45 24L29 40L21 42Z"/><path d="M36 21L42 27"/></ActionIconBase>; }
export function IconHighlightPdf() { return <ActionIconBase color={PDF_RED}><path d="M23 39L26 30L38 18L44 24L32 36L23 39Z"/><path d="M20 44H35"/></ActionIconBase>; }
export function IconAddTextToPdf() { return <ActionIconBase color={PDF_RED}><path d="M20 22H44M20 29H44M20 36H35"/></ActionIconBase>; }
export function IconAddWatermark() { return <ActionIconBase color={PDF_RED}><path d="M32 18C37 25 41 29 41 35C41 40 37 44 32 44C27 44 23 40 23 35C23 29 27 25 32 18Z"/></ActionIconBase>; }
export function IconRemoveWatermark() { return <ActionIconBase color={PDF_RED}><path d="M32 18C37 25 41 29 41 35C41 40 37 44 32 44C27 44 23 40 23 35C23 29 27 25 32 18Z"/><path d="M22 42L42 22"/></ActionIconBase>; }
export function IconAddHeaderFooter() { return <ActionIconBase color={PDF_RED}><rect x="20" y="18" width="24" height="28" rx="2"/><path d="M20 25H44M20 39H44"/></ActionIconBase>; }
export function IconAddPageNumbers() { return <ActionIconBase color={PDF_RED}><path d="M24 22L22 42M39 22L37 42M20 29H41M19 36H40"/></ActionIconBase>; }
export function IconFillPdfForm() { return <ActionIconBase color={PDF_RED}><path d="M21 23H24M29 23H43M21 31H24M29 31H43M21 39H24M29 39H40"/></ActionIconBase>; }
export function IconComparePdfs() { return <ActionIconBase color={PDF_RED}><rect x="18" y="20" width="11" height="24" rx="2"/><rect x="35" y="20" width="11" height="24" rx="2"/><path d="M29 32H35"/></ActionIconBase>; }
export function IconOcrPdf() { return <ActionIconBase color={PDF_RED}><rect x="19" y="20" width="26" height="23" rx="2"/><path d="M19 31H45M25 37H39"/></ActionIconBase>; }
export function IconScannedPdfToSearchable() { return <ActionIconBase color={PDF_RED}><rect x="19" y="20" width="26" height="23" rx="2"/><path d="M19 31H45M25 37H39"/><path d="M39 19L45 25"/></ActionIconBase>; }
export function IconBatchPdfConverter() { return <ActionIconBase color={PDF_RED}><path d="M32 18L44 24L32 30L20 24L32 18Z"/><path d="M20 31L32 37L44 31M20 38L32 44L44 38"/></ActionIconBase>; }

export const ICON_COLORS = {
  "word-to-pdf": "#2B579A",
  "excel-to-pdf": "#217346",
  "powerpoint-to-pdf": "#D24726",
  "jpg-to-pdf": "#7B3FA0",
  "autocad-to-pdf": "#CC2222",
  "openoffice-to-pdf": "#0E85CD",
  "ebooks-to-pdf": "#E67E22",
  "iwork-to-pdf": "#1C1C1E",
  "publisher-to-pdf": "#077568",
  "dicom-to-pdf": "#00838F",
  "pdf-to-word": "#2B579A",
  "pdf-to-excel": "#217346",
  "pdf-to-powerpoint": "#D24726",
  "pdf-to-jpg": "#7B3FA0",
  "pdf-to-png": "#7B3FA0",
  "extract-pdf-images": "#7B3FA0",
  "pdf-to-pdfa": "#2B579A",
  "merge-pdf": "#EC1C24",
  "split-pdf": "#EC1C24",
  "protect-pdf": "#EC1C24",
  "unlock-pdf": "#EC1C24",
  "redact-pdf": "#EC1C24",
  "pdf-converter": "#EC1C24",
  "compress-pdf": "#EC1C24",
  "delete-pdf-pages": "#EC1C24",
  "rotate-pdf": "#EC1C24",
  "flatten-pdf": "#EC1C24",
  "repair-pdf": "#EC1C24",
  "print-ready-pdf": "#EC1C24",
  "word-to-html": "#2B579A",
  "word-to-jpg": "#2B579A",
  "rtf-to-pdf": "#2B579A",
  "txt-to-pdf": "#2B579A",
  "pdf-to-rtf": "#2B579A",
  "pdf-to-txt": "#2B579A",
  "excel-to-csv": "#217346",
  "excel-to-json": "#217346",
  "csv-to-excel": "#217346",
  "json-to-excel": "#217346",
  "ppt-to-images": "#D24726",
  "images-to-ppt": "#D24726",
  "png-to-pdf": "#7B3FA0",
  "tiff-to-pdf": "#7B3FA0",
  "pdf-to-tiff": "#7B3FA0",
  "webp-to-pdf": "#7B3FA0",
  "pdf-to-webp": "#7B3FA0",
  "pdf-to-bmp": "#7B3FA0",
  "svg-to-pdf": "#7B3FA0",
  "pdf-to-svg": "#7B3FA0",
  "heic-to-pdf": "#7B3FA0",
  "pdf-to-gif": "#7B3FA0",
  "convert-images": "#7B3FA0",
  "resize-images": "#7B3FA0",
  "crop-images": "#7B3FA0",
  "rotate-images": "#7B3FA0",
  "remove-background": "#7B3FA0",
  "compress-images": "#7B3FA0",
  "image-to-text": "#7B3FA0",
  "ocr-image": "#7B3FA0",
  "handwriting-ocr": "#7B3FA0",
  "odt-to-pdf": "#0E85CD",
  "ods-to-pdf": "#0E85CD",
  "odp-to-pdf": "#0E85CD",
  "epub-to-pdf": "#E67E22",
  "mobi-to-pdf": "#E67E22",
  "pdf-to-epub": "#E67E22",
  "pdf-to-mobi": "#E67E22",
  "encrypt-pdf": "#EC1C24",
  "decrypt-pdf": "#EC1C24",
  "remove-pdf-password": "#EC1C24",
  "change-pdf-password": "#EC1C24",
  "extract-pdf-pages": "#EC1C24",
  "reorder-pdf-pages": "#EC1C24",
  "duplicate-pdf-pages": "#EC1C24",
  "crop-pdf": "#EC1C24",
  "resize-pdf-pages": "#EC1C24",
  "pdf-a-converter": "#EC1C24",
  "pdf-metadata-editor": "#EC1C24",
  "pdf-optimizer": "#EC1C24",
  "pdf-file-size-checker": "#EC1C24",
  "pdf-page-counter": "#EC1C24",
  "pdf-booklet-creator": "#EC1C24",
  "sign-pdf": "#EC1C24",
  "esign-pdf": "#EC1C24",
  "certificate-sign-pdf": "#EC1C24",
  "verify-pdf-signature": "#EC1C24",
  "edit-pdf": "#EC1C24",
  "annotate-pdf": "#EC1C24",
  "draw-on-pdf": "#EC1C24",
  "highlight-pdf": "#EC1C24",
  "add-text-to-pdf": "#EC1C24",
  "add-watermark": "#EC1C24",
  "remove-watermark": "#EC1C24",
  "add-header-footer": "#EC1C24",
  "add-page-numbers": "#EC1C24",
  "fill-pdf-form": "#EC1C24",
  "compare-pdfs": "#EC1C24",
  "ocr-pdf": "#EC1C24",
  "scanned-pdf-to-searchable": "#EC1C24",
  "batch-pdf-converter": "#EC1C24",
  "pdf-to-zip": "#EC1C24",
  "zip-to-pdf": "#EC1C24",
  "html-to-pdf": "#EC1C24",
  "pdf-to-html": "#EC1C24",
  "xml-to-pdf": "#EC1C24",
  "ai-document-qa": "#EC1C24",
  "ai-invoice-reader": "#EC1C24",
  "ai-pdf-chat": "#EC1C24",
  "ai-pdf-rewrite": "#EC1C24",
  "ai-pdf-summary": "#EC1C24",
  "ai-pdf-translator": "#EC1C24",
  "ai-resume-parser": "#EC1C24",
  "ai-table-extraction": "#EC1C24",
};