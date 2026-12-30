import { PowerPointPdfLandingPage } from '@/components/powerpoint-pdf-landing-page';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/ppt-to-pdf`;

export const metadata = {
  title: 'PPT to PDF Converter Online Free | Convert PPT to PDF',
  description:
    'Convert PPT to PDF online for free. Upload an old PowerPoint PPT presentation and download a PDF document for easy sharing and printing.',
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
    title: 'PPT to PDF Converter Online Free',
    description:
      'Convert PPT PowerPoint presentations into PDF files online. Upload your PPT file and download the converted PDF.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'PPT to PDF Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PPT to PDF Converter Online Free',
    description:
      'Convert older PowerPoint PPT files to PDF online.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const THEME = {
  primary: '#D24726',
  light: '#FDF0EC',
};

const FAQS = [
  {
    q: 'How can I convert PPT to PDF?',
    a: 'Upload your PPT presentation to the converter above, start the conversion and download your PDF file after processing is complete.',
  },
  {
    q: 'Can I convert PPT to PDF online for free?',
    a: 'Yes. This online tool lets you convert supported PPT presentation files to PDF without installing a desktop converter.',
  },
  {
    q: 'What is a PPT file?',
    a: 'PPT is a Microsoft PowerPoint presentation file format used to store slides, text, images and other presentation content. It is the older format that came before PPTX.',
  },
  {
    q: 'Can I convert an old PowerPoint PPT file to PDF?',
    a: 'Yes. Upload your supported PPT presentation to the converter to create a PDF version.',
  },
  {
    q: 'Does this PPT to PDF converter support PPTX?',
    a: 'This page is focused on PPT files. For PPTX presentations, use our dedicated PPTX to PDF converter.',
  },
  {
    q: 'Why convert PPT files to PDF?',
    a: 'PDF is useful for sharing and printing presentations. It also allows people to view your slides using a PDF reader instead of needing the original presentation software.',
  },
  {
    q: 'Can I convert PPT to PDF without PowerPoint?',
    a: 'You can use this browser-based converter without installing Microsoft PowerPoint on your device.',
  },
  {
    q: 'Can I view the converted PPT PDF on mobile?',
    a: 'Yes. Once downloaded, the PDF can be opened on a phone or tablet with a compatible PDF viewer.',
  },
];

export default function Page() {
  return (
    <PowerPointPdfLandingPage
      slug="ppt-to-pdf"
      headline="PPT to PDF Converter"
      description="Convert PPT PowerPoint presentation files to PDF online. Upload a supported PPT document and download your PDF."
      accept=".ppt"
      formats={['PPT']}
      theme={THEME}
      howTo={[
        'Select your PowerPoint PPT file.',
        'Upload the PPT presentation.',
        'Start the PPT to PDF conversion.',
        'Download your converted PDF file.',
      ]}
      features={[
        'PPT File Conversion',
        'Online PPT to PDF Tool',
        'Convert Slides to PDF',
        'No PowerPoint Installation Needed',
        'PDF for Sharing and Printing',
        'Simple Conversion Process',
      ]}
      faqs={FAQS}
      introTitle="Convert PPT to PDF Online"
      intro={[
        'Use this PPT to PDF converter to turn a Microsoft PowerPoint PPT presentation into a PDF document. Upload your PPT file, start the conversion and download the resulting PDF when it is ready.',
        'The PPT format is used by older PowerPoint presentations. Converting these files to PDF can make them easier to share with colleagues, teachers, classmates or clients who only need to view the slides.',
      ]}
      sections={[
        {
          heading: 'PPT to PDF Converter',
          paragraphs: [
            'A PPT file can contain multiple presentation slides with text, pictures, diagrams and other content. When you need to distribute a presentation as a document, converting PPT to PDF provides a convenient alternative to sharing the original editable file.',
            'This page is focused on PPT to PDF conversion. Select your supported PPT file above and use the online converter to create a PDF copy.',
          ],
        },
        {
          heading: 'Convert an Old PowerPoint PPT File to PDF',
          paragraphs: [
            'Older PowerPoint presentations may use the .ppt extension. If you have a presentation saved in this format, you can upload it here and convert it to PDF without first opening it in desktop PowerPoint.',
            'If your presentation uses the newer PPTX format, visit our [PPTX to PDF converter](/pptx-to-pdf). You can also visit our general [PowerPoint to PDF converter](/powerpoint-to-pdf) for information about both presentation formats.',
          ],
        },
        {
          heading: 'How to Convert PPT to PDF',
          paragraphs: [
            'You can create a PDF from a supported PPT presentation using a simple upload and conversion process.',
          ],
          bullets: [
            'Find the PPT file on your computer or mobile device.',
            'Upload the file using the converter above.',
            'Start converting the PowerPoint presentation.',
            'Download the generated PDF document.',
          ],
        },
        {
          heading: 'Benefits of Converting PPT to PDF',
          paragraphs: [
            'A PDF copy can be useful when you need to distribute presentation slides in a format that is easy to open and print. It is also a practical way to keep a viewable copy of an older presentation.',
          ],
          bullets: [
            'Share presentation slides as a PDF document.',
            'Make a presentation easier to print.',
            'Send slides to people without sharing the editable PPT file.',
            'Keep a PDF copy for reference or archiving.',
            'Open the converted file with a compatible PDF reader.',
          ],
        },
        {
          heading: 'PPT vs PPTX',
          paragraphs: [
            'PPT is the older Microsoft PowerPoint presentation format. PPTX is the newer Office Open XML format. Both formats are used for presentations, but they have different file extensions and underlying structures.',
            'Use this page for PPT files and our separate PPTX page for files ending in .pptx.',
          ],
        },
      ]}
    />
  );
}