"use client";

import { useEffect } from "react";

export function HeroPhoto() {
  function moveHighlight(event) {
    if (event.pointerType !== "mouse") return;
    const frame = event.currentTarget;
    const bounds = frame.getBoundingClientRect();
    frame.style.setProperty("--light-x", (event.clientX - bounds.left) + "px");
    frame.style.setProperty("--light-y", (event.clientY - bounds.top) + "px");
  }

  return (
    <figure className="hero-frame" onPointerMove={moveHighlight}>
      <img
        className="hero-image"
        src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/assets/parent-and-baby.jpg"}
        alt="A mother holds her baby beside a crib"
        fetchPriority="high"
      />
    </figure>
  );
}

export function SectionReveals() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduced.matches || target.contains(document.activeElement)) continue;

        const animation = target.animate(
          [{ opacity: 0.72, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }],
          { duration: 420, easing: "cubic-bezier(.22,.61,.36,1)" },
        );
        running.add(animation);
        animation.onfinish = () => running.delete(animation);
        animation.oncancel = animation.onfinish;
      }
    }, { threshold: 0.18 });

    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    function cancelMotion() {
      if (reduced.matches) running.forEach((animation) => animation.cancel());
    }
    reduced.addEventListener("change", cancelMotion);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", cancelMotion);
      running.forEach((animation) => animation.cancel());
    };
  }, []);

  return null;
}
