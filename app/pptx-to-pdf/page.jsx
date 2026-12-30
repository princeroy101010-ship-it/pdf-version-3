import { PowerPointPdfLandingPage } from '@/components/powerpoint-pdf-landing-page';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/pptx-to-pdf`;

export const metadata = {
  title: 'PPTX to PDF Converter Online Free | Convert PPTX to PDF',
  description:
    'Convert PPTX to PDF online for free. Upload a PowerPoint PPTX presentation and download a PDF file for sharing, viewing and printing.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'PPTX to PDF Converter Online Free',
    description:
      'Convert PPTX PowerPoint presentations to PDF online. Upload your PPTX file and download the converted document.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'PPTX to PDF Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PPTX to PDF Converter Online Free',
    description:
      'Convert PowerPoint PPTX presentations to PDF online.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const THEME = {
  primary: '#D24726',
  light: '#FDF0EC',
};

const FAQS = [
  {
    q: 'How do I convert PPTX to PDF?',
    a: 'Upload your PPTX presentation using the converter above, start the conversion and download the PDF file when processing is complete.',
  },
  {
    q: 'Can I convert PPTX to PDF online for free?',
    a: 'Yes. You can use this online PPTX to PDF converter to convert a supported presentation without installing desktop conversion software.',
  },
  {
    q: 'What is a PPTX file?',
    a: 'PPTX is the modern Microsoft PowerPoint presentation format. It is based on Office Open XML and is commonly used to save slides, text, images and presentation content.',
  },
  {
    q: 'Does this converter support PPT files?',
    a: 'This page is specifically for PPTX files. If you need to convert an older PPT presentation, use our dedicated PPT to PDF page.',
  },
  {
    q: 'How can I convert PPTX to PDF without PowerPoint?',
    a: 'Upload your supported PPTX file to this browser-based converter, start the conversion and download the PDF. You do not need to install Microsoft PowerPoint to use the online tool.',
  },
  {
    q: 'Why should I convert PPTX to PDF?',
    a: 'A PDF version is useful for sharing, viewing and printing a presentation without distributing the original editable PPTX file.',
  },
  {
    q: 'Will the converted PDF preserve my PPTX slide formatting?',
    a: 'The converter is designed to convert your presentation into PDF format. The result can depend on the original file and conversion process, so check the downloaded PDF before using it.',
  },
  {
    q: 'Can I convert PPTX to PDF on a Mac or phone?',
    a: 'You can use this online converter in a supported browser on a Mac, Windows computer, tablet or smartphone.',
  },
];

export default function Page() {
  return (
    <PowerPointPdfLandingPage
      slug="pptx-to-pdf"
      headline="PPTX to PDF Converter"
      description="Convert PPTX PowerPoint presentations to PDF online. Upload a supported PPTX file and download your PDF document."
      accept=".pptx"
      formats={['PPTX']}
      theme={THEME}
      howTo={[
        'Choose your PPTX PowerPoint presentation.',
        'Upload your PPTX file to the converter.',
        'Start converting PPTX to PDF.',
        'Download the converted PDF presentation.',
      ]}
      features={[
        'PPTX File Conversion',
        'Online PPTX to PDF Converter',
        'Convert PowerPoint Slides to PDF',
        'No Desktop Software Required',
        'PDF for Easy Sharing',
        'Works in Supported Browsers',
      ]}
      faqs={FAQS}
      introTitle="Convert PPTX to PDF Online"
      intro={[
        'Convert PPTX to PDF online using this simple PowerPoint presentation converter. Upload a supported PPTX file, start the conversion and download your PDF document when processing is complete.',
        'PPTX is the modern PowerPoint presentation format used for business slides, school projects, lectures, reports and other presentations. Creating a PDF copy makes it convenient to share or print your slides.',
      ]}
      sections={[
        {
          heading: 'PPTX to PDF Converter',
          paragraphs: [
            'A PPTX presentation can contain text, images, charts, diagrams and multiple slides. When you want to share a presentation as a document, converting PPTX to PDF gives recipients a widely supported format for viewing your content.',
            'Use the converter above to upload a PPTX file and create a PDF version. The process takes place online, so you do not need to install a desktop PDF conversion program just to use this tool.',
          ],
        },
        {
          heading: 'Convert PPTX to PDF Without PowerPoint',
          paragraphs: [
            'You do not need to open your presentation in Microsoft PowerPoint to use this online conversion page. Select your PPTX file from your device, upload it and download the resulting PDF after conversion.',
            'If you have an older presentation saved as a PPT file, use our [PPT to PDF converter](/ppt-to-pdf). For presentations in either supported format, you can also visit our [PowerPoint to PDF converter](/powerpoint-to-pdf).',
          ],
        },
        {
          heading: 'How to Convert PPTX to PDF',
          paragraphs: [
            'Follow these steps to convert your PowerPoint PPTX presentation into a PDF document.',
          ],
          bullets: [
            'Select the PPTX presentation you want to convert.',
            'Upload your file using the converter above.',
            'Start the PPTX to PDF conversion.',
            'Download your PDF when the conversion is finished.',
          ],
        },
        {
          heading: 'Why Convert a PPTX Presentation to PDF?',
          paragraphs: [
            'PDF is a useful format for distributing presentations when recipients only need to view or print the slides. It can also help you keep a separate document copy of your presentation.',
          ],
          bullets: [
            'Share slides in a commonly supported document format.',
            'Make presentation content easier to print.',
            'Send a PDF copy to colleagues or classmates.',
            'Keep a viewable copy of a completed presentation.',
            'Open the document on devices with a compatible PDF reader.',
          ],
        },
        {
          heading: 'PPTX vs PPT: Which Format Do You Have?',
          paragraphs: [
            'PPTX is the newer PowerPoint presentation format, while PPT is the older format. You can identify the file type by checking its extension: a PPTX file ends in .pptx, while a PPT file ends in .ppt.',
            'This page is dedicated to PPTX to PDF conversion. If your file ends in .ppt, use the PPT to PDF page instead.',
          ],
        },
        {
          heading: 'Convert PPTX to PDF on Windows, Mac and Mobile',
          paragraphs: [
            'This online converter can be used from a supported web browser on Windows, macOS, Android and iOS devices. Upload your presentation and download the PDF after conversion. Your device does not need a desktop PowerPoint installation to access the online tool.',
          ],
        },
      ]}
    />
  );
}