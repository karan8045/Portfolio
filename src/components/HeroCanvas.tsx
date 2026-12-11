"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroCanvasProps {
  imageSrc: string;
  onReady: () => void;
  onFailure: () => void;
}

/**
 * WebGL halftone + warm rim-light portrait renderer.
 * Converts any portrait image into an interactive dot-matrix / scanline shader
 * with pointer-driven luminosity waves and scroll attenuation.
 */
export function HeroCanvas({ imageSrc, onReady, onFailure }: HeroCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let raf = 0;

    try {
      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const uniforms = {
        uTexture: { value: null as THREE.Texture | null },
        uHasTexture: { value: 0 },
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uResolution: { value: new THREE.Vector2(1440, 900) },
        uImageAspect: { value: 0.8 },
        uScroll: { value: 0 },
      };

      const material = new THREE.ShaderMaterial({
        transparent: true,
        uniforms,
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uTexture;
          uniform float uHasTexture;
          uniform float uTime;
          uniform vec2 uPointer;
          uniform vec2 uResolution;
          uniform float uImageAspect;
          uniform float uScroll;
          varying vec2 vUv;

          void main() {
            vec2 uv = vUv;
            float viewAspect = uResolution.x / max(uResolution.y, 1.0);

            // Center portrait framing with subtle pointer parallax
            vec2 centered = uv - 0.5;
            centered -= uPointer * 0.015;
            if (viewAspect > uImageAspect) {
              centered.x *= viewAspect / uImageAspect;
            } else {
              centered.y *= uImageAspect / viewAspect;
            }
            vec2 texUv = centered * 1.18 + 0.5;

            float inBounds = step(0.0, texUv.x) * step(texUv.x, 1.0) * step(0.0, texUv.y) * step(texUv.y, 1.0);
            vec4 sampleCol = texture2D(uTexture, clamp(texUv, 0.0, 1.0));
            float luma = dot(sampleCol.rgb, vec3(0.299, 0.587, 0.114)) * sampleCol.a * inBounds;

            // Diagonal halftone / dot-matrix screen
            vec2 px = gl_FragCoord.xy;
            float angle = 0.62;
            mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
            vec2 grid = rot * (px * 0.22);
            vec2 cell = fract(grid) - 0.5;
            float distToDot = length(cell);

            float pointerDist = length((uv - 0.5) - uPointer * 0.45);
            float pulse = 0.05 * sin(pointerDist * 14.0 - uTime * 2.0) * exp(-pointerDist * 2.5);
            float radius = clamp((luma + pulse) * 0.56, 0.0, 0.5);
            float dotMask = 1.0 - smoothstep(radius - 0.08, radius + 0.05, distToDot);

            // Edge vignette so portrait melts seamlessly into #030303
            float vignette = 1.0 - smoothstep(0.24, 0.52, length(uv - vec2(0.5, 0.46)));

            // Warm stone core + burnt-orange rim light on right/edges
            float edge = smoothstep(0.15, 0.55, luma) * (1.0 - smoothstep(0.55, 0.92, luma));
            float rimBias = smoothstep(0.35, 0.78, uv.x);
            vec3 stone = vec3(0.84, 0.81, 0.76);
            vec3 amber = vec3(1.0, 0.48, 0.20);
            vec3 color = mix(stone, amber, clamp(edge * 1.4 + rimBias * 0.45, 0.0, 1.0));

            float alpha = dotMask * vignette * uHasTexture * (1.0 - smoothstep(0.0, 0.9, uScroll) * 0.75);
            gl_FragColor = vec4(color * (0.75 + luma * 0.45), alpha);
          }
        `,
      });

      const geometry = new THREE.PlaneGeometry(2, 2);
      const quad = new THREE.Mesh(geometry, material);
      scene.add(quad);

      host.appendChild(renderer.domElement);

      const resize = () => {
        const w = host.clientWidth || window.innerWidth;
        const h = host.clientHeight || window.innerHeight;
        renderer.setSize(w, h);
        uniforms.uResolution.value.set(w, h);
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();

      // Load image safely (works with SVG, PNG, WebP, JPG)
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (disposed) return;
        const tex = new THREE.Texture(img);
        tex.needsUpdate = true;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        uniforms.uTexture.value = tex;
        uniforms.uImageAspect.value = img.width / Math.max(img.height, 1);
        uniforms.uHasTexture.value = 1;
        onReady();
      };
      img.onerror = () => {
        if (!disposed) onFailure();
      };
      img.src = imageSrc;

      const onPointerMove = (e: PointerEvent) => {
        uniforms.uPointer.value.set(
          e.clientX / Math.max(window.innerWidth, 1) - 0.5,
          0.5 - e.clientY / Math.max(window.innerHeight, 1)
        );
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      const loop = (t: number) => {
        if (disposed) return;
        uniforms.uTime.value = t * 0.001;
        uniforms.uScroll.value = Math.min(
          window.scrollY / Math.max(window.innerHeight, 1),
          1
        );
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        disposed = true;
        cancelAnimationFrame(raf);
        ro.disconnect();
        window.removeEventListener("pointermove", onPointerMove);
        uniforms.uTexture.value?.dispose();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    } catch {
      onFailure();
    }
  }, [imageSrc, onFailure, onReady]);

  return (
    <div
      ref={hostRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
      }}
    />
  );
}
