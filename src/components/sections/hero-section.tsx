"use client";

import { Button } from "@/components/ui/button";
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

  return (
    <section className="relative w-full h-[calc(100vh-80px)] pt-16 sm:pt-20 bg-linear-to-b from-orange-100 via-amber-50 to-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/assets/hero-image.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex flex-col items-center justify-center h-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6 sm:space-y-8 text-center"
          >
            <motion.div variants={itemVariants} className="space-y-2">
              <p className="text-sm sm:text-base font-semibold text-gray-600 tracking-wide">
                STRONGER TOGETHER
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-900 to-gray-700">
                  Connect. Collaborate. Contribute.
                </span>
              </h1>
              <p className="text-2xl sm:text-3xl font-semibold text-blue-600">
                Strengthening Our Legacy Together.
              </p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-gray-600 max-w-md leading-relaxed mx-auto"
            >
              Connect with your alumni, share experiences, stay updated with
              latest events and be part of the future growth of KES Institutes.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 h-12 rounded-lg font-semibold">
                Join the Network
              </Button>
              <Button
                variant="outline"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 h-12 rounded-lg font-semibold"
              >
                Learn More
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
