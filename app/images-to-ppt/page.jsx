import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_images_to_ppt } from '@/components/faq/Faqimages-to-ppt';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';


const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/images-to-ppt`;

export const metadata = {
  title: 'Images to PPT Converter Online Free | JPG & PNG to PowerPoint',

  description:
    'Convert images to PPT online for free. Turn JPG, PNG, and WEBP images into a PowerPoint presentation with one image per slide.',

  keywords: [
    'images to ppt',
    'image to ppt',
    'images to ppt online',
    'images to ppt slides',
    'convert images to ppt',
    'jpg to ppt',
    'png to ppt',
    'webp to ppt',
    'convert jpg images to ppt',
    'convert multiple images to ppt',
    'images to powerpoint',
    'photos to powerpoint'
  ],

  alternates: {
    canonical: PAGE_URL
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
  },

  openGraph: {
    type: 'website',
    url: PAGE_URL,
    title: 'Images to PPT Converter Online Free | JPG & PNG to PowerPoint',
    description:
      'Convert JPG, PNG, and WEBP images to PowerPoint presentations online for free.',
    siteName: 'FreePDFConvert',
    locale: 'en_US'
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Images to PPT Converter Online Free',
    description:
      'Convert JPG, PNG, and WEBP images into PowerPoint slides online for free.'
  }
};


const THEME = {
  primary: '#D24726',
  light: '#FDF0EC'
};


const FORMATS = [
  "JPG",
  "PNG",
  "WEBP",
  "PPTX"
];


const HOW_TO = [
  "Upload one or more JPG, PNG, or WEBP images",
  "Arrange your images in the order you want for your PowerPoint slides",
  "Convert the images to a PowerPoint presentation",
  "Download your PPTX file and open it in PowerPoint or Google Slides"
];


const FEATURES = [
  "One Image Per PowerPoint Slide",
  "JPG, PNG & WEBP Support",
  "Multiple Images at Once",
  "Automatic Slide Fit",
  "Fast PPTX Generation",
  "Free Online Image to PPT Converter"
];





const IMAGE_PPT_TIPS = [
  {
    question: "How to flip an image in PowerPoint",
    answer:
      "In PowerPoint, select the image, open the Picture Format options, choose Rotate, and select Flip Horizontal or Flip Vertical."
  },

  {
    question: "How to compress images in PowerPoint",
    answer:
      "Select an image in PowerPoint and use the Picture Format options to compress pictures. Choose an appropriate resolution to reduce presentation file size."
  },

  {
    question: "How to blur an image in PowerPoint",
    answer:
      "Select the image and use PowerPoint's Artistic Effects options to apply a blur effect. You can adjust the effect before presenting or exporting the slide."
  },

  {
    question: "How to make an image transparent in PowerPoint",
    answer:
      "PowerPoint provides transparency controls for pictures. Select the image and use the Picture Format options to adjust its transparency."
  },

  {
    question: "How to mirror an image in PowerPoint",
    answer:
      "Select the picture, open the Rotate options, and choose Flip Horizontal to create a mirrored version of the image."
  },

  {
    question: "How to save a PowerPoint slide as an image",
    answer:
      "PowerPoint can save an individual slide as an image. Use Save As or Export and choose an image format such as PNG or JPG."
  }
];


const RELATED = [
  "ppt-to-images",
  "powerpoint-to-pdf",
  "jpg-to-pdf",
  "pdf-to-jpg"
];


function JsonLd() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_URL
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Images to PPT",
        "item": PAGE_URL
      }
    ]
  };


  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Images to PPT Converter",
    "url": PAGE_URL,
    "description":
      "Free online tool to convert JPG, PNG, and WEBP images into PowerPoint PPTX presentations.",
    "applicationCategory": "MultimediaApplication",
    "applicationSubCategory": "Presentation Software",
    "operatingSystem": "Web Browser",
    "browserRequirements": "Requires JavaScript and a modern web browser",
    "isAccessibleForFree": true,
    "featureList": [
      "Convert images to PPT",
      "Convert JPG to PowerPoint",
      "Convert PNG to PowerPoint",
      "Convert WEBP to PowerPoint",
      "Convert multiple images to PPT",
      "Create one PowerPoint slide per image"
    ],
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };


  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to convert images to PPT",
    "description":
      "Convert JPG, PNG, or WEBP images into a PowerPoint presentation.",
    "totalTime": "PT2M",
    "tool": [
      {
        "@type": "HowToTool",
        "name": "FreePDFConvert Images to PPT Converter"
      }
    ],
    "step": HOW_TO.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step
    }))
  };


  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };


  const schemas = [
    breadcrumbSchema,
    softwareSchema,
    howToSchema,
    faqSchema
  ];


  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schemas)
      }}
    />
  );
}


export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <JsonLd />

      <SiteHeader theme={THEME} />


      {/* MAIN TOOL */}
      <main>
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="images-to-ppt-heading"
        >
          <div className="mb-6 text-center">
            <h1
              id="images-to-ppt-heading"
              className="text-3xl font-bold tracking-tight sm:text-4xl"style={{ color: THEME.primary }}
            >
              Images to PPT Converter
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-base leading-7">
              Convert images to PPT online for free. Turn JPG, PNG, and WEBP
              pictures into a PowerPoint presentation with one image per slide.
            </p>
          </div>


          <ToolConverter
            slug="images-to-ppt"
            headline="Convert Images to PowerPoint"
            description="Convert JPG, PNG, and WEBP images into a PowerPoint PPTX presentation."
            icon="Presentation"
            accept="image/jpeg,image/png,image/webp"
            multiple={true}
            theme={THEME}
            formats={FORMATS}
          />


          <p className="mt-4 text-center text-sm text-gray-600">
            Convert JPG, PNG, or WEBP images to PPTX online without installing
            desktop software.
          </p>
        </section>


     

        {/* HOW TO */}
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />
   <ToolsGrid
          heading="Related Tools"
          currentSlug="images-to-ppt"
          theme={THEME}
        />

        {/* FEATURES */}
        <Features
          features={FEATURES}
          theme={THEME}
        />
                  <PageThemeSync theme={THEME} />
        
  <InternalResourceLinks
  currentSlug="images-to-ppt"
theme={THEME}
/>

        {/* SEO CONTENT */}
        <section
          className="mx-auto max-w-[960px] px-5 py-12"
          aria-labelledby="about-images-to-ppt"
        >
          <h2
            id="about-images-to-ppt"
            className="text-2xl font-bold"style={{ color: THEME.primary }}
          >
            Convert Images to PPT Online
          </h2>

          <div className="mt-5 space-y-4 text-base leading-7 text-gray-700">
            <p>
              Need to turn pictures into a PowerPoint presentation? Our
              <strong> images to PPT converter </strong>
              lets you combine JPG, PNG, and WEBP images into a PPTX file
              online. Each image is placed on its own PowerPoint slide so you
              can create a presentation from photos, graphics, screenshots,
              designs, or other images.
            </p>

            <p>
              You can convert multiple images to PPT in one session and keep
              the slide order organized before generating the presentation.
              The resulting PPTX file can be opened and edited in Microsoft
              PowerPoint and other compatible presentation software.
            </p>

            <p>
              If you are looking for an
              <strong> images to PPT online </strong>
              converter, a
              <strong> JPG to PPT </strong>
              converter, or a way to convert PNG images to PowerPoint, this
              tool provides a simple browser-based workflow.
            </p>
          </div>
        </section>


        {/* KEYWORD-SUPPORTING CONTENT */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="image-to-ppt-use-cases"
        >
          <h2
            id="image-to-ppt-use-cases"
            className="text-2xl font-bold"style={{ color: THEME.primary }}
          >
            Image to PPT Conversion Use Cases
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <article>
              <h3 className="text-lg font-semibold" style={{ color: THEME.primary }}>
                JPG Images to PowerPoint
              </h3>
              <p className="mt-2 text-gray-700">
                Convert JPG photos into individual PowerPoint slides for
                presentations, photo collections, reports, and visual
                projects.
              </p>
            </article>

            <article>
              <h3 className="text-lg font-semibold" style={{ color: THEME.primary }}>
                PNG Images to PowerPoint
              </h3>
              <p className="mt-2 text-gray-700">
                Turn PNG graphics, screenshots, diagrams, and other images
                into a PPTX presentation.
              </p>
            </article>

            <article>
              <h3 className="text-lg font-semibold" style={{ color: THEME.primary }}>
                Multiple Images to PPT
              </h3>
              <p className="mt-2 text-gray-700">
                Upload multiple images and create a presentation with a
                separate slide for each image.
              </p>
            </article>

            <article>
              <h3 className="text-lg font-semibold" style={{ color: THEME.primary }}>
                Images to PPT Slides
              </h3>
              <p className="mt-2 text-gray-700">
                Create a slide deck from pictures while keeping each uploaded
                image on its own slide.
              </p>
            </article>
          </div>
        </section>


        {/* QUESTIONS FROM SEMRUSH CLUSTER */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="powerpoint-image-questions"
        >
          <h2
            id="powerpoint-image-questions"
            className="text-2xl font-bold"style={{ color: THEME.primary }}
          >
            Common PowerPoint Image Questions
          </h2>

          <div className="mt-6 space-y-6">
            {IMAGE_PPT_TIPS.map((item) => (
              <article key={item.question}>
                <h3 className="text-lg font-semibold" style={{ color: THEME.primary }}>
                  {item.question}
                </h3>

                <p className="mt-2 leading-7 text-gray-700">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </section>


        {/* FAQ */}
        <section
          aria-labelledby="images-to-ppt-faq"
          className="mx-auto max-w-[960px] px-5"
        >
        

          <FAQ_images_to_ppt
            faqs={FAQS}
            theme={THEME}
          />
        </section>


        {/* INTERNAL LINKS */}
        <section
          className="mx-auto max-w-[960px] px-5 py-10"
          aria-labelledby="related-converters"
        >
          <h2
            id="related-converters"
            className="mb-5 text-2xl font-bold" style={{ color: THEME.primary }}
          >
            Related File Converters
          </h2>

          <nav
            className="grid gap-3 sm:grid-cols-2"
            aria-label="Related file converters"
          >
            <a
              href="/ppt-to-images"
              className="rounded-lg border p-4 font-medium hover:underline"style={{ color: THEME.primary }}
            >
              PPT to Images Converter
            </a>

            <a
              href="/powerpoint-to-pdf"
              className="rounded-lg border p-4 font-medium hover:underline"style={{ color: THEME.primary }}
            >
              PowerPoint to PDF Converter
            </a>

            <a
              href="/jpg-to-pdf"
              className="rounded-lg border p-4 font-medium hover:underline"style={{ color: THEME.primary }}
            >
              JPG to PDF Converter
            </a>

            <a
              href="/pdf-to-jpg"
              className="rounded-lg border p-4 font-medium hover:underline"style={{ color: THEME.primary }}
            >
              PDF to JPG Converter
            </a>
          </nav>
        </section>


     

      </main>


      <SiteFooter theme={THEME}/>
    </div>
  );
}