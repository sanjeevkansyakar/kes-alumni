import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserGroup02Icon,
  Globe02Icon,
  Building02Icon,
  Calendar01Icon,
} from "@hugeicons/core-free-icons";

const CustomPin = ({ isHighlight = false }) => (
  <svg
    width="24"
    height="32"
    viewBox="0 0 24 32"
    fill={isHighlight ? "#EF4444" : "#2563EB"}
    xmlns="http://www.w3.org/2000/svg"
    className="absolute origin-bottom -translate-x-1/2 -translate-y-full cursor-pointer drop-shadow-lg transition-transform hover:scale-110"
  >
    <path d="M12 0C5.37258 0 0 5.37258 0 12C0 21 12 32 12 32C12 32 24 21 24 12C24 5.37258 18.6274 0 12 0Z" />
    <circle cx="12" cy="11" r="4.5" fill="white" />
  </svg>
);

export default function GlobalAlumni() {
  const stats = [
    { icon: UserGroup02Icon, value: "25K+", label: "Alumni Worldwide" },
    { icon: Globe02Icon, value: "45+", label: "Countries" },
    { icon: Building02Icon, value: "120+", label: "Chapters" },
    { icon: Calendar01Icon, value: "500+", label: "Events Organized" },
  ];

  const pins = [
    { top: "38%", left: "22%", color: "blue" }, // North America West
    { top: "52%", left: "26%", color: "blue" }, // Central America
    { top: "75%", left: "32%", color: "blue" }, // South America
    { top: "42%", left: "48%", color: "blue" }, // Europe
    { top: "55%", left: "46%", color: "blue" }, // West Africa
    { top: "45%", left: "62%", color: "blue" }, // Middle East
    { top: "54%", left: "72%", color: "red" }, // India (Highlighted)
    { top: "78%", left: "82%", color: "blue" }, // Australia
  ];

  return (
    <section className="overflow-hidden bg-white px-4 py-20 font-sans sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl lg:mb-12">
          <h3 className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-[#B57A12] sm:text-sm">
            Our Global Community
          </h3>
          <h2 className="text-4xl font-black tracking-tight text-[#071D3A] md:text-5xl lg:text-6xl">
            Alumni Around the World
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-stretch">
          <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-slate-200 bg-[#F7FAFD] p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)] sm:min-h-[520px] sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_45%,rgba(248,198,90,0.18),transparent_18%),linear-gradient(135deg,rgba(11,78,162,0.08),transparent_45%)]" />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
              alt="World Map"
              className="relative z-10 h-full min-h-[320px] w-full object-contain opacity-25 grayscale sm:min-h-[460px]"
            />

            <div className="absolute inset-5 sm:inset-8">
              {pins.map((pin, idx) => (
                <div
                  key={idx}
                  className="absolute"
                  style={{ top: pin.top, left: pin.left }}
                >
                  <CustomPin isHighlight={pin.color === "red"} />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#E5D2A1]/70 bg-[#FFF8E5] p-6 shadow-[0_24px_70px_rgba(181,122,18,0.12)] sm:p-8 lg:p-10">
            <div className="flex h-full flex-col divide-y divide-[#E5D2A1]/70">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-5 py-6 first:pt-0 last:pb-0 lg:py-7"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white bg-white text-[#0B4EA2] shadow-sm">
                    <HugeiconsIcon size={28} icon={stat.icon} color="currentColor" />
                  </div>

                  <div>
                    <h4 className="mb-2 text-3xl font-black leading-none text-[#071D3A] lg:text-4xl">
                      {stat.value}
                    </h4>
                    <p className="text-sm font-bold text-slate-600 lg:text-base">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
