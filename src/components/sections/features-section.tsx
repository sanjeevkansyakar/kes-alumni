"use client";

import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

interface Feature {
  label: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    label: "90+",
    title: "Years of Excellence",
    description:
      "Educational legacy",
  },
  {
    label: "2,20,000+",
    title: "Alumni Worldwide",
    description: "Global network",
  },
  {
    label: "22,000+",
    title: "Current Students",
    description: "Active learners",
  },
  {
    label: '10',
    title: "Educational Institutions",
    description: "Educational centers",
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
              <Card className="bg-white border border-gray-200 p-6 sm:p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                <div className="p-3 font-bold text-4xl text-blue-600">
                  {feature.label}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
