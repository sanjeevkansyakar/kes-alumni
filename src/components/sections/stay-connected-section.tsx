"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Mail01Icon,
  Facebook01Icon,
  Linkedin01Icon,
  NewTwitterIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function StayConnectedSection() {
  const socialLinks = [
    {
      icon: <HugeiconsIcon icon={Facebook01Icon} size={18} />,
      href: "#",
      label: "Facebook",
    },
    {
      icon: <HugeiconsIcon icon={Linkedin01Icon} size={18} />,
      href: "#",
      label: "LinkedIn",
    },
    {
      icon: <HugeiconsIcon icon={NewTwitterIcon} size={18} />,
      href: "#",
      label: "Twitter",
    },
    {
      icon: <HugeiconsIcon icon={InstagramIcon} size={18} />,
      href: "#",
      label: "Instagram",
    },
    {
      icon: <HugeiconsIcon icon={YoutubeIcon} size={18} />,
      href: "#",
      label: "YouTube",
    },
  ];

  return (
    <section className="bg-[#f7f7f7] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[2.5rem] border border-neutral-200 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Left */}
            <div className="p-8 sm:p-10 lg:p-14">
              <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-[#B57A12]">
                Stay Connected
              </p>

              <h2 className="max-w-xl text-4xl font-black leading-[0.95] tracking-tight text-[#7d100b] sm:text-5xl lg:text-6xl">
                Join the KES Alumni Network
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-neutral-600 sm:text-lg">
                Get updates on alumni events, community stories, mentorship
                programs and institutional highlights.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <HugeiconsIcon
                    icon={Mail01Icon}
                    className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400"
                  />

                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="h-14 rounded-2xl border-neutral-200 bg-[#F8FAFC] pl-12 text-[#7d100b] shadow-none focus-visible:ring-2 focus-visible:ring-[#7d100b]/10"
                  />
                </div>

                <Button className="h-14 rounded-2xl bg-[#7d100b] px-8 text-sm font-black text-white hover:bg-[#a20b0b]">
                  Subscribe
                </Button>
              </div>

              <div className="mt-10 flex items-center gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 transition-all duration-300 hover:border-[#7d100b] hover:bg-[#7d100b] hover:text-white"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Right */}
            <div className="relative overflow-hidden border-t border-neutral-100 bg-[#F8F5EE] p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-14">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(91,11,11,0.05),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(248,198,90,0.12),transparent_24%)]" />

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="mb-6 inline-flex rounded-full border border-[#E8DCC2] bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#B57A12] backdrop-blur">
                    Alumni Community
                  </div>

                  <h3 className="max-w-lg text-3xl font-black leading-tight text-[#7d100b] sm:text-4xl">
                    A network built on shared legacy and meaningful connections.
                  </h3>

                  <p className="mt-5 max-w-lg text-base leading-8 text-neutral-600">
                    Stay connected with alumni stories, events, mentorship
                    opportunities and updates from the KES community.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-5xl font-black tracking-tight text-[#7d100b]">
                      220K+
                    </div>

                    <p className="mt-2 text-sm leading-6 text-neutral-500">
                      Alumni across industries and communities worldwide.
                    </p>
                  </div>

                  <div>
                    <div className="text-5xl font-black tracking-tight text-[#7d100b]">
                      90+
                    </div>

                    <p className="mt-2 text-sm leading-6 text-neutral-500">
                      Years of academic excellence and institutional legacy.
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-neutral-200 pt-6">
                  <p className="max-w-md text-sm leading-7 text-neutral-500">
                    Connect, collaborate and contribute to a growing alumni
                    ecosystem shaping future generations together.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
