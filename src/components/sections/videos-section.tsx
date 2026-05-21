"use client";

import { useState } from "react";
import { PlayIcon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const videos = [
  {
    id: 1,
    title: "Celebrating 90 Glorious Years | KES",
    thumbnail: "https://img.youtube.com/vi/_NmXeITUMeg/0.jpg",
    youtubeId: "_NmXeITUMeg",
  },
  {
    id: 2,
    title: "KES Marathon 2025",
    thumbnail: "https://img.youtube.com/vi/I8LF-3rcJWA/0.jpg",
    youtubeId: "I8LF-3rcJWA",
  },
  {
    id: 3,
    title: "BOUNDLESS EDUCATION: Dr. Sangeeta...",
    thumbnail: "https://img.youtube.com/vi/2IBpxgSmS4k/0.jpg",
    youtubeId: "2IBpxgSmS4k",
  },
  {
    id: 4,
    title: "KES' Shri J H Patel Law College Tour",
    thumbnail: "https://img.youtube.com/vi/jyp4C4EiwmQ/0.jpg",
    youtubeId: "jyp4C4EiwmQ",
  },
];

export default function VideosSection() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  return (
    <section className="bg-[#F7FAFD] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="mb-3 block text-xs font-black uppercase tracking-[0.22em] text-[#B57A12]">
              Media & Stories
            </span>

            <h2 className="text-4xl font-black tracking-tight text-[#071D3A] sm:text-5xl lg:text-6xl">
              Videos
            </h2>
          </div>

          <a
            href="#"
            className="shrink-0 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-[#0B2D5B] transition-all duration-300 hover:border-[#0B2D5B] hover:bg-[#0B2D5B] hover:text-white"
          >
            View all
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((video) => (
            <button
              key={video.id}
              onClick={() => setSelectedVideo(video.youtubeId)}
              className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white text-left shadow-[0_18px_55px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(11,45,91,0.12)]"
            >
              <div className="relative aspect-[1/1.08] overflow-hidden bg-[#EAF1FB]">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#071D3A]/70 via-[#071D3A]/10 to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/92 text-[#0B2D5B] shadow-lg backdrop-blur transition-all duration-300 group-hover:scale-110">
                    <HugeiconsIcon icon={PlayIcon} size={24} className="ml-1" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="line-clamp-2 text-lg font-black leading-tight tracking-tight text-[#071D3A]">
                  {video.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        {selectedVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071D3A]/90 p-4 backdrop-blur-sm">
            <div className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] bg-black shadow-2xl">
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md"
              >
                <HugeiconsIcon
                  icon={Cancel01Icon}
                  size={20}
                  className="text-black"
                />
              </button>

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
