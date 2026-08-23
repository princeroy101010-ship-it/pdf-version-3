import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  MessageCircle,
  HelpCircle,
  ShieldQuestion,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageThemeSync } from "@/context/theme-context";

export const metadata = {
  title: "Contact Us — Free PDF Convert",
  description:
    "Contact Free PDF Convert for help with PDF conversion, file processing, technical issues, feedback, and general questions.",
  keywords: [
    "contact Free PDF Convert",
    "Free PDF Convert support",
    "PDF converter support",
    "online PDF converter help",
    "PDF conversion support",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us — Free PDF Convert",
    description:
      "Get help with Free PDF Convert PDF tools, file conversion, technical issues, and feedback.",
    url: "/contact",
    type: "website",
  },
};

const topics = [
  {
    icon: HelpCircle,
    title: "Tool Help",
    description:
      "Having trouble using a PDF converter or another file processing tool?",
  },
  {
    icon: ShieldQuestion,
    title: "Privacy Questions",
    description:
      "Have questions about file processing, privacy, or how information is handled?",
  },
  {
    icon: MessageCircle,
    title: "Feedback",
    description:
      "Tell us what you like, what could be improved, or which tool you want next.",
  },
];

export default function ContactPage() {
  return (
    <>
    <SiteHeader/>
<main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b border-[#eee]">
        <div className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#667085] transition hover:text-[#D24726]"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
          <PageThemeSync theme={THEME} />

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D24726]/10">
            <Mail className="size-7 text-[#D24726]" />
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl">
            Contact Free PDF Convert
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#667085] sm:text-lg">
            Need help with a PDF conversion, file processing tool, technical
            issue, or have feedback? We&apos;d like to hear from you.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">

          {/* Main contact card */}
          <div className="rounded-2xl border border-[#e8e8e8] p-7 sm:p-8">
            <h2 className="text-2xl font-bold text-[#111827]">
              How can we help?
            </h2>

            <p className="mt-3 text-[15px] leading-7 text-[#667085]">
              For the fastest help, include the name of the tool you were
              using and describe what happened. If you received an error,
              include the error message and relevant details.
            </p>

            {/* Email area */}
            <div className="mt-8 rounded-xl bg-[#fafafa] p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D24726]/10">
                  <Mail className="size-5 text-[#D24726]" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#111827]">
                    Email Support
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-[#667085]">
                    Contact our support team using the email address provided
                    in the website footer.
                  </p>
                </div>
              </div>
            </div>

            {/* What to include */}
            <div className="mt-8">
              <h3 className="font-semibold text-[#111827]">
                What to include in your message
              </h3>

              <ul className="mt-4 space-y-3">
                {[
                  "The PDF or file tool you were using",
                  "A short description of the problem",
                  "Any error message you received",
                  "The browser or device you were using",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-6 text-[#667085]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D24726]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Topics */}
          <div>
            <h2 className="text-2xl font-bold text-[#111827]">
              Contact topics
            </h2>

            <p className="mt-3 text-[15px] leading-7 text-[#667085]">
              You can contact us about any part of the Free PDF Convert
              experience.
            </p>

            <div className="mt-6 space-y-4">
              {topics.map((topic) => {
                const Icon = topic.icon;

                return (
                  <div
                    key={topic.title}
                    className="rounded-2xl border border-[#e8e8e8] p-5 transition hover:border-[#D24726]/30 hover:shadow-sm"
                  >
                    <div className="flex gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D24726]/10">
                        <Icon className="size-5 text-[#D24726]" />
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#111827]">
                          {topic.title}
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-[#667085]">
                          {topic.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* Useful links */}
      <section className="border-t border-[#eee] bg-[#fafafa]">
        <div className="mx-auto max-w-5xl px-6 py-12">

          <h2 className="text-2xl font-bold text-[#111827]">
            Helpful pages
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/docs"
              className="rounded-lg border border-[#ddd] bg-white px-4 py-3 text-sm font-medium text-[#333] hover:border-[#D24726] hover:text-[#D24726]"
            >
              Documentation
            </Link>

            <Link
              href="/privacy"
              className="rounded-lg border border-[#ddd] bg-white px-4 py-3 text-sm font-medium text-[#333] hover:border-[#D24726] hover:text-[#D24726]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="rounded-lg border border-[#ddd] bg-white px-4 py-3 text-sm font-medium text-[#333] hover:border-[#D24726] hover:text-[#D24726]"
            >
              Terms of Service
            </Link>
          </div>

        </div>
      </section>
    </main>
    <SiteFooter/>
    
    </>
  );
}