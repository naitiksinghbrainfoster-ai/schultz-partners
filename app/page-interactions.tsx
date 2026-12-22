"use client";

import { useEffect, type ReactNode } from "react";

export default function PageInteractions({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  useEffect(() => {
    const root = document.getElementById("page-content");
    if (!root) return;

    const formsToPrevent = root.querySelectorAll<HTMLFormElement>(
      "form:not([data-server-action])",
    );

    const preventFormSubmit = (event: SubmitEvent) => event.preventDefault();
    formsToPrevent.forEach((form) =>
      form.addEventListener("submit", preventFormSubmit),
    );

    const revealTargets = root.querySelectorAll<HTMLElement>(
      ":scope > section:not(:first-of-type) > .max-w-7xl, :scope > footer > .max-w-7xl",
    );
    revealTargets.forEach((target) => target.classList.add("scroll-reveal"));

    const revealObserver =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries, observer) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-visible");
                  observer.unobserve(entry.target);
                }
              });
            },
            { rootMargin: "0px 0px 10% 0px" },
          )
        : null;
    if (revealObserver) {
      revealTargets.forEach((target) => revealObserver.observe(target));
    } else {
      revealTargets.forEach((target) => target.classList.add("is-visible"));
    }

    const counters = root.querySelectorAll<HTMLElement>(".counter-number");
    let countersStarted = false;
    const startCounting = () => {
      if (countersStarted) return;
      countersStarted = true;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      counters.forEach((counter) => {
        const target = Number.parseInt(counter.dataset.target ?? "", 10);
        if (!Number.isFinite(target)) return;
        if (reducedMotion) {
          counter.textContent = String(target);
          return;
        }
        const startTime = performance.now();
        const updateCount = (currentTime: number) => {
          const progress = Math.min((currentTime - startTime) / 1400, 1);
          counter.textContent = String(
            progress < 1
              ? Math.floor((1 - Math.pow(1 - progress, 3)) * target)
              : target,
          );
          if (progress < 1) window.requestAnimationFrame(updateCount);
        };
        window.requestAnimationFrame(updateCount);
      });
    };

    const counterObserver =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries, observer) => {
              if (entries.some((entry) => entry.isIntersecting)) {
                startCounting();
                observer.disconnect();
              }
            },
            { threshold: 0.15 },
          )
        : null;
    const counterSection = counters[0]?.closest("section");
    if (counterSection && counterObserver) {
      counterObserver.observe(counterSection);
    } else {
      startCounting();
    }

    return () => {
      formsToPrevent.forEach((form) =>
        form.removeEventListener("submit", preventFormSubmit),
      );
      revealObserver?.disconnect();
      counterObserver?.disconnect();
    };
  }, []);

  return children;
}
