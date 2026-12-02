"use client";

import { useEffect, useRef, useState } from "react";

const images = [
  "/assets/wardrobe_2.webp",
  "/assets/wardrobe_1.webp",
  "/assets/wardrobe_3.webp",
];

const getMaxActive = (isDesktop) =>
  isDesktop ? Math.max(0, images.length - 3) : images.length - 1;

export default function Wardrobe() {
  const [active, setActive] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  const touchStartX = useRef(null);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const updateViewport = () => {
      setIsDesktop(desktopQuery.matches);
      setActive((current) =>
        Math.min(current, getMaxActive(desktopQuery.matches)),
      );
    };

    updateViewport();
    desktopQuery.addEventListener("change", updateViewport);

    return () => desktopQuery.removeEventListener("change", updateViewport);
  }, []);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((current) =>
        current >= getMaxActive(isDesktop) ? 0 : current + 1,
      );
    }, 3500);

    return () => clearInterval(interval);
  }, [isDesktop]);

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    touchStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event) => {
    if (touchStartX.current === null) return;

    const distance = event.clientX - touchStartX.current;

    if (Math.abs(distance) > 40) {
      setActive((current) =>
        Math.max(
          0,
          Math.min(getMaxActive(isDesktop), current + (distance < 0 ? 1 : -1)),
        ),
      );
    }

    touchStartX.current = null;
  };

  return (
    <section id="wardrobe" className="w-full scroll-mt-6 overflow-x-clip">
      {/* Slider */}
      <div className="mt-16 pb-12 flex justify-center">
        <div
          role="region"
          aria-label="Wardrobe image slider"
          className="relative w-[calc(100vw-2rem)] h-[550px] md:w-[380px] md:h-[520px] lg:w-[900px] overflow-hidden rounded-2xl touch-pan-y cursor-grab active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            touchStartX.current = null;
          }}
        >
          {images.map((src, index) => {
            const offset = index - active;

            const visibility =
              offset === 0
                ? "opacity-100"
                : offset > 0 && offset <= 2
                  ? "opacity-0 lg:opacity-100"
                  : "opacity-0";

            return (
              <div
                key={src}
                className={`absolute inset-y-0 left-0 w-full lg:w-1/3 lg:px-2 transition-all duration-700 ease-out ${visibility}`}
                style={{
                  transform: `translateX(${offset * 100}%)`,
                  zIndex: images.length - index,
                }}
              >
                <img
                  src={src}
                  alt={`Wardrobe ${index + 1}`}
                  draggable="false"
                  className="block w-2/3 md:w-full h-full mx-auto object-contain object-center"
                />
              </div>
            );
          })}

          {/* Previous */}
          <button
            type="button"
            aria-label="Previous wardrobe images"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => setActive((current) => Math.max(0, current - 1))}
            disabled={active === 0}
            className="absolute left-2 top-1/2 z-50 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#B35800] shadow-md disabled:opacity-40"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {/* Next */}
          <button
            type="button"
            aria-label="Next wardrobe images"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() =>
              setActive((current) =>
                Math.min(getMaxActive(isDesktop), current + 1),
              )
            }
            disabled={active >= getMaxActive(isDesktop)}
            className="absolute right-2 top-1/2 z-50 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#B35800] shadow-md disabled:opacity-40"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

          {/* Swipe Text */}
        </div>
      </div>
      <div className=" flex justify-center pointer-events-none">
        <span className="text-[#15528A] text-xs tracking-[3px] font-medium animate-pulse">
          ← SWIPE TO EXPLORE →
        </span>
      </div>
    </section>
  );
}
