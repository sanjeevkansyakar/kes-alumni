'use client'

import { Call02Icon, Location03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { motion } from 'framer-motion'

const footerSections = [
    {
        title: 'Quick Links',
        links: [
            { label: 'About Us', href: '#' },
            { label: 'Contact', href: '#' },
            { label: 'Stories', href: '#' },
            { label: 'Gallery', href: '#' },
        ],
    },
    {
        title: 'Support',
        links: [
            { label: 'Help Center', href: '#' },
            { label: 'Community', href: '#' },
            { label: 'Terms of Use', href: '#' },
            { label: 'Privacy Policy', href: '#' },
        ],
    },
    {
        title: 'Resources',
        links: [
            { label: 'Blog', href: '#' },
            { label: 'Chapters', href: '#' },
            { label: 'Events', href: '#' },
            { label: 'Mentorship', href: '#' },
        ],
    },
]

export function Footer() {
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
        hidden: { opacity: 0, y: 10 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4 },
        },
    }

    return (
        <footer className="bg-gray-900 text-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 sm:mb-16">
                    {/* Brand Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-4">
                            KES.NETWORK
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Building a stronger community of alumni making a real-world impact.
                        </p>
                        <div className="space-y-3 text-sm text-gray-400">
                            <div className="flex items-start gap-3">
                                <HugeiconsIcon icon={Location03Icon} className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-400" />
                                <span>Bangalore, Mumbai, Delhi & Other Locations</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <HugeiconsIcon icon={Call02Icon} className="w-5 h-5 flex-shrink-0 text-blue-400" />
                                <a href="tel:+918022006888" className="hover:text-white transition-colors">
                                    +91-8022006888
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Footer Links */}
                    {footerSections.map((section, sectionIndex) => (
                        <motion.div
                            key={sectionIndex}
                            variants={itemVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <h4 className="text-lg font-bold text-white mb-4">
                                {section.title}
                            </h4>
                            <ul className="space-y-2">
                                {section.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <a
                                            href={link.href}
                                            className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 my-8 sm:my-12" />

                {/* Bottom Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-400 text-sm"
                >
                    <p>
                        © 2024 KES Alumni Network. All Rights Reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-blue-400 transition-colors">
                            Privacy Policy
                        </a>
                        <a href="#" className="hover:text-blue-400 transition-colors">
                            Terms of Service
                        </a>
                        <a href="#" className="hover:text-blue-400 transition-colors">
                            Cookie Settings
                        </a>
                    </div>
                </motion.div>
            </div>
        </footer>
    )
}
