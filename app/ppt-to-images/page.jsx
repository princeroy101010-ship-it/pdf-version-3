import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_ppt_to_images } from '@/components/faq/Faqppt-to-images';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';


const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/ppt-to-images`;

export const metadata = {
  title: 'PPT to Images Converter – Convert PowerPoint to JPG & PNG',
  description:
    'Convert PPT and PPTX PowerPoint slides to JPG or PNG images online for free. Export every presentation slide as a high-quality image and download them in a ZIP file.',
  keywords: [
    'ppt to images',
    'convert ppt to images',
    'ppt to images converter',
    'powerpoint to images',
    'convert powerpoint to images',
    'export ppt to images',
    'ppt to jpg',
    'ppt to png',
    'convert ppt to jpg',
    'convert ppt to png',
    'pptx to images',
    'convert pptx to images',
    'powerpoint to jpg',
    'powerpoint to png'
  ],
  alternates: {
    canonical: PAGE_URL
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'PPT to Images Converter – Convert PowerPoint to JPG & PNG',
    description:
      'Convert PPT and PPTX PowerPoint slides to JPG or PNG images online for free. Export every slide as a high-quality image.',
    siteName: 'FreePDFConvert'
  },
  twitter: {
    card: 'summary',
    title: 'PPT to Images Converter – Convert PowerPoint to JPG & PNG',
    description:
      'Convert PPT and PPTX slides to JPG or PNG images online for free.'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  }
};

const THEME = {
  primary: '#D24726',
  light: '#FDF0EC'
};

const FORMATS = ['PPT', 'PPTX', 'JPG', 'PNG'];

const HOW_TO = [
  'Upload your PPT or PPTX PowerPoint presentation.',
  'Choose JPG or PNG as the image format.',
  'Convert the presentation and download the slide images as a ZIP file.'
];

const FEATURES = [
  'Convert PPT and PPTX slides to JPG or PNG',
  'Export every PowerPoint slide as a separate image',
  'High-resolution slide image output',
  'Preserves slide layouts, text, shapes and graphics',
  'Download multiple slide images in one ZIP file',
  'Free online PowerPoint image converter'
];



const RELATED = [
  'powerpoint-to-pdf',
  'images-to-ppt',
  'word-to-jpg',
  'pdf-to-jpg'
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'PPT to Images Converter – Convert PowerPoint to JPG & PNG',
      description:
        'Convert PPT and PPTX PowerPoint slides to JPG or PNG images online for free.',
      isPartOf: {
        '@id': `${SITE_URL}#website`
      },
      breadcrumb: {
        '@id': `${PAGE_URL}#breadcrumb`
      },
      mainEntity: {
        '@id': `${PAGE_URL}#tool`
      },
      inLanguage: 'en-US'
    },

    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: 'FreePDFConvert',
      publisher: {
        '@type': 'Organization',
        name: 'FreePDFConvert',
        url: SITE_URL
      }
    },

    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'PPT to Images',
          item: PAGE_URL
        }
      ]
    },

    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#tool`,
      name: 'PPT to Images Converter',
      url: PAGE_URL,
      description:
        'Free online tool to convert PPT and PPTX PowerPoint slides into JPG or PNG images.',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Web',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      }
    },

    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    }
  ]
};

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
        }}
      />

      <SiteHeader theme={THEME} />

      <main>
        <section className="mx-auto max-w-[960px] px-5 pt-10 pb-12">
          <ToolConverter
            slug="ppt-to-images"
            headline="PPT to Images Converter"
            description="Convert PowerPoint PPT and PPTX slides to JPG or PNG images online for free."
            icon="Presentation"
            accept=".ppt,.pptx"
            multiple={false}
            theme={THEME}
            formats={FORMATS}
          />

          <div className="mt-8 max-w-3xl">
            <h1 className="text-2xl font-bold" style={{ color: THEME.primary }}>
              PPT to Images Converter
            </h1>

            <p className="mt-4 text-base leading-7">
              Convert PPT and PPTX PowerPoint presentations to images online.
              Use this free PPT to images converter to export every slide as
              a separate JPG or PNG image without manually taking screenshots.
            </p>

            <p className="mt-3 text-base leading-7">
              Upload your PowerPoint file, choose JPG or PNG, convert the
              presentation, and download your slide images in a ZIP file.
              This tool is useful when you need to share PowerPoint slides as
              pictures, upload slides to websites, create social media
              graphics, or reuse presentation slides as images.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="how-to-convert-ppt"
          className="mx-auto max-w-[960px] px-5 pb-10"
        >
          <h2
            id="how-to-convert-ppt"
            className="text-2xl font-bold" style={{ color: THEME.primary }}
          >
            How to Convert PPT to Images
          </h2>

          <p className="mt-3 leading-7">
            Converting PowerPoint slides to images takes only a few steps.
            Upload your presentation, select the image format, and download
            the converted slides.
          </p>
        </section>


        <HowTo steps={HOW_TO} theme={THEME} />
 <ToolsGrid
          heading="Related PowerPoint & Image Tools"
          currentSlug="ppt-to-images"
          theme={THEME}
        />
        <Features features={FEATURES} theme={THEME} />
 <InternalResourceLinks
  currentSlug="ppt-to-images"
