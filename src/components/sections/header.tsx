"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  Cancel01Icon,
  Menu01Icon,
} from "@hugeicons/core-free-icons";
import Image from "next/image";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(
    null,
  );

  const navItems = [
    {
      label: "Home",
      href: "#",
    },
    {
      label: "About Us",
      items: [
        { label: "Our Legacy", href: "#" },
        { label: "About The Institute", href: "#" },
        { label: "President Speaks", href: "#" },
      ],
    },
    {
      label: "Alumni",
      items: [
        { label: "Alumni Directory", href: "#" },
        { label: "Yearbook", href: "#" },
        { label: "Chapters", href: "#" },
        { label: "Alumni Nearby", href: "#" },
      ],
    },
    {
      label: "Events & News",
      items: [
        { label: "Events", href: "#" },
        { label: "Galleries", href: "#" },
        { label: "News Corner", href: "#" },
      ],
    },
    {
      label: "Community",
      items: [
        { label: "CSR Activities", href: "#" },
        { label: "Give Back", href: "#" },
      ],
    },
    {
      label: "Career Hub",
      items: [
        { label: "Mentorship", href: "#" },
        { label: "Business Connect", href: "#" },
        { label: "Jobs", href: "#" },
      ],
    },
  ];

  const toggleMobileSubmenu = (label: string) => {
    setExpandedMobileItem(expandedMobileItem === label ? null : label);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/82 shadow-[0_10px_40px_rgba(15,23,42,0.06)] backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between sm:h-20">
          <Link href="/" className="group shrink-0">
            <div className="flex items-center">
              <div className="relative h-26 w-26 sm:h-40 sm:w-40 lg:h-40 lg:w-40">
                <Image
                  src="/assets/kes-logo.jpg"
                  alt="KES Alumni Logo"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/70 px-2 py-1.5 shadow-sm lg:flex">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                <button className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-red-50 hover:text-[#7d100b]">
                  {item.label}
                  {"items" in item && (
                    <HugeiconsIcon
                      icon={ArrowDown01Icon}
                      className="h-4 w-4 group-hover:rotate-180 transition-transform"
                    />
                  )}
                </button>

                {"items" in item && (
                  <div className="invisible absolute left-0 top-full mt-3 w-64 translate-y-2 rounded-2xl border border-slate-200 bg-white/95 p-2 opacity-0 shadow-[0_24px_70px_rgba(15,23,42,0.16)] backdrop-blur-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item?.items?.map((subItem) => (
                      <Link
                        key={subItem.label}
                        href={subItem.href}
                        className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-[#ffeeee] hover:text-[#7d100b]"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="outline"
              className="hidden h-10 rounded-full border-slate-300 bg-white px-5 text-sm font-bold text-[#7d100b] hover:text-[#7d100b] hover:border-[#7d100b] hover:bg-red-50 sm:inline-flex"
            >
              Login
            </Button>
            <Button className="h-10 rounded-full bg-[#7d100b] px-5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(11,45,91,0.22)] hover:bg-[#a20b0b] sm:px-6">
              Register
            </Button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(!isMobileMenuOpen);
                setExpandedMobileItem(null);
              }}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-[#7d100b] transition-colors hover:bg-red-50 lg:hidden"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <HugeiconsIcon icon={Cancel01Icon} size={24} />
              ) : (
                <HugeiconsIcon icon={Menu01Icon} size={24} />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white/96 pb-4 pt-3 backdrop-blur-xl">
            <div className="space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  {"items" in item ? (
                    <>
                      <button
                        onClick={() => toggleMobileSubmenu(item.label)}
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-bold text-neutral-700 transition-colors hover:bg-red-50"
                      >
                        <span>{item.label}</span>
                        <HugeiconsIcon
                          icon={ArrowDown01Icon}
                          className={`h-4 w-4 transition-transform duration-200 ${
                            expandedMobileItem === item.label
                              ? "rotate-180"
                              : ""
                          }`}
                        />
                      </button>

                      {/* Mobile Submenu */}
                      {expandedMobileItem === item.label && (
                        <div className="mx-4 mb-2 rounded-2xl border border-red-100 bg-[#fdf4f4] p-2">
                          {item?.items?.map((subItem) => (
                            <Link
                              key={subItem.label}
                              href={subItem.href}
                              className="block rounded-xl px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-white hover:text-[#7d100b]"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="block rounded-xl px-4 py-3 text-sm font-bold text-neutral-700 transition-colors hover:bg-red-50 hover:text-[#7d100b]"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-3 space-y-2 border-t border-slate-200 p-4 sm:hidden">
              <Button
                variant="outline"
                className="h-10 w-full rounded-full border-slate-300 bg-white text-sm font-bold text-[#7d100b] hover:bg-red-50"
              >
                Login
              </Button>
              <Button className="h-10 w-full rounded-full bg-[#7d100b] text-sm font-bold text-white hover:bg-[#a20b0b]">
                Register
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
