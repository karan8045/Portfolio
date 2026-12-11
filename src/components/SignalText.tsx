"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "01/·—";

export function SignalText({ children }: { children: string }) {
  const liveRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = liveRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let startTime = 0;
    let lastFrame = 0;
    let lastTrigger = -Infinity;

    const reset = () => {
      cancelAnimationFrame(rafId);
      el.textContent = children;
    };

    const isMotionEnabled = () =>
      !reducedMotion.matches &&
      document.documentElement.dataset.motion !== "off";

    const tick = (now: number) => {
      if (!isMotionEnabled() || document.hidden) {
        reset();
        return;
      }
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / 550, 1);

      if (now - lastFrame > 32) {
        el.textContent = [...children]
          .map((char, index) => {
            if (char === " " || index < children.length * progress) return char;
            return GLYPHS[(index + Math.floor(now / 50)) % GLYPHS.length];
          })
          .join("");
        lastFrame = now;
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        reset();
      }
    };

    const trigger = () => {
      if (!isMotionEnabled() || performance.now() - lastTrigger < 1000) return;
      reset();
      startTime = 0;
      lastFrame = 0;
      lastTrigger = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const parent = el.closest("button, a") ?? el.parentElement;
    parent?.addEventListener("pointerenter", trigger);
    parent?.addEventListener("focusin", trigger);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trigger();
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);

    const onMotionChange = () => {
      if (!isMotionEnabled()) reset();
    };

    const mo = new MutationObserver(onMotionChange);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    reducedMotion.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", reset);

    return () => {
      reset();
      parent?.removeEventListener("pointerenter", trigger);
      parent?.removeEventListener("focusin", trigger);
      io.disconnect();
      mo.disconnect();
      reducedMotion.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", reset);
    };
  }, [children]);

  return (
    <span className="signal-text">
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="signal-text-size">
        {children}
      </span>
      <span aria-hidden="true" className="signal-text-live" ref={liveRef}>
        {children}
      </span>
    </span>
  );
}
