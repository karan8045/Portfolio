"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { SignalText } from "./SignalText";
import type { PerspectiveItem } from "@/config/portfolio.config";

interface SignalExplorerProps {
  items: [PerspectiveItem, PerspectiveItem, PerspectiveItem];
  eyebrow: string;
  ariaLabel: string;
  variant?: "about" | "impact";
  initialIndex?: number;
}

export function SignalExplorer({
  items,
  eyebrow,
  ariaLabel,
  variant = "about",
  initialIndex = 0,
}: SignalExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const targetIndexRef = useRef(initialIndex);
  const pulseRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smallViewport = window.matchMedia("(max-width: 700px)");

    let isVisible = false;
    let isMounted = true;
    let cleanupWebGL: (() => void) | undefined;
    let requestFrame: (() => void) | undefined;
    let failed = false;

    const shouldRun = () =>
      isVisible &&
      !failed &&
      !reducedMotion.matches &&
      !smallViewport.matches &&
      document.documentElement.dataset.motion !== "off";

    const syncWebGL = () => {
      if (!shouldRun()) {
        requestFrame?.();
        return;
      }
      if (cleanupWebGL) {
        requestFrame?.();
        return;
      }

      try {
        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 20);
        camera.position.set(0, 0, 4.4);

        const count = 2400;
        const posStructure = new Float32Array(count * 3);
        const posRipples = new Float32Array(count * 3);
        const posSphere = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
          const u = (i % 60) / 59;
          const v = Math.floor(i / 60) / 39;

          // Shape 1: Undulating wave grid (Build / Structure)
          posStructure.set(
            [(u - 0.5) * 3, (v - 0.5) * 2.8, 0.12 * Math.sin(18 * u)],
            i * 3
          );

          // Shape 2: Concentric radial ripples (Teach / Ripples)
          const angle = u * Math.PI * 2;
          const radius = 0.2 + 1.5 * v;
          posRipples.set(
            [
              Math.cos(angle) * radius,
              Math.sin(angle) * radius,
              0.2 * Math.sin(8 * radius),
            ],
            i * 3
          );

          // Shape 3: Fibonacci golden-angle sphere (Connect / Sphere)
          const y = 1 - (2 * i) / (count - 1);
          const phi = 2.399963 * i;
          const r = Math.sqrt(Math.max(0, 1 - y * y));
          posSphere.set(
            [Math.cos(phi) * r * 1.6, 1.6 * y, Math.sin(phi) * r * 1.6],
            i * 3
          );
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute(
          "position",
          new THREE.BufferAttribute(posStructure, 3)
        );
        geometry.setAttribute("aTeach", new THREE.BufferAttribute(posRipples, 3));
        geometry.setAttribute("aConnect", new THREE.BufferAttribute(posSphere, 3));

        const uniforms = {
          uTime: { value: 0 },
          uWeights: {
            value: new THREE.Vector3(
              targetIndexRef.current === 0 ? 1 : 0,
              targetIndexRef.current === 1 ? 1 : 0,
              targetIndexRef.current === 2 ? 1 : 0
            ),
          },
          uPointer: { value: new THREE.Vector2(4, 4) },
          uPulse: { value: 0 },
        };

        const material = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms,
          vertexShader: `
            attribute vec3 aTeach;
            attribute vec3 aConnect;
            uniform vec3 uWeights;
            uniform float uTime;
            uniform float uPulse;
            uniform vec2 uPointer;
            varying float vGlow;

            void main() {
              vec3 p = position * uWeights.x + aTeach * uWeights.y + aConnect * uWeights.z;
              float d = distance(p.xy, uPointer);
              float wave = sin(length(p.xy) * 9.0 - uTime * 2.5);
              p.z += wave * (0.06 + 0.2 * uWeights.y);
              p.xy += normalize(p.xy + vec2(0.001)) * sin(d * 7.0 - uTime * 4.0) * exp(-d * 1.5) * 0.16;
              p *= 1.0 + uPulse * 0.08;
              vGlow = 0.45 + 0.4 * exp(-d * 2.0) + 0.15 * wave;
              vec4 mv = modelViewMatrix * vec4(p, 1.0);
              gl_Position = projectionMatrix * mv;
              gl_PointSize = clamp(13.0 / -mv.z, 1.0, 4.0);
            }
          `,
          fragmentShader: `
            varying float vGlow;
            void main() {
              float d = length(gl_PointCoord - 0.5);
              if (d > 0.5) discard;
              vec3 col = mix(vec3(0.68, 0.65, 0.59), vec3(1.0, 0.48, 0.22), smoothstep(0.45, 0.9, vGlow));
              gl_FragColor = vec4(col, (1.0 - smoothstep(0.1, 0.5, d)) * 0.85);
            }
          `,
        });

        const points = new THREE.Points(geometry, material);
        scene.add(points);
        container.appendChild(renderer.domElement);
        container.dataset.live = "true";

        const targetVec = new THREE.Vector3();
        let raf = 0;
        let lastRender = 0;

        const resize = () => {
          if (!container.clientWidth || !container.clientHeight) return;
          camera.aspect = container.clientWidth / container.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(container.clientWidth, container.clientHeight);
        };

        const ro = new ResizeObserver(resize);
        ro.observe(container);
        resize();

        const loop = (time: number) => {
          raf = 0;
          if (!isMounted || !shouldRun() || document.hidden || failed) return;

          if (time - lastRender > 32) {
            uniforms.uTime.value = time * 0.001;
            uniforms.uWeights.value.lerp(
              targetVec.set(
                targetIndexRef.current === 0 ? 1 : 0,
                targetIndexRef.current === 1 ? 1 : 0,
                targetIndexRef.current === 2 ? 1 : 0
              ),
              0.065
            );
            uniforms.uPulse.value +=
              (pulseRef.current - uniforms.uPulse.value) * 0.13;
            pulseRef.current *= 0.93;
            points.rotation.y = 0.18 * Math.sin(time * 0.00015);
            renderer.render(scene, camera);
            lastRender = time;
          }
          raf = requestAnimationFrame(loop);
        };

        requestFrame = () => {
          if (!shouldRun() || document.hidden || failed) {
            cancelAnimationFrame(raf);
            raf = 0;
          } else if (!raf) {
            raf = requestAnimationFrame(loop);
          }
        };

        const onPointerMove = (e: PointerEvent) => {
          const rect = container.getBoundingClientRect();
          uniforms.uPointer.value.set(
            ((e.clientX - rect.left) / rect.width) * 4 - 2,
            2 - ((e.clientY - rect.top) / rect.height) * 4
          );
        };

        const onPointerLeave = () => {
          uniforms.uPointer.value.set(4, 4);
        };

        const onError = () => {
          failed = true;
          cancelAnimationFrame(raf);
          renderer.domElement.style.visibility = "hidden";
          delete container.dataset.live;
        };

        const onVisibility = () => requestFrame?.();

        renderer.debug.onShaderError = onError;
        renderer.domElement.addEventListener("webglcontextlost", onError);
        container.addEventListener("pointermove", onPointerMove);
        container.addEventListener("pointerleave", onPointerLeave);
        document.addEventListener("visibilitychange", onVisibility);

        cleanupWebGL = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          container.removeEventListener("pointermove", onPointerMove);
          container.removeEventListener("pointerleave", onPointerLeave);
          document.removeEventListener("visibilitychange", onVisibility);
          renderer.domElement.removeEventListener("webglcontextlost", onError);
          geometry.dispose();
          material.dispose();
          renderer.dispose();
          renderer.domElement.remove();
          delete container.dataset.live;
        };

        requestFrame();
      } catch {
        failed = true;
        cleanupWebGL?.();
        cleanupWebGL = undefined;
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      syncWebGL();
    });
    io.observe(container);

    const mo = new MutationObserver(syncWebGL);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    reducedMotion.addEventListener("change", syncWebGL);
    smallViewport.addEventListener("change", syncWebGL);

    return () => {
      isMounted = false;
      cleanupWebGL?.();
      io.disconnect();
      mo.disconnect();
      reducedMotion.removeEventListener("change", syncWebGL);
      smallViewport.removeEventListener("change", syncWebGL);
    };
  }, []);

  const current = items[activeIndex];

  return (
    <div
      className={`signal-explorer ${
        variant === "impact" ? "signal-impact" : "signal-about"
      }`}
    >
      <div className="signal-topline">
        <span className="eyebrow">{eyebrow}</span>
        <span aria-hidden="true">0{activeIndex + 1} / 03</span>
      </div>

      <div className="signal-visual" ref={containerRef} aria-hidden="true">
        <div className={`signal-fallback shape-${current.shape}`}>
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <span className="signal-center-label">
          <SignalText>{current.shape.toUpperCase()}</SignalText>
        </span>
      </div>

      <div className="signal-options" role="group" aria-label={ariaLabel}>
        {items.map((item, idx) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={activeIndex === idx}
            onClick={() => {
              targetIndexRef.current = idx;
              pulseRef.current = 1;
              setActiveIndex(idx);
            }}
          >
            {item.name}
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      <div className="signal-story" aria-live="polite">
        <h3>{current.title}</h3>
        <p>{current.copy}</p>
        <a className="text-link" href={current.href}>
          {current.linkLabel} ↗
        </a>
      </div>

      <p className="signal-hint">Choose a perspective.</p>
    </div>
  );
}
