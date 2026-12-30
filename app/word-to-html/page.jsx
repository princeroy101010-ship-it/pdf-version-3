import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from "@/components/tool-converter/client";
import { HowTo } from '@/components/how-to';  
import { Features } from '@/components/Features-home';
import { FAQS, FAQ_word_to_html } from '@/components/faq/Faqword-to-html';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from "@/components/internal-resource-links";
import { PageThemeSync } from '@/context/theme-context';


const SITE_URL = 'https://freepdfconvert.io';
const PAGE_URL = `${SITE_URL}/word-to-html`;

export const metadata = {
  title: 'Word to HTML Converter Online Free | FreePDFConvert',
  description:
    'Convert Word to HTML online for free. Turn DOC and DOCX files into clean HTML code while preserving headings, lists, links, formatting and images.',
  keywords: [
    'word to html',
    'word to html converter',
    'convert word to html',
    'word to html convert',
    'online word to html converter',
    'word to html format',
    'convert word document to html',
    'convert docx to html',
    'word file to html converter',
    'how to convert word to html',
    'how to convert word to html file',
    'how to convert word to html code',
    'how to convert ms word to html',
    'how to change word to html',
    'word document to html'
  ],
  alternates: {
    canonical: PAGE_URL
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1
  },
  openGraph: {
    title: 'Word to HTML Converter Online Free',
    description:
      'Convert Word documents to clean HTML online for free. Supports DOC and DOCX files with headings, lists, links, formatting and images.',
    url: PAGE_URL,
    siteName: 'FreePDFConvert',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Word to HTML Converter Online Free',
    description:
      'Convert DOC and DOCX files to clean HTML code online for free.'
  }
};

const THEME = {
  primary: '#2B579A',
  light: '#EFF4FB'
};

const FORMATS = ['DOC', 'DOCX'];

const HOW_TO = [
  'Upload your Word document in DOC or DOCX format',
  'Click Convert to HTML to start the conversion',
  'Download or copy your clean HTML output'
];

const FEATURES = [
  'Clean Semantic HTML5 Markup',
  'Preserves Headings and Lists',
  'Preserves Links and Basic Formatting',
  'Extracts Embedded Images',
  'Removes Unnecessary Word Formatting',
  'Free Online Word to HTML Converter'
];


const RELATED = [
  'html-to-pdf',
  'word-to-pdf',
  'pdf-to-html',
  'txt-to-pdf'
];

function WordToHtmlJsonLd() {
  const webApplication = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Word to HTML Converter',
    url: PAGE_URL,
    description:
      'Free online tool for converting Microsoft Word DOC and DOCX documents into HTML.',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and a modern web browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    },
    featureList: [
      'Convert Word to HTML',
      'Convert DOC to HTML',
      'Convert DOCX to HTML',
      'Clean HTML output',
      'Preserve document structure',
      'Online conversion'
    ]
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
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
        name: 'Word to HTML Converter',
        item: PAGE_URL
      }
    ]
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a
      }
    }))
  };

  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to convert Word to HTML',
    description:
      'Convert a DOC or DOCX Word document into HTML online.',
    totalTime: 'PT2M',
    tool: [
      {
        '@type': 'HowToTool',
        name: 'FreePDFConvert Word to HTML Converter'
      }
    ],
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Upload your Word file',
        text: 'Upload a DOC or DOCX Word document.'
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Convert Word to HTML',
        text: 'Start the Word to HTML conversion.'
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Download the HTML',
        text: 'Download or copy the generated HTML output.'
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webApplication)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPage)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howTo)
        }}
      />
    </>
  );
}

