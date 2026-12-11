"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Pause, Play } from "lucide-react";

const HeroCanvas = dynamic(
  () => import("./HeroCanvas").then((mod) => mod.HeroCanvas),
  { ssr: false }
);

export function Experience({ portraitImage }: { portraitImage: string }) {
  const [motionOn, setMotionOn] = useState(false);
  const [webglSupported, setWebglSupported] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [liveEffects, setLiveEffects] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  const handleFailure = useCallback(() => {
    setWebglSupported(false);
    setWebglReady(false);
  }, []);

  const handleReady = useCallback(() => {
    setWebglReady(true);
  }, []);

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

    const mobileMq = window.matchMedia("(max-width: 700px)");
    const updateViewport = () => {
      setIsMobile(mobileMq.matches);
      setLiveEffects(!mobileMq.matches);
    };
    updateViewport();
    mobileMq.addEventListener("change", updateViewport);
    setMounted(true);

    return () => {
      reduced.removeEventListener("change", updateMotion);
      mobileMq.removeEventListener("change", updateViewport);
    };
  }, []);

  useEffect(() => {
    setWebglReady(false);
    if (motionOn && liveEffects) {
      try {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2");
        setWebglSupported(!!gl);
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
        setWebglSupported(false);
      }
    } else {
      setWebglSupported(false);
    }
  }, [motionOn, liveEffects]);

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
        gsap.fromTo(
          ".hero .reveal-line",
          { yPercent: 105, filter: "blur(5px)" },
          {
            yPercent: 0,
            filter: "blur(0px)",
            duration: 1.25,
            stagger: 0.12,
            ease: "power4.out",
            clearProps: "transform,filter",
          }
        );

        gsap.fromTo(
          ".hero-description > p",
          { filter: "blur(3px)", y: 8 },
          {
            filter: "blur(0px)",
            y: 0,
            duration: 0.75,
            delay: 0.15,
            ease: "power2.out",
            clearProps: "filter,transform",
          }
        );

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

        gsap.to(".hero-content", {
          y: -65,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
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

  const activeWebGL = motionOn && liveEffects && webglSupported;

  return (
    <>
      <div className="scroll-progress" ref={progressRef} />

      <div className="scene-backdrop" aria-hidden="true">
        <div
          className={`artifact-fallback ${
            activeWebGL && webglReady ? "webgl-active" : ""
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitImage}
            alt=""
            width={1000}
            height={1250}
            loading="eager"
            fetchPriority="high"
          />
        </div>

        {mounted && activeWebGL && (
          <HeroCanvas
            imageSrc={portraitImage}
            onReady={handleReady}
            onFailure={handleFailure}
          />
        )}
      </div>

      {mounted && isMobile && (
        <button
          type="button"
          className="quality-toggle"
          onClick={() => {
            setLiveEffects(!liveEffects);
            if (!liveEffects) setMotionOn(true);
          }}
          aria-pressed={liveEffects}
        >
          {liveEffects ? "Disable live effects" : "Enable live effects"}
        </button>
      )}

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
