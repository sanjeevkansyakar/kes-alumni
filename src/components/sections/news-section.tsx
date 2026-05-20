'use client'

import { motion } from 'framer-motion'

const newsItems = [
    {
        date: '28',
        month: 'Jan',
        title: 'KES Alumni Jubilee Meet',
        description: 'A grand celebration of alumni',
    },
    {
        date: '15',
        month: 'Mar',
        title: 'Alumni Mentorship Week - 2025',
        description: 'Empowering the next generation',
    },
    {
        date: '07',
        month: 'May',
        title: 'Launch of the New Alumni Portal',
        description: 'Bringing connectivity to the next level',
    },
    {
        date: '19',
        month: 'Jun',
        title: 'Chapter Meetup - Bangalore',
        description: 'Local collaboration & connections',
    },
]

export function NewsSection() {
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
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.5 },
        },
    }

    return (
        <section className="pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* News Section */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true, amount: 0.3 }}
                            className="mb-8"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                                    NEWS & HIGHLIGHTS
                                </h3>
                                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-semibold">
                                    View all →
                                </a>
                            </div>
                        </motion.div>

                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            className="space-y-4 sm:space-y-6"
                        >
                            {newsItems.map((item, index) => (
                                <motion.div key={index} variants={itemVariants}>
                                    <div className="bg-white rounded-lg p-4 sm:p-6 border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-300 cursor-pointer group">
                                        <div className="flex gap-4">
                                            <div className="bg-blue-600 text-white rounded-lg px-2 py-1 sm:px-4 sm:py-2 min-w-fit text-center">
                                                <div className="text-lg sm:text-xl font-bold">{item.date}</div>
                                                <div className="text-xs font-semibold">{item.month}</div>
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-bold text-gray-900 mb-1 text-sm sm:text-base group-hover:text-blue-600 transition-colors">
                                                    {item.title}
                                                </h4>
                                                <p className="text-xs sm:text-sm text-gray-600">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Featured Gallery */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true, amount: 0.3 }}
                            className="mb-8"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                                    FEATURED GALLERY
                                </h3>
                                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-semibold">
                                    View all gallery →
                                </a>
                            </div>
                        </motion.div>

                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            className="grid grid-cols-3 gap-3 sm:gap-4"
                        >
                            {[1, 2, 3, 4, 5, 6].map((item, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                    className="aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100 hover:shadow-lg transition-shadow cursor-pointer group relative"
                                >
                                    <div className="w-full h-full flex items-center justify-center text-2xl sm:text-4xl font-bold text-gray-400 group-hover:text-gray-500 transition-colors">
                                        {item === 1 && '📸'}
                                        {item === 2 && '🎉'}
                                        {item === 3 && '🎓'}
                                        {item === 4 && '🤝'}
                                        {item === 5 && '🌟'}
                                        {item === 6 && '🚀'}
                                    </div>
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
