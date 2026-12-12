"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Pause, Play } from "lucide-react";

export function Experience() {
  const [motionOn, setMotionOn] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      let storedOff = false;
      try {
        storedOff = sessionStorage.getItem("motion") === "off";
      } catch {
        storedOff = false;
      }
      setMotionOn(!reduced.matches && !storedOff);
    };
    updateMotion();
    reduced.addEventListener("change", updateMotion);

    return () => reduced.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = motionOn ? "on" : "off";
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });

      if (motionOn) {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 35 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
              clearProps: "transform,opacity",
            }
          );
        });

        gsap.to(".panorama-art", {
          yPercent: 18,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: ".panorama",
            start: "25% top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [motionOn]);

  const toggleMotion = () => {
    setMotionOn((prev) => {
      const next = !prev;
      try {
        sessionStorage.setItem("motion", next ? "on" : "off");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <>
      <div className="scroll-progress" ref={progressRef} />

      <button
        type="button"
        className="motion-toggle"
        onClick={toggleMotion}
        aria-label={
          motionOn
            ? "Motion on — pause animations"
            : "Motion off — enable animations"
        }
        aria-pressed={motionOn}
      >
        {motionOn ? <Pause size={11} /> : <Play size={11} />}
        <span>MOTION {motionOn ? "ON" : "OFF"}</span>
      </button>
    </>
  );
}
