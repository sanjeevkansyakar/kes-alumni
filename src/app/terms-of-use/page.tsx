"use client"

import Link from "next/link"
import { motion } from "framer-motion"

const sections = [
  {
    title: "Eligibility and Access",
    content:
      "The Platform is intended for verified members of the Kandivli Education Society community. Users are required to provide accurate and complete information and to maintain the confidentiality of their account credentials.",
  },
  {
    title: "Nature of Platform",
    content:
      "The Platform is a digitally enabled environment designed to facilitate alumni engagement, communication, and collaboration. It operates through integrated systems and technology frameworks that support its functionality and user experience.",
  },
  {
    title: "User Conduct and Responsibility",
    content:
      "Users are solely responsible for any content they post, share, or communicate on the Platform. Users agree not to post or transmit any content that is unlawful, abusive, defamatory, harassing, threatening, obscene, or otherwise objectionable or in violation of applicable laws. KES does not actively monitor all content shared on the Platform and does not assume responsibility for any user-generated content or interactions. Any misuse of the Platform, including harassment or unlawful activity, shall be the sole responsibility of the User involved. KES reserves the right to take appropriate action, including removal of content or suspension of access, in response to violations.",
  },
  {
    title: "Platform Enablement",
    content:
      "The Platform is supported through a combination of institutionally managed processes and externally supported systems or SaaS (Software as a Service) platforms designed to ensure scalability, continuity, and performance. KES reserves the right to modify, replace, or update such systems without affecting the Platform’s purpose and services. The Platform may involve participation of third-party service providers or partners who support its operation, maintenance, and functionality. KES retains overall control and administration of the Platform.",
  },
  {
    title: "User Responsibilities",
    content:
      "Users are responsible for maintaining the confidentiality of their login credentials and for all activities conducted under their account. Users agree to use the Platform in a lawful and responsible manner.",
  },
  {
    title: "Acceptable Use",
    content:
      "Users shall not engage in any activity that is unlawful, abusive, misleading, harmful, or disruptive to the Platform or its Users.",
  },
  {
    title: "Content Ownership",
    content:
      "Users retain ownership of the content they share on the Platform. By submitting content, Users grant KES a non-exclusive, royalty-free license to use, display, and distribute such content within the Platform for community engagement purposes.",
  },
  {
    title: "Disclaimer of Warranties",
    content:
      "The Platform is provided on an “as-is” and “as-available” basis without warranties of any kind.",
  },
  {
    title: "Limitation of Liability",
    content:
      "KES shall not be liable for any loss or damage arising from use of the Platform, including technical issues, inaccuracies in content, or interactions between Users.",
  },
  {
    title: "Termination",
    content:
      "KES reserves the right to suspend or terminate access to the Platform in case of violations of these Terms.",
  },
  {
    title: "Governing Law",
    content:
      "These Terms shall be governed by the laws of India.",
  },
]

export default function TermsOfUsePage() {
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
              Terms of Use
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
              Kandivli Education Society (“KES”, “we”, “our”, or “us”)
              operates the KES Alumni Portal (“Platform”) for alumni,
              students, faculty, and approved users. By accessing or using the
              Platform, Users agree to comply with these Terms.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span>Effective Terms</span>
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
                These Terms of Use govern access to and use of the KES Alumni
                Portal and apply to all Users interacting with the Platform.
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

                <p className="mt-5 whitespace-pre-line text-base leading-8 text-slate-600">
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
                Need assistance regarding these terms?
              </h3>

              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
                For any questions related to the Terms of Use or access to the
                KES Alumni Portal, please reach out through official KES Alumni
                communication channels.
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
  )
}