export default function Page() {
  return (
    <div className='bg-[#FDF0EC]'>
      <WordToHtmlJsonLd />

      <SiteHeader theme={THEME} />

      <main>
        {/* Primary conversion section */}
        <section
          className="mx-auto max-w-[960px] px-5 pt-10 pb-12"
          aria-labelledby="word-to-html-heading"
        >
          <ToolConverter
            slug="word-to-html"
            headline="Word to HTML Converter Online"
            description="Convert Word documents to clean HTML online for free. Upload a DOC or DOCX file and get HTML code ready for web publishing."
            icon="FileCode"
            accept=".doc,.docx"
            multiple={false}
            formats={FORMATS}
            theme={THEME}
          />
        </section>

                         <PageThemeSync theme={THEME} />
     

   
        <HowTo
          steps={HOW_TO}
          theme={THEME}
        />

  <ToolsGrid
          heading="Related Document & PDF Tools"
          currentSlug="word-to-html"
          theme={THEME}
        />
        <Features
          features={FEATURES}
          theme={THEME}
        />
     {/* SEO content */}
        <section className="mx-auto max-w-[960px] px-5 py-12">
          <article>
            <h1 className="text-3xl font-bold tracking-tight" style={{ color: THEME.primary }}>
              Word to HTML Converter Online
            </h1>

            <p className="mt-4 text-lg leading-8">
              Convert <strong>Word to HTML</strong> online with FreePDFConvert.
              Upload a Microsoft Word DOC or DOCX document and convert it into
              clean HTML code for websites, blogs, content management systems
              and web publishing.
            </p>

            <p className="mt-4 leading-7">
              Our <strong>Word to HTML converter</strong> is designed to keep
              useful document structure such as headings, paragraphs, lists,
              links and supported formatting while reducing unnecessary
              Microsoft Word markup.
            </p>

            <h2 className="mt-10 text-2xl font-bold" style={{ color: THEME.primary }}>
              Convert Word to HTML Online
            </h2>

            <p className="mt-4 leading-7">
              If you need to <strong>convert Word to HTML</strong> without
              manually rebuilding your document, upload your DOC or DOCX file
              above. The converter processes the document and creates HTML
              output that can be used as part of a web page or online content.
            </p>

            <h2 className="mt-10 text-2xl font-bold" style={{ color: THEME.primary }}>
              Word to HTML Converter for DOC and DOCX
            </h2>

            <p className="mt-4 leading-7">
              You can use this online Word to HTML converter for supported
              Microsoft Word documents. It is useful when you need to move
              content from Word into HTML without recreating the document
              structure manually.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border p-6">
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  DOC to HTML
                </h3>
                <p className="mt-2 leading-7">
                  Convert compatible Microsoft Word DOC documents into HTML
                  for online publishing.
                </p>
              </div>

              <div className="rounded-xl border p-6">
                <h3 className="text-xl font-semibold" style={{ color: THEME.primary }}>
                  DOCX to HTML
                </h3>
                <p className="mt-2 leading-7">
                  Convert modern DOCX Word documents into cleaner HTML markup
                  for websites and web content.
                </p>
              </div>
            </div>

            <h2 className="mt-10 text-2xl font-bold" style={{ color: THEME.primary }}>
              Why Convert a Word Document to HTML?
            </h2>

            <ul className="mt-4 list-disc space-y-2 pl-6 leading-7">
              <li>Publish Word content on a website.</li>
              <li>Move document content into a CMS.</li>
              <li>Reuse headings, paragraphs and lists as web content.</li>
              <li>Extract useful content from Word documents.</li>
              <li>Reduce unnecessary Word-specific formatting.</li>
              <li>Create HTML content without manually writing every element.</li>
            </ul>

            <h2 className="mt-10 text-2xl font-bold" style={{ color: THEME.primary }}>
              How to Convert Word to HTML
            </h2>

            <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7">
              <li>
                <strong>Upload your Word file.</strong> Select a compatible
                DOC or DOCX document.
              </li>
              <li>
                <strong>Start the conversion.</strong> Click the conversion
                button to convert the Word document to HTML.
              </li>
              <li>
                <strong>Download or copy the HTML.</strong> Use the generated
                HTML for your website, blog or other web project.
              </li>
            </ol>

            <h2 className="mt-10 text-2xl font-bold" style={{ color: THEME.primary }}>
              Clean Word to HTML Conversion
            </h2>

            <p className="mt-4 leading-7">
              Microsoft Word documents can contain application-specific
              formatting and markup that is not ideal for web pages. A Word to
              HTML conversion can make it easier to reuse document content in
              an online environment.
            </p>

            <p className="mt-4 leading-7">
              FreePDFConvert focuses on producing useful HTML structure while
              preserving important document content wherever supported.
            </p>

          

            <h2 className="mt-10 text-2xl font-bold" style={{ color: THEME.primary }}>
              More Free PDF and Document Tools
            </h2>

            <p className="mt-4 leading-7">
              Need to work with another document format? Explore our related
              conversion and PDF tools to convert, edit and optimize your
              files online.
            </p>
          </article>
        </section>
  <InternalResourceLinks
  currentSlug="word-to-html"
  theme={THEME}
/>
        < FAQ_word_to_html
          faqs={FAQS}
          theme={THEME}
        />

      

      </main>

      <SiteFooter theme={THEME}/>
    </div>
  );
}