"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface Alumni {
  id: number;
  name: string;
  institution: string;
  batch: string;
  image: string;
}

const alumniData: Alumni[] = [
  {
    id: 1,
    name: "Mitali Purohit",
    institution: "Sardar Vallabhbhai Patel Vividhlakshi Vidyalaya (SVP)",
    batch: "2021",
    image:
      "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1774535102_jD0l6HoJ9P.jpg?w=320&format=webp",
  },
  {
    id: 2,
    name: "Dhruvita Dave",
    institution:
      "B. K. Shroff College of Arts & M. H. Shroff College of Commerce",
    batch: "2021",
    image:
      "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1774534400_KKkbQxh7gg.jpg?w=320&format=webp",
  },
  {
    id: 3,
    name: "Gauri Sansare",
    institution: "KES Shri Jayantilal H Patel Law College",
    batch: "2016–2021 (B.L.S. LL.B)",
    image:
      "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1774533427_u9DWWhTBMn.jpg?w=320&format=webp",
  },
  {
    id: 4,
    name: "Gauri Sansare",
    institution: "KES Shri Jayantilal H Patel Law College",
    batch: "2016–2021 (B.L.S. LL.B)",
    image:
      "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1774277581_OPLMa0KCMj.jpg?w=320&format=webp",
  },
  {
    id: 5,
    name: "Dhruv R Panchal",
    institution: "Shri T P Bhatia College of Science",
    batch: "HSC Science",
    image:
      "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1774278419_XOA86vLCCk.jpg?w=320&format=webp",
  },
  {
    id: 6,
    name: "Dr. Vrajesh Jagdishbhai Unadkat",
    institution: "Sardar Vallabhbhai Patel Vividhlakshi Vidyalaya (SVP)",
    batch: "SSC 2008",
    image:
      "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1774278396_BMxTNydjgn.jpg?w=320&format=webp",
  },
];

const ITEMS_PER_VIEW = 3;
const AUTO_PLAY_INTERVAL = 3500;
const TOTAL_SLIDES = alumniData.length - ITEMS_PER_VIEW + 1;

export default function AlumniCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrentIndex(index);
      setTimeout(() => setIsTransitioning(false), 500);
    },
    [isTransitioning],
  );

  const prev = useCallback(() => {
    goTo(currentIndex === 0 ? TOTAL_SLIDES - 1 : currentIndex - 1);
  }, [currentIndex, goTo]);

  const next = useCallback(() => {
    goTo(currentIndex === TOTAL_SLIDES - 1 ? 0 : currentIndex + 1);
  }, [currentIndex, goTo]);

  useEffect(() => {
    if (isPaused) return;
    autoPlayRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev === TOTAL_SLIDES - 1 ? 0 : prev + 1));
    }, AUTO_PLAY_INTERVAL);
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPaused]);

  return (
    <section
      className="bg-[#eef2fb] py-[72px] font-sans min-h-[480px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1400px] mx-auto px-2 sm:px-4 lg:px-6">
        {/* Header */}
        <span className="block text-center text-[11px] font-semibold tracking-[0.12em] uppercase text-[#3b6ef0] mb-2.5">
          Featured Alumni
        </span>
        <h2 className="text-center text-[#0f172a] text-[28px] sm:text-[34px] font-semibold tracking-tight mb-10">
          Inspiring Alumni, Global Impact
        </h2>

        {/* Carousel row */}
        <div className="flex items-center">
          {/* Prev */}
          <button
            onClick={prev}
            aria-label="Previous"
            className="flex-shrink-0 w-10 h-10 rounded-full border border-[#d0d8f0] bg-white text-gray-600 flex items-center justify-center cursor-pointer z-10 shadow-sm transition-all duration-200 hover:bg-[#3b6ef0] hover:border-[#3b6ef0] hover:text-white hover:shadow-[0_4px_12px_rgba(59,110,240,0.28)] hover:scale-105"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Track container */}
          <div className="flex-1 overflow-hidden mx-4 sm:mx-5">
            <div
              className="flex gap-4 sm:gap-5 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
              style={{
                transform: `translateX(calc(-${currentIndex} * (100% / 3 + 16px / 3)))`,
              }}
            >
              {alumniData.map((alumni) => (
                <div
                  key={alumni.id}
                  className="flex-[0_0_calc((100%-32px)/3)] sm:flex-[0_0_calc((100%-40px)/3)] bg-white rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(15,23,42,0.07)] cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(15,23,42,0.13)] group"
                >
                  {/* Image — wide landscape ratio */}
                  <div className="w-full aspect-[3/3.2] overflow-hidden bg-[#e8edf8]">
                    <img
                      src={alumni.image}
                      alt={alumni.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Body */}
                  <div className="px-4 pt-3.5 pb-4 border-t border-[#f1f4fb]">
                    <p className="text-[13.5px] font-semibold text-[#0f172a] tracking-tight leading-snug mb-1">
                      {alumni.name}
                    </p>
                    <p className="text-[11.5px] text-slate-500 leading-snug mb-1 line-clamp-2">
                      {alumni.institution}
                    </p>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      {alumni.batch}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next */}
          <button
            onClick={next}
            aria-label="Next"
            className="flex-shrink-0 w-10 h-10 rounded-full border border-[#d0d8f0] bg-white text-gray-600 flex items-center justify-center cursor-pointer z-10 shadow-sm transition-all duration-200 hover:bg-[#3b6ef0] hover:border-[#3b6ef0] hover:text-white hover:shadow-[0_4px_12px_rgba(59,110,240,0.28)] hover:scale-105"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div
          className="flex justify-center items-center gap-[7px] mt-8"
          role="tablist"
        >
          {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              role="tab"
              aria-selected={currentIndex === i}
              className="h-2 border-none p-0 cursor-pointer outline-none transition-all duration-300"
              style={{
                width: currentIndex === i ? "24px" : "8px",
                backgroundColor: currentIndex === i ? "#3b6ef0" : "#c5d0e8",
                borderRadius: currentIndex === i ? "4px" : "9999px",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
