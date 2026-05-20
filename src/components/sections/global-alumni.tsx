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
    className="absolute drop-shadow-md transform -translate-x-1/2 -translate-y-full hover:scale-110 transition-transform cursor-pointer origin-bottom"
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
    <section className="max-w-360 mx-auto px-4 sm:px-6 lg:px-8 py-16 font-sans overflow-hidden">
      {/* Section Header */}
      <div className="mb-10 lg:mb-12 max-w-7xl mx-auto">
        <h3 className="text-[#2563EB] font-bold text-xs sm:text-sm tracking-[0.15em] uppercase mb-3">
          Our Global Community
        </h3>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight">
          Alumni Around the World
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-center max-w-7xl mx-auto">
        {/* Left Side: Stretched Map Area */}
        <div className="relative w-full lg:w-[60%] shrink-0">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
            alt="World Map"
            className="w-full h-auto min-h-87.5 lg:min-h-125 object-fill opacity-20 grayscale block"
          />

          {/* Map Pins overlay */}
          <div className="absolute inset-0 w-full h-full">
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

        {/* Right Side: Stats Card */}
        <div className="w-full lg:w-[40%]">
          <div className="bg-[#FAFCFF] rounded-[2rem] shadow-[0_8px_40px_rgb(0,0,0,0.04)] border border-blue-50 p-8 md:p-10 lg:p-12 w-full">
            <div className="flex flex-col divide-y divide-gray-100">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-6 py-6 lg:py-7 first:pt-0 last:pb-0"
                >
                  <div className="shrink-0 w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-50 flex items-center justify-center">
                    {/* Render HugeiconsIcon properly */}
                    <HugeiconsIcon size={28} icon={stat.icon} color="#2563EB" />
                  </div>

                  <div>
                    <h4 className="text-3xl lg:text-4xl font-extrabold text-[#0F172A] leading-none mb-2">
                      {stat.value}
                    </h4>
                    <p className="text-sm lg:text-base font-medium text-gray-500">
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
