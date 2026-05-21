"use client";

import { useCallback, useEffect, useRef, useState } from "react";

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
    name: "Adv. Pranav Parikh",
    institution: "Sardar Vallabhbhai Patel Vividhlakshi Vidyalaya (SVP)",
    batch: "2021",
    image:
      "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1774535102_jD0l6HoJ9P.jpg?w=320&format=webp",
  },
  {
    id: 2,
    name: "Mitali Purohit",
    institution:
      "B. K. Shroff College of Arts & M. H. Shroff College of Commerce",
    batch: "2021",
    image:
      "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1774534400_KKkbQxh7gg.jpg?w=320&format=webp",
  },
  {
    id: 3,
    name: "Dhruvita Dave",
    institution: "KES Shri Jayantilal H Patel Law College",
    batch: "2016-2021 (B.L.S. LL.B)",
    image:
      "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/t1774533427_u9DWWhTBMn.jpg?w=320&format=webp",
  },
  {
    id: 4,
    name: "Gauri Sansare",
    institution: "KES Shri Jayantilal H Patel Law College",
    batch: "2016-2021 (B.L.S. LL.B)",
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
      setCurrentIndex((prevIndex) =>
        prevIndex === TOTAL_SLIDES - 1 ? 0 : prevIndex + 1,
      );
    }, AUTO_PLAY_INTERVAL);
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPaused]);

  const visibleAlumni = alumniData.slice(
    currentIndex,
    currentIndex + ITEMS_PER_VIEW,
  );

  return (
    <section
      className="overflow-hidden bg-[#fdf7f7] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="mb-3 block text-xs font-black uppercase tracking-[0.22em] text-[#B57A12]">
              Featured Alumni
            </span>

            <h2 className="text-4xl font-extrabold tracking-tight text-[#7d100b] sm:text-5xl lg:text-6xl">
              Inspiring Alumni, Global Impact
            </h2>
          </div>

          <div className="flex gap-3">
            <button
              onClick={prev}
              aria-label="Previous"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#7d100b] shadow-sm transition-all duration-200 hover:border-[#7d100b] hover:bg-[#7d100b] hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              onClick={next}
              aria-label="Next"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#7d100b] shadow-sm transition-all duration-200 hover:border-[#7d100b] hover:bg-[#7d100b] hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleAlumni.map((alumni) => (
            <div
              key={alumni.id}
              className="group overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-[0_18px_50px_rgba(42,15,15,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(91,11,11,0.12)]"
            >
              <div className="relative aspect-[1.15/0.9] overflow-hidden bg-[#fbeaea]">
                <img
                  src={alumni.image}
                  alt={alumni.name}
                  className="h-full w-full object-cover object-top items-start transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#3e080bab] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              <div className="p-5">
                <div className="mb-3 inline-flex rounded-full bg-[#ffeeee] px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-[#7d100b]">
                  Featured Alumni
                </div>

                <h3 className="text-xl font-black leading-tight tracking-tight text-[#7d100b]">
                  {alumni.name}
                </h3>

                <p className="mt-3 line-clamp-2 text-sm leading-6 text-neutral-600">
                  {alumni.institution}
                </p>

                <p className="mt-4 text-xs font-bold uppercase tracking-wide text-[#B57A12]">
                  {alumni.batch}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-1.75">
          {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="h-2 transition-all duration-300"
              style={{
                width: currentIndex === i ? "24px" : "8px",
                backgroundColor: currentIndex === i ? "#7d100b" : "#c5d0e8",
                borderRadius: currentIndex === i ? "4px" : "9999px",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
