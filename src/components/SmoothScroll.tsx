"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    let lenis: { destroy: () => void } | undefined;

    try {
      if (
        !document.documentElement.dataset.motion &&
        sessionStorage.getItem("motion") === "off"
      ) {
        document.documentElement.dataset.motion = "off";
      }
    } catch {
      // Ignore storage access failures
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    let token = 0;

    const init = async () => {
      const current = ++token;
      lenis?.destroy();
      lenis = undefined;

      if (
        !reducedMotion.matches &&
        finePointer.matches &&
        document.documentElement.dataset.motion !== "off"
      ) {
        try {
          const { default: Lenis } = await import("lenis");
          if (token !== current) return;
          lenis = new Lenis({
            autoRaf: true,
            lerp: 0.13,
            smoothWheel: true,
            syncTouch: false,
            anchors: false,
          });
        } catch {
          // Graceful fallback to native scroll
        }
      }
    };

    const mo = new MutationObserver(init);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    reducedMotion.addEventListener("change", init);
    finePointer.addEventListener("change", init);
    init();

    return () => {
      token++;
      lenis?.destroy();
      mo.disconnect();
      reducedMotion.removeEventListener("change", init);
      finePointer.removeEventListener("change", init);
    };
  }, [pathname]);

  return null;
}
