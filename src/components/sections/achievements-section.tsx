'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { HugeiconsIcon } from '@hugeicons/react'
import { AddToListIcon, EarthIcon, MentorIcon, StarAward01Icon } from '@hugeicons/core-free-icons'

const achievements = [
    {
        icon: <HugeiconsIcon icon={StarAward01Icon} className="w-8 h-8 text-blue-600" />,
        title: 'NAAC \"A\" Accreditation',
        description: 'Shroff College reaccredited with CGPA 3.22/4 (2023), demonstrating academic excellence.',
        year: '2023',
        badge: 'High Impact',
        category: "Academic Excellence"
    },
    {
        icon: <HugeiconsIcon icon={AddToListIcon} className="w-8 h-8 text-blue-600" />,
        title: 'NIRF Listed',
        description: 'Ranked in NIRF-2024 college band 151–200, national recognition for quality education.',
        year: '2024',
        badge: 'High Impact',
        category: "National Recognition"
    },
    {
        icon: <HugeiconsIcon icon={MentorIcon} className="w-8 h-8 text-blue-600" />,
        title: 'Alumni Leadership',
        description: 'Graduates heading TCS, Deloitte & HSBC divisions, showcasing career success.',
        year: 'Ongoing',
        badge: 'Medium Impact',
        category: "Career Success"
    },
    {
        icon: <HugeiconsIcon icon={EarthIcon} className="w-8 h-8 text-blue-600" />,
        title: 'Global Partnerships',
        description: 'MoUs with University of Leeds & Centennial College, expanding international opportunities.',
        year: '2024',
        badge: 'High Impact',
        category: "International Relations"
    },
]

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
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    }

    return (
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                        Our Achievements
                    </h2>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
                >
                    {achievements.map((achievement, index) => (
                        <motion.div key={index} variants={itemVariants}>
                            <Card className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 p-6 sm:p-8 rounded-xl h-full relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                                {/* Background accent */}
                                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-100 rounded-full opacity-30 -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-300" />

                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-4">
                                        <div>{achievement.icon}</div>
                                        <div className="text-xs font-semibold text-gray-500">
                                            {achievement.year}
                                        </div>
                                    </div>

                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                                        {achievement.title}
                                    </h3>

                                    <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                                        {achievement.description}
                                    </p>

                                    <div className="flex items-center justify-between gap-3">
                                        <span className="inline-block text-nowrap px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                                            {achievement.badge}
                                        </span>
                                        <span className="inline-block text-nowrap px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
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
    )
}
