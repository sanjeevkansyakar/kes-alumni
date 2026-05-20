import React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserSearch01Icon,
  Briefcase02Icon,
  Mortarboard01Icon,
  Calendar01Icon,
  UserGroup02Icon,
  File02Icon,
} from "@hugeicons/core-free-icons";

export default function StrongerCommunity() {
  const services = [
    {
      icon: UserSearch01Icon,
      title: "Alumni Directory",
      description: "Search and connect with alumni globally.",
    },
    {
      icon: Briefcase02Icon,
      title: "Mentorship",
      description: "Guide and grow the next generation.",
    },
    {
      icon: Mortarboard01Icon,
      title: "Career Support",
      description: "Find job opportunities and career resources.",
    },
    {
      icon: Calendar01Icon,
      title: "Events",
      description: "Join reunions, webinars and networking events.",
    },
    {
      icon: UserGroup02Icon,
      title: "Chapters",
      description: "Connect with local alumni chapters.",
    },
    {
      icon: File02Icon,
      title: "Resources",
      description: "Access documents, benefits and more.",
    },
  ];

  return (
    <section className="w-full bg-linear-to-b from-[#F4F8FD] to-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-360 mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h3 className="text-[#2563EB] font-bold text-xs sm:text-sm tracking-[0.15em] uppercase mb-3">
            What We Do
          </h3>
          <h2 className="text-3xl md:text-4xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Building a Stronger Community
          </h2>
        </div>

        {/* 6-Column Grid for large screens, shrinking for smaller ones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5 md:gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[1.5rem] p-6 md:p-8 flex flex-col items-center text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_15px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 ease-in-out"
            >
              {/* Icon Container */}
              <div className="mb-6 flex items-center justify-center h-14 w-14 rounded-full bg-blue-50/50">
                <HugeiconsIcon
                  size={32}
                  icon={service.icon}
                  color="#1E40AF"
                  strokeWidth={2}
                />
              </div>

              {/* Text Content */}
              <h4 className="text-lg font-bold text-[#0F172A] mb-3">
                {service.title}
              </h4>
              <p className="text-sm font-medium text-gray-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
