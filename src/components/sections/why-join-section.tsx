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
        <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[0.75fr_1fr] lg:items-end"
                >
                    <div>
                        <h2 className="max-w-2xl text-4xl font-black tracking-tight text-[#071D3A] sm:text-5xl lg:text-6xl">
                            Why Join Our Alumni Network?
                        </h2>
                    </div>
                    <div className="hidden h-px bg-linear-to-r from-[#0B2D5B]/20 via-[#F8C65A] to-transparent lg:block" />
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {reasons.map((reason, index) => (
                        <motion.div key={index} variants={itemVariants}>
                            <Card className="group h-full rounded-3xl border border-slate-200/70 bg-linear-to-br from-white to-[#F8FAFC] p-6 shadow-[0_16px_45px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-[0_26px_65px_rgba(11,45,91,0.13)] sm:p-8">
                                <div className="mb-6 flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[#EEF5FF] text-[#0B4EA2] ring-1 ring-blue-100 transition-colors group-hover:bg-[#0B2D5B] group-hover:text-white">
                                    {reason.icon}
                                </div>
                                <h3 className="mb-3 text-xl font-black text-[#071D3A]">
                                    {reason.title}
                                </h3>
                                <p className="text-sm leading-6 text-slate-600 sm:text-base">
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
