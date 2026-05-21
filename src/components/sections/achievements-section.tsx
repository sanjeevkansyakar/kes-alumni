"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AddToListIcon,
  EarthIcon,
  MentorIcon,
  StarAward01Icon,
} from "@hugeicons/core-free-icons";

const achievements = [
  {
    icon: <HugeiconsIcon icon={StarAward01Icon} className="h-7 w-7" />,
    title: 'NAAC "A" Accreditation',
    description:
      "Shroff College reaccredited with CGPA 3.22/4 (2023), demonstrating academic excellence.",
    year: "2023",
    badge: "High Impact",
    category: "Academic Excellence",
  },
  {
    icon: <HugeiconsIcon icon={AddToListIcon} className="h-7 w-7" />,
    title: "NIRF Listed",
    description:
      "Ranked in NIRF-2024 college band 151-200, national recognition for quality education.",
    year: "2024",
    badge: "High Impact",
    category: "National Recognition",
  },
  {
    icon: <HugeiconsIcon icon={MentorIcon} className="h-7 w-7" />,
    title: "Alumni Leadership",
    description:
      "Graduates heading TCS, Deloitte & HSBC divisions, showcasing career success.",
    year: "Ongoing",
    badge: "Medium Impact",
    category: "Career Success",
  },
  {
    icon: <HugeiconsIcon icon={EarthIcon} className="h-7 w-7" />,
    title: "Global Partnerships",
    description:
      "MoUs with University of Leeds & Centennial College, expanding international opportunities.",
    year: "2024",
    badge: "High Impact",
    category: "International Relations",
  },
];

export function AchievementsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#fdf7f7] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(91,11,11,0.06),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(248,198,90,0.18),transparent_30%)]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-[#B57A12]">
            Academic Excellence
          </p>
          <h2 className="text-4xl font-extrabold tracking-tight text-[#7d100b] sm:text-5xl lg:text-6xl">
            Our Achievements
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
        >
          {achievements.map((achievement, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="group relative h-full overflow-hidden rounded-3xl border border-white bg-white/86 p-6 shadow-[0_18px_60px_rgba(42,15,15,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(91,11,11,0.14)] sm:p-7">
                <div className="absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-[#F8C65A] to-transparent" />
                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ffeeee] text-[#7d100b] ring-1 ring-red-100">
                      {achievement.icon}
                    </div>
                    <div className="rounded-full bg-[#ffeeee] px-3 py-1 text-xs font-bold text-[#7d100b]">
                      {achievement.year}
                    </div>
                  </div>

                  <h3 className="mb-3 text-xl font-black leading-tight text-[#2b0505]">
                    {achievement.title}
                  </h3>

                  <p className="mb-6 text-sm leading-6 text-neutral-600">
                    {achievement.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    <span className="inline-block rounded-full bg-[#7d100b] px-3 py-1 text-xs font-bold text-white">
                      {achievement.badge}
                    </span>
                    <span className="inline-block rounded-full bg-[#FFF3CC] px-3 py-1 text-xs font-bold text-[#8A5A00]">
                      {achievement.category}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
