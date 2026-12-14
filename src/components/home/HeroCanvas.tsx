"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { Color, Vector2 } from "three";
import { gsap } from "@/lib/gsap";
import { DURATION } from "@/motion.config";

/** Shader tuning (kept here, not in motion.config, because it's GLSL-facing). */
const SHADER = {
  mouseLerp: 0.06,
  maxInk: 0.1,
  dpr: [1, 1.5] as [number, number],
};

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  uniform float uInk;
  uniform vec2 uMouse;
  uniform vec2 uRes;
  uniform vec3 uBg;
  uniform vec3 uFg;

  // Sine-free hash (Dave Hoskins) — no diagonal banding at large coordinates.
  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = uv * vec2(uRes.x / uRes.y, 1.0);
    vec2 flow = vec2(uTime * 0.035, -uTime * 0.025) + vec2(0.0, uScroll * 0.8);
    float n = fbm(p * 1.4 + flow + fbm(p * 2.0 - flow) * 0.6);
    float d = distance(uv * vec2(uRes.x / uRes.y, 1.0), uMouse * vec2(uRes.x / uRes.y, 1.0));
    float glow = smoothstep(0.6, 0.0, d);
    float m = smoothstep(0.5, 1.0, n * 0.6 + glow * 0.5);
    float grain = (hash(floor(uv * uRes) + floor(uTime * 24.0)) - 0.5) * 0.025;
    vec3 col = mix(uBg, uFg, clamp(m * uInk + grain, 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
  }
`;

const readColor = (name: string): Color =>
  new Color(getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#f3f2ee");

/**
 * Uniforms live at module scope: there is only ever one hero canvas, and the render loop mutates them
 * every frame (outside React's data flow).
 */
const uniforms = {
  uTime: { value: 0 },
  uScroll: { value: 0 },
  uInk: { value: SHADER.maxInk },
  uMouse: { value: new Vector2(0.7, 0.6) },
  uRes: { value: new Vector2(1, 1) },
  uBg: { value: new Color("#f3f2ee") },
  uFg: { value: new Color("#2b2b2a") },
};
const mouseTarget = new Vector2(0.7, 0.6);

function NoisePlane() {
  useEffect(() => {
    const syncTheme = (): void => {
      uniforms.uBg.value.copy(readColor("--bg"));
      uniforms.uFg.value.copy(readColor("--fg"));
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const onMove = (e: PointerEvent): void => {
      mouseTarget.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useFrame((state, delta) => {
    uniforms.uTime.value += delta;
    uniforms.uScroll.value = window.scrollY / window.innerHeight;
    uniforms.uMouse.value.lerp(mouseTarget, SHADER.mouseLerp);
    uniforms.uRes.value.set(state.size.width, state.size.height);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
    </mesh>
  );
}

/** Desktop-only hero background. Pauses rendering when the hero leaves the viewport. */
export function HeroCanvas() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0 opacity-0">
      <Canvas
        dpr={SHADER.dpr}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: false, powerPreference: "low-power", alpha: false }}
        onCreated={() => {
          gsap.to(wrap.current, { opacity: 1, duration: DURATION.slow });
        }}
      >
        <NoisePlane />
      </Canvas>
    </div>
  );
}
