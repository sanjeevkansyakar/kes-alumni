"use client";

import { useState } from "react";
import { PlayIcon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const videos = [
    {
        id: 1,
        title: "Celebrating 90 Glorious Years | KES",
        thumbnail:
            "https://img.youtube.com/vi/_NmXeITUMeg/0.jpg",
        youtubeId: "_NmXeITUMeg",
    },
    {
        id: 2,
        title: "KES Marathon 2025",
        thumbnail:
            "https://img.youtube.com/vi/I8LF-3rcJWA/0.jpg",
        youtubeId: "I8LF-3rcJWA",
    },
    {
        id: 3,
        title: "BOUNDLESS EDUCATION: Dr. Sangeeta...",
        thumbnail:
            "https://img.youtube.com/vi/2IBpxgSmS4k/0.jpg",
        youtubeId: "2IBpxgSmS4k",
    },
    {
        id: 4,
        title: "KES' Shri J H Patel Law College Tour",
        thumbnail:
            "https://img.youtube.com/vi/jyp4C4EiwmQ/0.jpg",
        youtubeId: "jyp4C4EiwmQ",
    },
];

export default function VideosSection() {
    const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

    return (
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        VIDEOS
                    </h3>

                    <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-semibold">
                        View all →
                    </a>
                </div>

                {/* Videos Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {videos.map((video) => (
                        <button
                            key={video.id}
                            onClick={() => setSelectedVideo(video.youtubeId)}
                            className="relative group overflow-hidden bg-black shadow-md transition hover:-translate-y-1 hover:shadow-xl rounded-xl"
                        >
                            {/* Thumbnail */}
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={video.thumbnail}
                                    alt={video.title}
                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                />

                                {/* Dark Overlay */}
                                <div className="absolute inset-0 bg-black/20" />

                                {/* Play Button */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 shadow-lg transition group-hover:scale-110">
                                        <HugeiconsIcon
                                            icon={PlayIcon}
                                            size={30}
                                            className="ml-1 text-white"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Title */}
                            <div className="absolute bottom-0 w-full bg-linear-to-t from-black/80 to-transparent px-3 py-3 text-left">
                                <p className="line-clamp-1 text-sm font-semibold text-white">
                                    {video.title}
                                </p>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Video Modal */}
                {selectedVideo && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
                        <div className="relative w-full max-w-5xl overflow-hidden rounded-xl bg-black shadow-2xl">
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedVideo(null)}
                                className="absolute right-3 top-3 z-10 rounded-full bg-white p-2 shadow-md"
                            >
                                <HugeiconsIcon
                                    icon={Cancel01Icon}
                                    size={20}
                                    className="text-black"
                                />
                            </button>

                            {/* Responsive Video */}
                            <div className="aspect-video w-full">
                                <iframe
                                    className="h-full w-full"
                                    src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                                    title="YouTube video player"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}