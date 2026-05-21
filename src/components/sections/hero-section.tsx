"use client";

import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  Globe02Icon,
  Mortarboard01Icon,
  UserGroup02Icon,
} from "@hugeicons/core-free-icons";
import { motion, Variants } from "framer-motion";

export function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const heroStats = [
    { value: "90+", label: "Years of Excellence" },
    { value: "2,20,000+", label: "Alumni Worldwide" },
    { value: "10", label: "Educational Institutions" },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F8F5EE] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 lg:px-8 lg:pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(248,198,90,0.24),transparent_30%),linear-gradient(135deg,rgba(91,11,11,0.08),transparent_42%)]" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-linear-to-t from-white to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid min-h-[calc(100vh-112px)] items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-2xl space-y-7"
          >
            <motion.div
              variants={itemVariants}
              className="relative inline-flex overflow-hidden rounded-full p-px"
            >
              <motion.div
                className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#7d100b,#a20b0b,#F8C65A,#7d100b)]"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <div className="relative z-10 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#7d100b]">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F8C65A]/80 opacity-75"></span>

                  <span className="relative inline-flex size-2 rounded-full bg-[#F8C65A]"></span>
                </span>

                <span>STRONGER TOGETHER</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              {/* <p className="text-sm font-black uppercase tracking-[0.2em] text-[#B57A12] sm:text-base">
                STRONGER TOGETHER
              </p> */}
              <h1 className="max-w-5xl text-5xl font-extrabold leading-[0.96] tracking-tight text-[#071D3A] sm:text-6xl lg:text-7xl">
                <span className="bg-linear-to-r from-[#3a0707] via-[#7d100b] to-[#a81515] bg-clip-text text-transparent">
                  Connect. Collaborate. Contribute.
                </span>
              </h1>
              <p className="text-2xl font-extrabold text-[#a20b0b] sm:text-3xl">
                Strengthening Our Legacy Together.
              </p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="max-w-xl text-lg leading-8 text-neutral-600 sm:text-xl"
            >
              Connect with your alumni, share experiences, stay updated with
              latest events and be part of the future growth of KES Institutes.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <Button className="h-13 rounded-full bg-[#7d100b] px-8 text-base font-bold text-white shadow-[0_18px_36px_rgba(11,45,91,0.25)] hover:bg-[#a20b0b]">
                Join the Network
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  className="ml-2 h-5 w-5"
                />
              </Button>
              <Button
                variant="outline"
                className="h-13 rounded-full border-2 border-[#7d100b] bg-white/70 px-8 text-base font-bold text-[#7d100b] hover:text-[#3a0707] hover:bg-white"
              >
                Learn More
              </Button>
            </motion.div>

            {/* <motion.div
              variants={itemVariants}
              className="grid max-w-2xl grid-cols-3 overflow-hidden rounded-3xl border border-white/70 bg-white/75 shadow-[0_24px_70px_rgba(15,23,42,0.12)] backdrop-blur"
            >
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-r border-neutral-200/70 px-4 py-4 last:border-r-0 sm:px-6"
                >
                  <div className="text-2xl font-black text-[#7d100b] sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold leading-4 text-neutral-500 sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div> */}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.25 }}
            className="relative min-h-130"
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-[#7d100b] shadow-[0_35px_90px_rgba(11,45,91,0.26)] lg:rotate-2" />
            <div
              className="absolute inset-3 overflow-hidden rounded-[2rem] bg-contain bg-center bg-no-repeat shadow-2xl"
              style={{ backgroundImage: "url('/assets/hero.jpg')" }}
            >
              <div className="absolute inset-0 bg-linear-to-t from-[#500a0ed1] via-[#071D3A]/24 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="max-w-sm rounded-3xl border border-white/20 bg-white/14 p-5 text-white shadow-2xl backdrop-blur-md">
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {[
                      { icon: UserGroup02Icon, label: "Network" },
                      { icon: Globe02Icon, label: "Global" },
                      { icon: Mortarboard01Icon, label: "Legacy" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl bg-white/12 p-3 text-center"
                      >
                        <HugeiconsIcon
                          icon={item.icon}
                          className="mx-auto h-6 w-6"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: "mirror",
                ease: [0.42, 0, 0.58, 1],
              }}
              className="absolute -left-4 top-12 rounded-3xl border border-white/70 bg-white/90 p-5 shadow-[0_24px_60px_rgba(15,23,42,0.16)] backdrop-blur will-change-transform sm:left-0"
            >
              <div className="text-3xl font-black text-[#7d100b]">22K+</div>

              <div className="mt-1 text-sm font-semibold text-neutral-500">
                Active members
              </div>
            </motion.div>

            {/* <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 5.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-2 bottom-16 rounded-3xl border border-[#F8C65A]/50 bg-[#FFF8E5] p-5 shadow-[0_24px_60px_rgba(181,122,18,0.16)] sm:right-0"
            >
              <div className="text-3xl font-black text-[#B57A12]">45+</div>
              <div className="mt-1 text-sm font-semibold text-neutral-600">
                Countries
              </div>
            </motion.div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
