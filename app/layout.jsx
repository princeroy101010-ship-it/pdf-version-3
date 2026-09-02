import "./globals.css";
import { IBM_Plex_Sans } from "next/font/google";
import { AuthProvider } from "@/context/auth-context";
import AIChatBox from "@/components/aichatbox";
import { ThemeProvider } from "@/context/theme-context";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";

const ibmPlexSans = IBM_Plex_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const THEME = {
  primary: "#D24726",
  light: "#FDF0EC",
};

const SITE_URL = "https://freepdfconvert.io";

const GA_MEASUREMENT_ID = "G-XXXXXXXXXX";

export const metadata = {
  metadataBase: new URL(SITE_URL),

  applicationName: "FreePDFConvert",

  title: {
    default: "Free PDF Converter – Convert PDF Files Free",
    template: "%s | FreePDFConvert",
  },

  description:
    "Free PDF converter online to convert PDF files to Word, JPG, Excel and more. Create, merge, split and compress PDFs quickly and privately.",

  authors: [
    {
      name: "FreePDFConvert",
      url: SITE_URL,
    },
  ],

  creator: "FreePDFConvert",
  publisher: "FreePDFConvert",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Free PDF Converter – Convert PDF Files Free",
    description:
      "Free PDF converter online to convert PDF files to Word, JPG, Excel and more. Create, merge, split and compress PDFs quickly and privately.",
    url: SITE_URL,
    siteName: "FreePDFConvert",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FreePDFConvert – Free PDF Converter",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Free PDF Converter – Convert PDF Files Free",
    description:
      "Free PDF converter online to convert PDF files to Word, JPG, Excel and more.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: [
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
      {
        url: "/favicon-96x96.png",
        type: "image/png",
        sizes: "96x96",
      },
      {
        url: "/favicon.ico",
        type: "image/x-icon",
      },
    ],

    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },

  manifest: "/site.webmanifest",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#D24726",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={ibmPlexSans.variable}>
      <body
        style={{
          fontFamily:
            '"IBM Plex Sans", var(--font-ibm-plex-sans), sans-serif',
        }}
      >
        <Script
  async
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3052396334367957"
  crossorigin="anonymous">
</Script>
 <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-X7HW9F8FV6"
          strategy="afterInteractive"
        />
<Script src="https://quge5.com/88/tag.min.js" data-zone="273609" async data-cfasync="false"></Script>
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-X7HW9F8FV6');
          `}
        </Script>
        <ThemeProvider defaultTheme={THEME}>
          <AuthProvider>
            {children}
            <AIChatBox />
          </AuthProvider>
        </ThemeProvider>

        {/* Google Analytics 4 */}
        <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
      </body>
    </html>
  );
}