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
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="shrink-0 group">
            <div className="text-xl sm:text-2xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors">
              KES.NETWORK
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                <button className="p-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors flex items-center gap-1">
                  {item.label}
                  {"items" in item && (
                    <HugeiconsIcon
                      icon={ArrowDown01Icon}
                      className="h-4 w-4 group-hover:rotate-180 transition-transform"
                    />
                  )}
                </button>

                {/* Desktop Dropdown */}
                {"items" in item && (
                  <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                    {item?.items?.map((subItem) => (
                      <Link
                        key={subItem.label}
                        href={subItem.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Button
              variant="outline"
              className="hidden sm:inline-flex text-sm h-9 border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              Login
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm h-9 px-4 sm:px-6">
              Register
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => {
                setIsMobileMenuOpen(!isMobileMenuOpen);
                setExpandedMobileItem(null);
              }}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg hover:bg-gray-100 transition-colors"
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

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-gray-50">
            <div className="py-2 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  {"items" in item ? (
                    <>
                      <button
                        onClick={() => toggleMobileSubmenu(item.label)}
                        className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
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
                        <div className="bg-white border-l-4 border-blue-600">
                          {item?.items?.map((subItem) => (
                            <Link
                              key={subItem.label}
                              href={subItem.href}
                              className="block px-6 py-2.5 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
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
                      className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors rounded"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Auth Buttons */}
            <div className="border-t border-gray-200 p-4 space-y-2 sm:hidden">
              <Button
                variant="outline"
                className="w-full text-sm h-9 border-blue-600 text-blue-600 hover:bg-blue-50"
              >
                Login
              </Button>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm h-9">
                Register
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
