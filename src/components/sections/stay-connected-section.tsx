'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { motion } from 'framer-motion'
import {
    Mail01Icon,
    Facebook01Icon,
    Linkedin01Icon,
    NewTwitterIcon,
    InstagramIcon,
    YoutubeIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

export function StayConnectedSection() {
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

    const socialLinks = [
        {
            icon: <HugeiconsIcon icon={Facebook01Icon} size={20} />,
            href: '#',
            label: 'Facebook',
        },
        {
            icon: <HugeiconsIcon icon={Linkedin01Icon} size={20} />,
            href: '#',
            label: 'LinkedIn',
        },
        {
            icon: <HugeiconsIcon icon={NewTwitterIcon} size={20} />,
            href: '#',
            label: 'Twitter',
        },
        {
            icon: <HugeiconsIcon icon={InstagramIcon} size={20} />,
            href: '#',
            label: 'Instagram',
        },
        {
            icon: <HugeiconsIcon icon={YoutubeIcon} size={20} />,
            href: '#',
            label: 'YouTube',
        },
    ]

    return (
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        className="space-y-6 sm:space-y-8"
                    >
                        <motion.div variants={itemVariants}>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                                STAY CONNECTED
                            </h2>
                            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                                Subscribe to get updates on events, news & announcements from KES.
                            </p>
                        </motion.div>

                        <motion.div variants={itemVariants} className="space-y-3">
                            <div className="flex gap-2 sm:gap-3">
                                <div className="relative flex-1">
                                    <HugeiconsIcon icon={Mail01Icon} className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <Input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="pl-12 pr-4 py-3 sm:py-4 h-11 sm:h-12 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 h-11 sm:h-12 rounded-lg font-semibold">
                                    Subscribe
                                </Button>
                            </div>
                            <p className="text-xs sm:text-sm text-gray-500">
                                We&apos;ll never share your email address.
                            </p>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <p className="text-sm font-semibold text-gray-700 mb-4">FOLLOW US</p>
                            <div className="flex gap-4">
                                {socialLinks.map((social, index) => (
                                    <motion.a
                                        key={index}
                                        href={social.href}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors"
                                        aria-label={social.label}
                                    >
                                        {social.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, amount: 0.3 }}
                        className="relative"
                    >
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 sm:p-12 relative overflow-hidden">
                            {/* Background decoration */}
                            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-200 rounded-full opacity-30 -mr-20 -mt-20" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-300 rounded-full opacity-20 -ml-16 -mb-16" />

                            <div className="relative z-10">
                                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                                    Be Part of Something Bigger
                                </h3>
                                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
                                    Join thousands of alumni who are making a real-world impact. Together, we&apos;re stronger.
                                </p>
                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 text-blue-600">✓</div>
                                        <span className="text-sm sm:text-base text-gray-700">Exclusive access to mentorship programs</span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 text-blue-600">✓</div>
                                        <span className="text-sm sm:text-base text-gray-700">Career development opportunities</span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 text-blue-600">✓</div>
                                        <span className="text-sm sm:text-base text-gray-700">Connect with 25K+ active members</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
