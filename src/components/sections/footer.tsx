"use client";

import Image from "next/image";
import {
  Call02Icon,
  Location03Icon,
  Mail01Icon,
  Facebook01Icon,
  Linkedin01Icon,
  InstagramIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

const quickLinks = [
  "About Trust",
  "Institutes",
  "CSR Activities",
  "Mentorship",
  "Jobs",
  "Profile",
];

const policyLinks = [
  "Privacy Policy",
  "Terms of Use",
  "Disclaimer",
  "Platform Disclaimer",
  "Community Policy",
  "Grievance & Support",
];

const SOCIAL_LINKS = [
  {
    icon: InstagramIcon,
    href: "https://www.instagram.com/kes.alumni.association",
  },
  {
    icon: Linkedin01Icon,
    href: "https://www.linkedin.com/company/kes-alumni-association-",
  },
  {
    icon: Facebook01Icon,
    href: "https://www.facebook.com/kes.alumni.association",
  },
];

export function Footer() {
  return (
    <footer className="bg-[#3a0707] px-4 pt-16 text-white sm:px-6 lg:px-8 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-14 border-b border-white/10 pb-14 lg:grid-cols-[1.2fr_0.7fr_0.8fr] lg:gap-16">
          {/* Left */}
          <div>
            <div className="mb-6 flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden">
                <Image
                  src="/assets/kes-logo.jpg"
                  alt="KES Alumni"
                  fill
                  className="object-contain"
                />
              </div>

              <div>
                <h3 className="text-2xl font-black tracking-tight text-white">
                  KES Alumni
                </h3>

                <p className="text-sm font-medium text-white/65">
                  The Kandivli Education Society
                </p>
              </div>
            </div>

            <p className="max-w-xl text-base leading-8 text-white/78">
              Connecting KES alumni worldwide since 1936. Join our community of
              over 20,000 graduates and stay connected with your alma mater,
              fellow alumni, and exciting opportunities.
            </p>

            <p className="mt-6 text-sm leading-7 text-white/55">
              Established: 1936 | Serving: 22,000+ Students
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 text-lg font-black text-white">Quick Links</h4>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm font-medium text-white/65 transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-6 text-lg font-black text-white">Contact Us</h4>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <HugeiconsIcon
                  icon={Location03Icon}
                  className="mt-1 h-5 w-5 shrink-0 text-[#ff8c8c]"
                />

                <p className="text-sm leading-6 text-white/68">
                  Kandivali, Mumbai
                  <br />
                  Maharashtra, India
                </p>
              </div>

              <div className="flex items-center gap-3">
                <HugeiconsIcon
                  icon={Mail01Icon}
                  className="h-5 w-5 shrink-0 text-[#ff8c8c]"
                />

                <Link
                  href="mailto:info@kesalumni.in"
                  className="text-sm text-white/68 transition-colors hover:text-white"
                >
                  info@kesalumni.in
                </Link>
              </div>

              <div className="flex items-center gap-3">
                <HugeiconsIcon
                  icon={Call02Icon}
                  className="h-5 w-5 shrink-0 text-[#ff8c8c]"
                />

                <Link
                  href="tel:+919082687683"
                  className="text-sm text-white/68 transition-colors hover:text-white"
                >
                  +91-9082687683
                </Link>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-3">
              {SOCIAL_LINKS.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/75 transition-all duration-300 hover:border-white/20 hover:bg-white hover:text-[#3a0707]"
                >
                  <HugeiconsIcon icon={link.icon} size={24} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {policyLinks.map((link) => (
                <Link
                  key={link}
                  href="#"
                  className="text-sm font-semibold text-white/70 transition-colors hover:text-white"
                >
                  {link}
                </Link>
              ))}
            </div>

            <div className="h-px w-full bg-white/10" />

            <p className="text-center text-sm leading-7 text-white/40">
              KES Alumni © 2026 The Kandivli Education Society. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
