"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const sections = [
  {
    title: "Collection of Information",
    content:
      "KES may collect personal, professional, and usage-related information from Users during registration and through continued interaction with the Platform. Such information may include name, email address, contact number, institutional affiliation, course and batch details, geographic location, and professional or employment information. Users may voluntarily provide additional information including profile photographs, biographies, achievements, and social media links.",
  },
  {
    title: "Purpose of Processing",
    content:
      "The information collected is used for legitimate institutional purposes including alumni networking, communication, events, mentorship initiatives, and updates related to Kandivli Education Society. Data may also be processed to improve platform performance, user experience, analytics, and community engagement.",
  },
  {
    title: "Data Sharing and Disclosure",
    content:
      "KES does not sell or commercially exploit personal data. Information may be shared with authorized personnel within KES and trusted service providers supporting platform operations including hosting, analytics, communication systems, and infrastructure services.",
  },
  {
    title: "Technology Infrastructure",
    content:
      "The Platform operates on integrated digital systems and infrastructure designed to support scalability, reliability, and functionality. Certain aspects of processing and storage may depend on underlying technology systems and frameworks.",
  },
  {
    title: "Data Security",
    content:
      "KES implements reasonable administrative, technical, and organizational safeguards to protect personal data from unauthorized access, disclosure, alteration, or destruction. However, no digital system can guarantee absolute security.",
  },
  {
    title: "Data Retention",
    content:
      "Personal data is retained for as long as necessary to fulfill the purposes outlined in this Policy, including while User accounts remain active or as required under applicable legal and institutional obligations.",
  },
  {
    title: "User Rights",
    content:
      "Users may access, update, or correct their personal information through the Platform. Users may also manage profile visibility and request deletion of their account or personal data by contacting KES.",
  },
  {
    title: "Cookies and Tracking Technologies",
    content:
      "The Platform may use cookies and similar technologies to maintain sessions, analyze usage patterns, and improve functionality. Users may manage cookie preferences through browser settings.",
  },
  {
    title: "Platform Operations and Support",
    content:
      "The Platform may be operated and supported through internal teams and external technology providers engaged by Kandivli Education Society for infrastructure, analytics, communications, and support services.",
  },
  {
    title: "Third-Party Systems and Data Processing",
    content:
      "The Platform may utilize third-party technologies and infrastructure services. While KES undertakes reasonable efforts to engage secure providers, KES shall not be responsible for failures or vulnerabilities attributable to third-party systems, to the extent permitted by law.",
  },
  {
    title: "Compliance with Applicable Laws",
    content:
      "KES processes personal data in accordance with applicable Indian laws including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.",
  },
  {
    title: "Data Security Incident",
    content:
      "In the event of a data breach or unauthorized access, KES shall take appropriate steps to mitigate the impact and comply with applicable legal obligations.",
  },
  {
    title: "Updates to this Policy",
    content:
      "KES reserves the right to update or modify this Privacy Policy at any time. Continued use of the Platform constitutes acceptance of such updates.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-[#F7FAFD]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#F8F5EE] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(11,45,91,0.05),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(248,198,90,0.12),transparent_22%)]" />

        <div className="relative mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-[#E8DCC2] bg-white/75 p-7 shadow-[0_14px_45px_rgba(15,23,42,0.04)] backdrop-blur sm:p-10"
          >
            <p className="mb-3 text-[11px] font-black uppercase tracking-[0.24em] text-[#B57A12]">
              Legal & Compliance
            </p>

            <h1 className="text-4xl font-black tracking-tight text-[#071D3A] sm:text-5xl">
              Privacy Policy
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
              Kandivli Education Society (“KES”, “we”, “our”, or “us”) is
              committed to safeguarding the privacy and personal data of alumni,
              students, faculty, and users of the KES Alumni Portal.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span>Effective Policy</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>KES Alumni Portal</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_14px_45px_rgba(15,23,42,0.04)]">
              <p className="mb-5 text-sm font-black uppercase tracking-[0.18em] text-[#B57A12]">
                Sections
              </p>

              <nav className="space-y-4">
                {sections.map((section) => (
                  <a
                    key={section.title}
                    href={`#${section.title}`}
                    className="block text-sm font-medium leading-6 text-slate-500 transition-colors hover:text-[#0B2D5B]"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-[0_18px_55px_rgba(15,23,42,0.05)] sm:p-10"
            >
              <p className="text-base leading-8 text-slate-600">
                By accessing or using the KES Alumni Portal, Users consent to
                the collection, use, processing, storage, and protection of
                personal data as described in this Privacy Policy.
              </p>
            </motion.div>

            {sections.map((section, index) => (
              <motion.section
                id={section.title}
                key={section.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.03 }}
                viewport={{ once: true, amount: 0.15 }}
                className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-[0_18px_55px_rgba(15,23,42,0.05)] sm:p-10"
              >
                <h2 className="text-2xl font-black tracking-tight text-[#071D3A] sm:text-3xl">
                  {section.title}
                </h2>

                <p className="mt-5 text-base leading-8 text-slate-600">
                  {section.content}
                </p>
              </motion.section>
            ))}

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-[2rem] border border-[#E8DCC2] bg-[#F8F5EE] p-8 sm:p-10"
            >
              <h3 className="text-3xl font-black tracking-tight text-[#071D3A]">
                Questions about your privacy?
              </h3>

              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
                If you have questions regarding this Privacy Policy or wish to
                exercise your rights related to your personal information,
                please contact Kandivli Education Society through the official
                KES Alumni communication channels.
              </p>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex h-14 items-center justify-center rounded-2xl bg-[#0B2D5B] px-8 text-sm font-black text-white transition-all duration-300 hover:bg-[#0B4EA2]"
                >
                  Contact KES Alumni
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
