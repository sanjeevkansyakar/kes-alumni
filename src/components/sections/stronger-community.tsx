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
    <section className="relative overflow-hidden bg-[#f7f7f7] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(91,11,11,0.05),transparent_35%),radial-gradient(circle_at_top_right,rgba(248,198,90,0.14),transparent_28%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <h3 className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-[#B57A12] sm:text-sm">
            What We Do
          </h3>

          <h2 className="text-4xl font-extrabold tracking-tight text-[#7d100b] md:text-5xl lg:text-6xl">
            Building a Stronger Community
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group rounded-3xl border border-white bg-white/82 p-4 shadow-[0_18px_55px_rgba(42,15,15,0.06)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(91,11,11,0.12)] sm:p-6"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ffeeee] text-[#7d100b] ring-1 ring-red-100 transition-all duration-300 group-hover:bg-[#7d100b] group-hover:text-white">
                <HugeiconsIcon icon={service.icon} size={28} strokeWidth={2} />
              </div>

              <h4 className="mb-3 text-xl font-extrabold tracking-tight text-[#7d100b]">
                {service.title}
              </h4>

              <p className="max-w-xs text-sm leading-5 text-neutral-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
