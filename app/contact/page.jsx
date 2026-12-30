import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  MessageCircle,
  HelpCircle,
  ShieldQuestion,
  Clock3,
  FileQuestion,
  LockKeyhole,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Contact Us — Free PDF Convert",
  description:
    "Contact Free PDF Convert for help with PDF tools, file processing, technical issues, privacy questions, feedback, and general support.",
  keywords: [
    "contact Free PDF Convert",
    "Free PDF Convert support",
    "PDF converter support",
    "online PDF converter help",
    "PDF conversion support",
    "PDF tool help",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us — Free PDF Convert",
    description:
      "Get help with Free PDF Convert PDF tools, file processing, technical issues, privacy questions, and feedback.",
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us — Free PDF Convert",
    description:
      "Get help with Free PDF Convert PDF tools, technical issues, privacy questions, and feedback.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const topics = [
  {
    icon: HelpCircle,
    title: "Tool Help",
    description:
      "Having trouble using a PDF converter or another file processing tool? Tell us which tool you were using and what happened.",
  },
  {
    icon: ShieldQuestion,
    title: "Privacy Questions",
    description:
      "Have questions about uploaded files, cookies, analytics, advertising, or how information is handled?",
  },
  {
    icon: MessageCircle,
    title: "Feedback",
    description:
      "Tell us what you like, what could be improved, or which PDF tool or feature you would like to see next.",
  },
  {
    icon: FileQuestion,
    title: "Technical Issues",
    description:
      "Report errors, failed conversions, unexpected results, or other technical problems with our tools.",
  },
];

const messageItems = [
  "The PDF or file tool you were using",
  "A short description of the problem",
  "Any error message you received",
  "The browser or device you were using",
  "The approximate time the issue occurred, if relevant",
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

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

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D24726]/10">
              <Mail className="size-7 text-[#D24726]" />
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl">
              Contact Free PDF Convert
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-[#667085] sm:text-lg">
              Need help with a PDF conversion, file processing tool, technical
              issue, privacy question, or have feedback? We&apos;d like to hear
              from you.
            </p>
          </div>
        </section>

        {/* Main contact content */}
        <section className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Contact card */}
            <div className="rounded-2xl border border-[#e8e8e8] p-7 sm:p-8">
              <h2 className="text-2xl font-bold text-[#111827]">
                How can we help?
              </h2>

              <p className="mt-3 text-[15px] leading-7 text-[#667085]">
                For the fastest help, tell us which Free PDF Convert tool you
                were using and clearly describe the issue. If you received an
                error, include the exact error message and other relevant
                details.
              </p>

              {/* Email support */}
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
                      For support, questions, or feedback, please use the
                      support email address listed in the Free PDF Convert
                      website footer.
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[#667085]">
                      We recommend including enough information for us to
                      understand and reproduce the issue.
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
                  {messageItems.map((item) => (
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

              {/* Privacy warning */}
              <div className="mt-8 flex gap-4 rounded-xl border border-[#eadbd6] bg-[#fffaf8] p-5">
                <LockKeyhole className="size-5 shrink-0 text-[#D24726]" />

                <div>
                  <h3 className="font-semibold text-[#111827]">
                    Protect your privacy
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-[#667085]">
                    Please do not include passwords, payment card information,
                    authentication credentials, or other highly sensitive
                    personal information in your support message.
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#667085]">
                    If you need help with a specific document, describe the
                    problem without sending sensitive information unless it is
                    necessary and appropriate to do so.
                  </p>
                </div>
              </div>
            </div>

            {/* Topics */}
            <div>
              <h2 className="text-2xl font-bold text-[#111827]">
                Contact topics
              </h2>

              <p className="mt-3 text-[15px] leading-7 text-[#667085]">
                You can contact Free PDF Convert about any part of your
                experience with our website and PDF tools.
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

              {/* Response information */}
              <div className="mt-6 rounded-2xl border border-[#e8e8e8] bg-[#fafafa] p-6">
                <div className="flex gap-4">
                  <Clock3 className="size-6 shrink-0 text-[#D24726]" />

                  <div>
                    <h3 className="font-semibold text-[#111827]">
                      Support requests
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#667085]">
                      Support requests are reviewed as they are received.
                      Response times may vary depending on the type and
                      complexity of the request.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy and trust */}
        <section className="border-t border-[#eee]">
          <div className="mx-auto max-w-5xl px-6 py-12">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#e8e8e8] p-6">
                <h2 className="text-xl font-bold text-[#111827]">
                  Privacy questions
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#667085]">
                  For information about uploaded files, cookies, analytics,
                  advertising, and how information may be processed, review
                  our Privacy Policy.
                </p>

                <Link
                  href="/privacy"
                  className="mt-4 inline-flex font-semibold text-[#D24726] hover:underline"
                >
                  Read Privacy Policy
                </Link>
              </div>

              <div className="rounded-2xl border border-[#e8e8e8] p-6">
                <h2 className="text-xl font-bold text-[#111827]">
                  Terms of Service
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#667085]">
                  Learn about acceptable use, uploaded files, service
                  availability, conversion results, and your responsibilities
                  when using Free PDF Convert.
                </p>

                <Link
                  href="/terms"
                  className="mt-4 inline-flex font-semibold text-[#D24726] hover:underline"
                >
                  Read Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Helpful links */}
        <section className="border-t border-[#eee] bg-[#fafafa]">
          <div className="mx-auto max-w-5xl px-6 py-12">
            <h2 className="text-2xl font-bold text-[#111827]">
              Helpful pages
            </h2>

            <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#667085]">
              Find more information about Free PDF Convert, our services, and
              how your information is handled.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-lg border border-[#ddd] bg-white px-4 py-3 text-sm font-medium text-[#333] transition hover:border-[#D24726] hover:text-[#D24726]"
              >
                Home
              </Link>

              <Link
                href="/privacy"
                className="rounded-lg border border-[#ddd] bg-white px-4 py-3 text-sm font-medium text-[#333] transition hover:border-[#D24726] hover:text-[#D24726]"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms"
                className="rounded-lg border border-[#ddd] bg-white px-4 py-3 text-sm font-medium text-[#333] transition hover:border-[#D24726] hover:text-[#D24726]"
              >
                Terms of Service
              </Link>

              <Link
                href="/docs"
                className="rounded-lg border border-[#ddd] bg-white px-4 py-3 text-sm font-medium text-[#333] transition hover:border-[#D24726] hover:text-[#D24726]"
              >
                Documentation
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
