import { PowerPointPdfLandingPage } from '@/components/powerpoint-pdf-landing-page';

const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/powerpoint-to-pdf`;

export const metadata  = {
  title: 'PowerPoint to PDF Converter Online Free | FreePDFConvert',
  description:
    'Convert PowerPoint to PDF online for free. Turn PPT and PPTX presentations into PDF files that are easy to share, view and print.',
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
    title: 'PowerPoint to PDF Converter Online Free',
    description:
      'Convert PowerPoint presentations to PDF online. Upload a PPT or PPTX file and download your PDF.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'PowerPoint to PDF Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PowerPoint to PDF Converter Online Free',
    description:
      'Convert PPT and PPTX PowerPoint presentations to PDF online.',
    images: [`${SITE_URL}/og-image.png`],
  },
};

const THEME = {
  primary: '#D24726',
  light: '#FDF0EC',
};

const FAQS = [
  {
    q: 'How do I convert PowerPoint to PDF?',
    a: 'Upload your PowerPoint presentation using the converter above, start the conversion, and download the resulting PDF file when processing is complete.',
  },
  {
    q: 'Can I convert PowerPoint to PDF online for free?',
    a: 'Yes. You can use the online converter on this page to convert a supported PowerPoint presentation to PDF without installing desktop conversion software.',
  },
  {
    q: 'Can I convert PPT and PPTX files to PDF?',
    a: 'Yes. This PowerPoint to PDF tool supports both PPT and PPTX presentation files.',
  },
  {
    q: 'What is the difference between PPT and PPTX?',
    a: 'PPT is the older PowerPoint presentation format. PPTX is the newer Office Open XML presentation format used by modern versions of Microsoft PowerPoint.',
  },
  {
    q: 'Can I open a PowerPoint PDF on my phone?',
    a: 'Yes. PDF files can be viewed on smartphones and tablets using a compatible PDF viewer or browser.',
  },
  {
    q: 'Why should I convert a PowerPoint presentation to PDF?',
    a: 'A PDF is useful for sharing, printing and viewing a presentation without requiring the recipient to edit or open the original PowerPoint file.',
  },
  {
    q: 'Will my PowerPoint slides look exactly the same in PDF?',
    a: 'The converter is designed to convert your slides into a PDF document. The final appearance can depend on the original presentation and the conversion process, so review the downloaded PDF before sharing it.',
  },
  {
    q: 'Can I convert a PowerPoint presentation without Microsoft PowerPoint?',
    a: 'You can upload a supported PPT or PPTX file to this online converter without having Microsoft PowerPoint installed on your device.',
  },
];

export default function Page() {
  return (
    <PowerPointPdfLandingPage
      slug="powerpoint-to-pdf"
      headline="PowerPoint to PDF Converter"
      description="Convert PowerPoint presentations to PDF online. Supports PPT and PPTX files for convenient sharing, viewing and printing."
      accept=".ppt,.pptx"
      formats={['PPT', 'PPTX']}
      theme={THEME}
      howTo={[
        'Upload your PPT or PPTX PowerPoint presentation.',
        'Start converting your presentation to PDF.',
        'Wait for the conversion to finish.',
        'Download your converted PDF file.',
      ]}
      features={[
        'Supports PPT and PPTX Files',
        'Online PowerPoint Conversion',
        'Convert Presentations to PDF',
        'No Desktop Software Required',
        'PDF Files for Easy Sharing',
        'Works on Supported Devices',
      ]}
      faqs={FAQS}
      introTitle="Convert PowerPoint to PDF Online"
      intro={[
        'Need to convert a PowerPoint presentation to PDF? Use this online PowerPoint to PDF converter to turn supported PPT and PPTX files into PDF documents. Upload your presentation, start the conversion and download the resulting file.',
        'A PDF version of a presentation is convenient when you want to share slides, distribute a project, print a presentation or let someone view your work without editing the original PowerPoint file.',
      ]}
      sections={[
        {
          heading: 'PowerPoint to PDF Converter',
          paragraphs: [
            'PowerPoint is commonly used to create business presentations, school assignments, training materials, lectures and project slides. Converting PowerPoint to PDF gives you another format for distributing and viewing your presentation.',
            'Use the converter above to upload a supported presentation and create a PDF copy. You can then save the converted document to your device and share it when needed.',
          ],
        },
        {
          heading: 'Convert PPT to PDF and PPTX to PDF',
          paragraphs: [
            'PowerPoint presentations commonly use the PPT and PPTX file extensions. PPT is the older presentation format, while PPTX is the newer format used by modern PowerPoint versions.',
            'This page supports both formats. If you are looking for a dedicated conversion page, you can also use our pages for [PPT to PDF](/ppt-to-pdf) and [PPTX to PDF](/pptx-to-pdf).',
          ],
        },
        {
          heading: 'How to Convert PowerPoint to PDF',
          paragraphs: [
            'Converting a presentation is straightforward. Select the PowerPoint file from your device, upload it to the converter and start the conversion. Once processing is complete, download the PDF.',
          ],
          bullets: [
            'Choose your PPT or PPTX presentation.',
            'Upload the presentation to the converter.',
            'Start the PowerPoint to PDF conversion.',
            'Download the completed PDF document.',
          ],
        },
        {
          heading: 'Why Save a PowerPoint Presentation as PDF?',
          paragraphs: [
            'PDF is a practical format for sharing presentation content with people who may not use the same presentation software. It can also be convenient for printing, reviewing and keeping a copy of completed slides.',
          ],
          bullets: [
            'Share slides in a widely supported document format.',
            'Make presentations convenient to print.',
            'Send a PDF copy by email or messaging apps.',
            'Keep a document copy of completed presentations.',
            'View presentation content on different devices.',
          ],
        },
        {
          heading: 'Convert PowerPoint to PDF on Windows, Mac and Mobile',
          paragraphs: [
            'You can use this online converter from a supported browser on a computer, tablet or smartphone. Upload a compatible PowerPoint presentation and download the PDF after conversion. No desktop PowerPoint installation is required to use the online tool.',
          ],
        },
      ]}
    />
  );
}