"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function EditorialMotion() {
  const pathname = usePathname();

  useEffect(() => {
    let ctx: gsap.Context | undefined;

    try {
      if (
        !document.documentElement.dataset.motion &&
        sessionStorage.getItem("motion") === "off"
      ) {
        document.documentElement.dataset.motion = "off";
      }
    } catch {
      // Ignore storage failures
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const setup = () => {
      ctx?.revert();
      if (
        reducedMotion.matches ||
        document.documentElement.dataset.motion === "off"
      ) {
        return;
      }

      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.utils
          .toArray<HTMLElement>(
            "[data-editorial-reveal], .case-body > section, .editorial-section, .work-index > a"
          )
          .forEach((el) => {
            gsap.fromTo(
              el,
              { y: 32 },
              {
                y: 0,
                duration: 0.85,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: { trigger: el, start: "top 94%", once: true },
              }
            );
          });

        gsap.utils
          .toArray<HTMLElement>(".chapter h2, .brand-story h3, .social-intro h3")
          .forEach((el) => {
            gsap.fromTo(
              el,
              { filter: "blur(7px)", y: 14, opacity: 0.65 },
              {
                filter: "blur(0px)",
                y: 0,
                opacity: 1,
                duration: 0.75,
                ease: "power2.out",
                immediateRender: false,
                clearProps: "filter,transform,opacity",
                scrollTrigger: { trigger: el, start: "top 91%", once: true },
              }
            );
          });

        gsap.utils.toArray<HTMLElement>(".work-artwork").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(6% 3% 6% 3%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 95%",
                end: "top 40%",
                scrub: 0.65,
              },
            }
          );
        });

        if (document.querySelector(".impact-value")) {
          gsap.fromTo(
            ".impact-value",
            { letterSpacing: "-0.08em" },
            {
              letterSpacing: "-0.045em",
              ease: "none",
              scrollTrigger: {
                trigger: ".impact-lead",
                start: "top bottom",
                end: "top 35%",
                scrub: 0.8,
              },
            }
          );
        }

        gsap.utils
          .toArray<HTMLElement>(".brand-milestones > div")
          .forEach((el, idx) => {
            gsap.fromTo(
              el,
              { x: 20 },
              {
                x: 0,
                duration: 0.75,
                delay: 0.08 * idx,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              }
            );
          });
      });
    };

    const mo = new MutationObserver(setup);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    reducedMotion.addEventListener("change", setup);
    setup();

    return () => {
      ctx?.revert();
      mo.disconnect();
      reducedMotion.removeEventListener("change", setup);
    };
  }, [pathname]);

  return null;
}
