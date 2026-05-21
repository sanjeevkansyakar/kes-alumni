"use client";

import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Award01Icon,
  UserGroupIcon,
  StudentIcon,
  Building03Icon,
} from "@hugeicons/core-free-icons";

interface Feature {
  label: string;
  title: string;
  description: string;
  icon: any;
}

const features: Feature[] = [
  {
    label: "90+",
    title: "Years of Excellence",
    description: "Educational legacy",
    icon: Award01Icon,
  },
  {
    label: "2,20,000+",
    title: "Alumni Worldwide",
    description: "Global network",
    icon: UserGroupIcon,
  },
  {
    label: "22,000+",
    title: "Current Students",
    description: "Active learners",
    icon: StudentIcon,
  },
  {
    label: "10",
    title: "Educational Institutions",
    description: "Educational centers",
    icon: Building03Icon,
  },
];

export function FeaturesSection() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="relative z-10 mt-10 bg-white px-4 sm:px-6 sm:pb-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="-mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="group relative h-full overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-6 shadow-[0_20px_55px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(11,45,91,0.16)] sm:p-7">
                <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[#0B2D5B] via-[#0B4EA2] to-[#F8C65A]" />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-4xl font-black tracking-tight text-[#0B2D5B]">
                      {feature.label}
                    </div>

                    <h3 className="mt-4 text-xl font-black leading-tight text-slate-950 sm:text-2xl">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 sm:text-base">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F8C65A]/[0.18] text-[#0B2D5B] ring-1 ring-[#F8C65A]/30 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0B2D5B] group-hover:text-white">
                    <HugeiconsIcon icon={feature.icon} className="h-6 w-6" />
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