theme={THEME}
/>
                    <PageThemeSync theme={THEME} />

        <section
          aria-labelledby="powerpoint-image-formats"
          className="mx-auto max-w-[960px] px-5 py-10"
        >
          <h2
            id="powerpoint-image-formats"
            className="text-2xl font-bold"style={{ color: THEME.primary }}
          >
            Convert PowerPoint to JPG or PNG
          </h2>

          <p className="mt-3 leading-7">
            You can convert PowerPoint presentations into JPG or PNG images.
            JPG is useful when you need smaller image files, while PNG is
            useful when you want a lossless image format. Both PPT and PPTX
            presentations are supported.
          </p>

          <h3 className="mt-6 text-xl font-semibold" style={{ color: THEME.primary }}>
            Convert PPT to JPG
          </h3>

          <p className="mt-2 leading-7">
            Upload your PPT or PPTX presentation and select JPG to export
            PowerPoint slides as individual JPG images.
          </p>

          <h3 className="mt-6 text-xl font-semibold" style={{ color: THEME.primary }}>
            Convert PPT to PNG
          </h3>

          <p className="mt-2 leading-7">
            Select PNG when you want to convert each PowerPoint slide into a
            separate PNG image.
          </p>

          <h3 className="mt-6 text-xl font-semibold" style={{ color: THEME.primary }}>
            Convert PPTX to Images
          </h3>

          <p className="mt-2 leading-7">
            The converter supports PPTX presentations as well as the older
            PPT format, making it easy to export modern PowerPoint slides to
            image files.
          </p>
        </section>

        <section
          aria-labelledby="ppt-image-questions"
          className="mx-auto max-w-[960px] px-5 py-10"
        >
          <h2
            id="ppt-image-questions"
            className="text-2xl font-bold" style={{ color: THEME.primary }}
          >
            Common Questions About Converting PPT to Images
          </h2>

          <div className="mt-6 space-y-6">
            <div>
              <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                How do I convert PPT to images?
              </h3>
              <p className="mt-2 leading-7">
                Upload your PPT or PPTX presentation, choose JPG or PNG,
                convert the file, and download the resulting slide images.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                How do I convert PowerPoint to JPG?
              </h3>
              <p className="mt-2 leading-7">
                Upload your PowerPoint presentation and select JPG as the
                output format. Each slide can then be exported as an individual
                JPG image.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                How do I convert PowerPoint to PNG?
              </h3>
              <p className="mt-2 leading-7">
                Upload the presentation and select PNG as the output format to
                create individual PNG images from your PowerPoint slides.
              </p>
            </div>
          </div>
        </section>

        <FAQ_ppt_to_images faqs={FAQS} theme={THEME} />

       

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}