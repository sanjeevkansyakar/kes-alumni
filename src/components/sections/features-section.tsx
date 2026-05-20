"use client";

import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Users, BookOpen, Users2, Bell } from "lucide-react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
}

const features: Feature[] = [
  {
    icon: <Users className="w-8 h-8 text-blue-600" />,
    title: "Connect",
    description:
      "Find and reconnect with alumni across industries and continents.",
    link: "Expand Network →",
  },
  {
    icon: <BookOpen className="w-8 h-8 text-blue-600" />,
    title: "Grow",
    description: "Access mentoring, resources and career support.",
    link: "Explore Opportunities →",
  },
  {
    icon: <Users2 className="w-8 h-8 text-blue-600" />,
    title: "Give Back",
    description: "Mentor support and contribute to the next generation.",
    link: "Start Mentoring →",
  },
  {
    icon: <Bell className="w-8 h-8 text-blue-600" />,
    title: "Stay Updated",
    description: "Get the latest news, events, and milestones from KES.",
    link: "View News →",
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
    <section className="relative -mt-20 sm:-mt-24 z-10 px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="bg-white border border-gray-200 p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                <div className="mb-4 p-3 bg-blue-50 rounded-lg w-fit">
                  {feature.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4 leading-relaxed">
                  {feature.description}
                </p>
                <a
                  href="#"
                  className="inline-flex text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors"
                >
                  {feature.link}
                </a>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
