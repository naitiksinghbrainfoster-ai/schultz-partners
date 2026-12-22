"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CareerTestimonial } from "@/lib/career-testimonials";

function getCarouselMetrics(track: HTMLDivElement, testimonialCount: number) {
  const firstCard = track.querySelector<HTMLElement>("[data-testimonial-card]");
  if (!firstCard) return null;

  const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
  const step = firstCard.offsetWidth + gap;
  if (step <= 0) return null;

  const visibleCount = Math.max(
    1,
    Math.round((track.clientWidth + gap) / step),
  );
  const centerOffset = Math.floor(visibleCount / 2);
  const cloneCount = Math.min(2, testimonialCount);

  return {
    step,
    centerOffset,
    firstStart: cloneCount - centerOffset,
    lastStart: cloneCount + testimonialCount - 1 - centerOffset,
  };
}

export default function CareerTestimonialsCarousel({
  testimonials,
}: {
  testimonials: CareerTestimonial[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const scrollResetTimerRef = useRef<number | null>(null);
  const canCycle = testimonials.length > 1;
  const cloneCount = canCycle ? Math.min(2, testimonials.length) : 0;
  const carouselTestimonials = canCycle
    ? [
        ...testimonials.slice(-cloneCount),
        ...testimonials,
        ...testimonials.slice(0, cloneCount),
      ]
    : testimonials;

  const updateActiveCard = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const metrics = getCarouselMetrics(track, testimonials.length);
    if (!metrics) return;

    const cards = track.querySelectorAll<HTMLElement>("[data-testimonial-card]");
    const centerCard =
      cards[Math.round(track.scrollLeft / metrics.step) + metrics.centerOffset];
    const nextActiveIndex = Number(centerCard?.dataset.testimonialIndex);

    if (Number.isInteger(nextActiveIndex)) {
      activeIndexRef.current = nextActiveIndex;
      setActiveIndex(nextActiveIndex);
    }
  }, [testimonials.length]);

  const positionActiveCard = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const metrics = getCarouselMetrics(track, testimonials.length);
    if (metrics && canCycle) {
      const currentIndex = Math.min(
        activeIndexRef.current,
        testimonials.length - 1,
      );
      activeIndexRef.current = currentIndex;
      track.scrollLeft =
        (metrics.firstStart + currentIndex) * metrics.step;
    }

    updateActiveCard();
  }, [canCycle, testimonials.length, updateActiveCard]);

  useEffect(() => {
    positionActiveCard();
    window.addEventListener("resize", positionActiveCard);
    return () => {
      window.removeEventListener("resize", positionActiveCard);
    };
  }, [positionActiveCard]);

  const normalizeTrackPosition = useCallback(() => {
    const track = trackRef.current;
    if (!track || !canCycle) return;

    const metrics = getCarouselMetrics(track, testimonials.length);
    if (!metrics) return;

    const currentStart = Math.round(track.scrollLeft / metrics.step);
    if (currentStart < metrics.firstStart) {
      track.scrollLeft = metrics.lastStart * metrics.step;
    } else if (currentStart > metrics.lastStart) {
      track.scrollLeft = metrics.firstStart * metrics.step;
    }
    updateActiveCard();
  }, [canCycle, testimonials.length, updateActiveCard]);

  const handleCarouselScroll = useCallback(() => {
    updateActiveCard();
    if (scrollResetTimerRef.current !== null) {
      window.clearTimeout(scrollResetTimerRef.current);
    }
    scrollResetTimerRef.current = window.setTimeout(
      normalizeTrackPosition,
      140,
    );
  }, [normalizeTrackPosition, updateActiveCard]);

  useEffect(
    () => () => {
      if (scrollResetTimerRef.current !== null) {
        window.clearTimeout(scrollResetTimerRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMotionPreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    return () =>
      motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  const moveCarousel = useCallback((direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    normalizeTrackPosition();
    const metrics = getCarouselMetrics(track, testimonials.length);
    track.scrollBy({
      left: direction * (metrics?.step ?? track.clientWidth),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [
    normalizeTrackPosition,
    prefersReducedMotion,
    testimonials.length,
  ]);

  useEffect(() => {
    if (
      !canCycle ||
      isPaused ||
      isHovered ||
      isFocused ||
      prefersReducedMotion
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track) return;

      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 1) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        moveCarousel(1);
      }
    }, 4500);

    return () => window.clearInterval(timer);
  }, [
    isFocused,
    isHovered,
    isPaused,
    moveCarousel,
    prefersReducedMotion,
    canCycle,
  ]);

  if (testimonials.length === 0) return null;

  return (
    <section
      aria-labelledby="career-testimonials-title"
      className="border-y border-brand-border bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      onBlur={(event) => {
        const nextTarget = event.relatedTarget;
        if (
          !(nextTarget instanceof Node) ||
          !event.currentTarget.contains(nextTarget)
        ) {
          setIsFocused(false);
        }
      }}
      onFocus={() => setIsFocused(true)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
              Kundenstimmen
            </p>
            <h2
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl"
              id="career-testimonials-title"
            >
              Was Klientinnen und Klienten sagen
            </h2>
          </div>
          <div className="flex gap-2">
            {canCycle && !prefersReducedMotion && (
              <button
                aria-label={
                  isPaused
                    ? "Automatischen Wechsel fortsetzen"
                    : "Automatischen Wechsel pausieren"
                }
                aria-pressed={isPaused}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-border text-brand-navy transition-colors hover:border-brand-gold hover:bg-brand-cream"
                onClick={() => setIsPaused((paused) => !paused)}
                type="button"
              >
                <span aria-hidden="true" className="material-symbols-outlined">
                  {isPaused ? "play_arrow" : "pause"}
                </span>
              </button>
            )}
            <button
              aria-label="Vorherige Kundenstimmen"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-border text-brand-navy transition-colors hover:border-brand-gold hover:bg-brand-cream disabled:cursor-not-allowed disabled:opacity-40"
              disabled={!canCycle}
              onClick={() => moveCarousel(-1)}
              type="button"
            >
              <span aria-hidden="true" className="material-symbols-outlined">
                chevron_left
              </span>
            </button>
            <button
              aria-label="Nächste Kundenstimmen"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-border text-brand-navy transition-colors hover:border-brand-gold hover:bg-brand-cream disabled:cursor-not-allowed disabled:opacity-40"
              disabled={!canCycle}
              onClick={() => moveCarousel(1)}
              type="button"
            >
              <span aria-hidden="true" className="material-symbols-outlined">
                chevron_right
              </span>
            </button>
          </div>
        </div>
        <div
          aria-label="Erfahrungsberichte zur Karriereberatung"
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onScroll={handleCarouselScroll}
          ref={trackRef}
          role="region"
          tabIndex={0}
        >
          {carouselTestimonials.map((testimonial, position) => {
            const isClone =
              position < cloneCount ||
              position >= cloneCount + testimonials.length;
            const testimonialIndex = isClone
              ? position < cloneCount
                ? testimonials.length - cloneCount + position
                : position - cloneCount - testimonials.length
              : position - cloneCount;
            const isActive = testimonialIndex === activeIndex;

            return (
            <article
              aria-hidden={isClone}
              className={`flex min-h-[300px] shrink-0 snap-start flex-col rounded-sm border-b-[3px] border-[#9aa8b2] bg-[#f8f9fa] p-6 sm:w-[70%] sm:p-8 md:min-h-[320px] md:w-[calc(50%_-_0.625rem)] lg:w-[calc(33.333%_-_0.833rem)] ${
                prefersReducedMotion
                  ? "transition-none"
                  : "transition-[transform,filter,opacity,box-shadow] duration-500 ease-out"
              } ${
                isActive
                  ? "relative z-10 scale-[1.04] opacity-100 blur-0 shadow-[0_12px_28px_rgba(10,25,47,0.12)]"
                  : "scale-[0.94] opacity-60 blur-[2px]"
              } w-[88%]`}
              data-testimonial-index={testimonialIndex}
              data-testimonial-card
              key={`${testimonial.id}-${position}`}
            >
              <blockquote className="flex-1 text-sm italic leading-relaxed text-brand-slate sm:text-base">
                „{testimonial.quote}“
              </blockquote>
              <footer className="mt-7 text-sm font-semibold leading-relaxed text-brand-navy">
                <span aria-hidden="true">— </span>
                {testimonial.attribution}
                {testimonial.service && ` — ${testimonial.service}`}
              </footer>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
