"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const newsItems = [
  {
    date: "28",
    month: "Jan",
    title: "KES Alumni Jubilee Meet",
    description: "A grand celebration of alumni",
  },
  {
    date: "15",
    month: "Mar",
    title: "Alumni Mentorship Week - 2025",
    description: "Empowering the next generation",
  },
  {
    date: "07",
    month: "May",
    title: "Launch of the New Alumni Portal",
    description: "Bringing connectivity to the next level",
  },
  {
    date: "19",
    month: "Jun",
    title: "Chapter Meetup - Bangalore",
    description: "Local collaboration & connections",
  },
];

const galleryItems = [
  "/assets/kesgall1.webp",
  "/assets/kesgall2.webp",
  "/assets/kesgall3.webp",
];

export function NewsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="bg-[#F8F5EE] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          {/* News Section */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.3 }}
              className="mb-10"
            >
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-4xl font-extrabold tracking-tight text-[#7d100b] sm:text-5xl lg:text-6xl">
                    NEWS &
                    <br />
                    HIGHLIGHTS
                  </h3>
                </div>

                <Link
                  href="#"
                  className="shrink-0 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-[#7d100b] transition-all duration-300 hover:border-[#7d100b] hover:bg-[#7d100b] hover:text-white"
                >
                  View all
                </Link>
              </div>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-4"
            >
              {newsItems.map((item, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <div className="group cursor-pointer rounded-3xl border border-white bg-white/88 p-6 shadow-[0_16px_45px_rgba(42,15,15,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_65px_rgba(91,11,11,0.10)]">
                    <div className="flex items-start gap-5">
                      <div className="flex min-w-fit flex-col pt-1">
                        <span className="text-3xl font-black leading-none tracking-tight text-[#7d100b]">
                          {item.date}
                        </span>

                        <span className="mt-1 text-[11px] font-black uppercase tracking-[0.22em] text-[#B57A12]">
                          {item.month}
                        </span>
                      </div>

                      <div className="mt-1 h-14 w-px bg-slate-200" />

                      <div className="flex-1">
                        <h4 className="mb-2 text-lg font-black leading-tight text-[#3a0707] transition-colors group-hover:text-[#a20b0b]">
                          {item.title}
                        </h4>

                        <p className="text-sm leading-7 text-neutral-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Gallery Section */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.3 }}
              className="mb-10"
            >
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-4xl font-extrabold tracking-tight text-[#7d100b] sm:text-5xl lg:text-6xl">
                    FEATURED GALLERY
                  </h3>
                </div>

                <Link
                  href="#"
                  className="shrink-0 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-[#7d100b] transition-all duration-300 hover:border-[#7d100b] hover:bg-[#7d100b] hover:text-white"
                >
                  View all gallery
                </Link>
              </div>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {galleryItems.map((src, index) => (
                <motion.div
                  key={src}
                  variants={itemVariants}
                  className={`group relative overflow-hidden rounded-[2rem] bg-neutral-200 shadow-[0_18px_55px_rgba(42,15,15,0.08)] ${
                    index === 0
                      ? "aspect-[1.02/1.25] sm:row-span-2 sm:aspect-auto"
                      : ""
                  }`}
                >
                  <img
                    src={src}
                    alt="Featured Gallery"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 opacity-80 transition-opacity duration-300 group-hover:opacity-60" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
