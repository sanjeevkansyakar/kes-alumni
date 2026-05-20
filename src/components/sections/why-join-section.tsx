'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { HugeiconsIcon } from '@hugeicons/react'
import { BellDotIcon, BookOpenTextIcon, Idea01Icon, Location04Icon, MentoringIcon, UserMultiple02Icon } from '@hugeicons/core-free-icons'

const reasons = [
    {
        icon: <HugeiconsIcon icon={UserMultiple02Icon} className="w-6 h-6" />,
        title: 'Connect with Alumni',
        description: 'Build meaningful connections with alumni from various batches and departments. Network, collaborate, and grow together.',
    },
    {
        icon: <HugeiconsIcon icon={BookOpenTextIcon} className="w-6 h-6" />,
        title: 'Access Resources',
        description: 'Get exclusive access to resources, job opportunities, mentorship programs, and career development tools.',
    },
    {
        icon: <HugeiconsIcon icon={BellDotIcon} className="w-6 h-6" />,
        title: 'Stay Updated',
        description: 'Stay informed about the latest events, reunions, news from your alma mater, and achievements of fellow alumni.',
    },
    {
        icon: <HugeiconsIcon icon={MentoringIcon} className="w-6 h-6" />,
        title: 'Mentorship',
        description: 'Connect with experienced alumni mentors who guide students and graduates in career development and professional growth.',
    },
    {
        icon: <HugeiconsIcon icon={Idea01Icon} className="w-6 h-6" />,
        title: 'Alumni Ventures',
        description: 'Support and collaborate with businesses founded by alumni. Discover startups, partnerships, placement assistance, and entrepreneurial opportunities.',
    },
    {
        icon: <HugeiconsIcon icon={Location04Icon} className="w-6 h-6" />,
        title: 'Chapters',
        description: 'Join regional and global alumni chapters to attend networking events, community meetups, and alumni activities.',
    },
]

export function WhyJoinSection() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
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
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Why Join Our Alumni Network?
                    </h2>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
                >
                    {reasons.map((reason, index) => (
                        <motion.div key={index} variants={itemVariants}>
                            <Card className="bg-white border border-gray-200 p-6 sm:p-8 rounded-xl h-full hover:shadow-lg transition-all duration-300 group">
                                <div className="mb-4 p-3 bg-blue-50 rounded-lg w-fit text-blue-600 group-hover:bg-blue-100 transition-colors">
                                    {reason.icon}
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                                    {reason.title}
                                </h3>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    {reason.description}
                                </p>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
