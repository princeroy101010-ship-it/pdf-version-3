import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ToolConverter } from '@/components/tool-converter/client';
import { HowTo } from '@/components/how-to';
import { Features } from '@/components/Features-home';
import { ToolsGrid } from '@/components/tools-grid';
import { InternalResourceLinks } from '@/components/internal-resource-links';
import { PageThemeSync } from '@/context/theme-context';

type FAQ = {
  q: string;
  a: string;
};

type LandingPageProps = {
  slug: string;
  headline: string;
  description: string;
  accept: string;
  formats: string[];
  theme: {
    primary: string;
    light: string;
  };
  howTo: string[];
  features: string[];
  faqs: FAQ[];
  introTitle: string;
  intro: string[];
  sections: {
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
  }[];
};

function FAQSection({
  faqs,
  theme,
}: {
  faqs: FAQ[];
  theme: { primary: string; light: string };
}) {
  return (
    <section
      className="mx-auto max-w-[960px] px-5 py-12"
      aria-labelledby="conversion-faq-heading"
    >
      <h2
        id="conversion-faq-heading"
        className="text-2xl font-bold tracking-tight"
        style={{ color: theme.primary }}
      >
        Frequently Asked Questions
      </h2>

      <div className="mt-6 space-y-3">
        {faqs.map((faq, index) => (
          <details
            key={index}
            className="group rounded-xl border border-gray-200 bg-white p-5"
          >
            <summary className="cursor-pointer list-none pr-6 font-semibold text-gray-900">
              {faq.q}
            </summary>

            <p className="mt-3 leading-7 text-gray-600">
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

function StructuredData({
  slug,
  headline,
  description,
  faqs,
}: {
  slug: string;
  headline: string;
  description: string;
  faqs: FAQ[];
}) {
  const siteUrl = 'https://freepdfconvert.io';
  const pageUrl = `${siteUrl}/${slug}`;

  const applicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${pageUrl}#webapplication`,
    name: headline,
    url: pageUrl,
    description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Windows, macOS, Linux, Android, iOS',
    browserRequirements: 'Requires JavaScript and a modern web browser.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      url: pageUrl,
    },
    isAccessibleForFree: true,
    publisher: {
      '@type': 'Organization',
      '@id': `${siteUrl}#organization`,
      name: 'FreePDFConvert',
      url: siteUrl,
    },
  };

  const webpageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: headline,
    description,
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${siteUrl}#website`,
      name: 'FreePDFConvert',
      url: siteUrl,
    },
    mainEntity: {
      '@id': `${pageUrl}#webapplication`,
    },
    breadcrumb: {
      '@id': `${pageUrl}#breadcrumb`,
    },
    inLanguage: 'en',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: headline,
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(applicationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webpageSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}

export function PowerPointPdfLandingPage({
  slug,
  headline,
  description,
  accept,
  formats,
  theme,
  howTo,
  features,
  faqs,
  introTitle,
  intro,
  sections,
}: LandingPageProps) {
  return (
    <div style={{ backgroundColor: theme.light }}>
      <SiteHeader theme={theme} />

      <main>
        <StructuredData
          slug={slug}
          headline={headline}
          description={description}
          faqs={faqs}
        />

        <section
          className="mx-auto max-w-[960px] px-5 pb-12 pt-10"
          aria-labelledby="converter-heading"
        >
          <ToolConverter
            slug={slug}
            headline={headline}
            description={description}
            icon="Presentation"
            accept={accept}
            multiple={false}
            theme={theme}
            formats={formats}
          />
        </section>

        <PageThemeSync theme={theme} />

        <HowTo steps={howTo} theme={theme} headline={headline} />

        <Features features={features} theme={theme} />

        <section className="mx-auto max-w-[960px] px-5 py-12">
          <div className="prose prose-gray max-w-none">
            <h2
              className="text-2xl font-bold tracking-tight"
              style={{ color: theme.primary }}
            >
              {introTitle}
            </h2>

            {intro.map((paragraph, index) => (
              <p key={index} className="mt-4 leading-7 text-gray-600">
                {paragraph}
              </p>
            ))}

            {sections.map((section, index) => (
              <section key={index} className="mt-10">
                <h2
                  className="text-2xl font-bold tracking-tight"
                  style={{ color: theme.primary }}
                >
                  {section.heading}
                </h2>

                {section.paragraphs?.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className="mt-4 leading-7 text-gray-600"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="mt-4 space-y-2 text-gray-600">
                    {section.bullets.map((bullet, bulletIndex) => (
                      <li key={bulletIndex}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </section>

        <FAQSection faqs={faqs} theme={theme} />

        <InternalResourceLinks currentSlug={slug} theme={theme} />

        <ToolsGrid
          heading="Related PowerPoint and PDF Tools"
          currentSlug={slug}
            slugs={['powerpoint-to-pdf', 'ppt-to-pdf', 'pptx-to-pdf']}

          theme={theme}
        />

        <section className="mx-auto max-w-[960px] px-5 pb-14">
          <div
            className="rounded-2xl p-6"
            style={{ backgroundColor: theme.light }}
          >
            <h2
              className="text-2xl font-bold tracking-tight"
              style={{ color: theme.primary }}
            >
              Ready to Convert Your Presentation?
            </h2>
            <p className="mt-3 leading-7 text-gray-600">
              Upload your presentation above and create a PDF version online.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter theme={theme}/>
    </div>
  );
}