"use client";

import { useEffect, useRef } from "react";
import { sceneKeyframes } from "@/lib/scene-keyframes";
// Type-only — erased at build, so three.js stays out of the initial bundle.
import type * as ThreeTypes from "three";

type SceneProps = {
  className?: string;
  /** Accent used for the rim light and the orbiting ring. */
  accent?: string;
};

/** Frame-rate independent damping — the same easing regardless of fps. */
function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

/**
 * 3D simplex noise plus the displacement that drives the morphing surface.
 * Injected into MeshPhysicalMaterial's vertex shader so the deformation runs on
 * the GPU. Normals are rebuilt from two neighbouring samples — without that the
 * lighting stays flat and the movement is invisible.
 */
const NOISE_GLSL = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  uniform float uFreq;

  vec4 permute(vec4 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
  vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + 1.0 * C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
               i.z + vec4(0.0, i1.z, i2.z, 1.0))
             + i.y + vec4(0.0, i1.y, i2.y, 1.0))
             + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0/7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  // Two octaves: a slow swell with a finer ripple travelling across it.
  float surface(vec3 p){
    float a = snoise(p * uFreq + vec3(0.0, uTime * 0.35, 0.0));
    float b = snoise(p * uFreq * 2.1 - vec3(uTime * 0.22, 0.0, uTime * 0.16));
    return a * 0.75 + b * 0.25;
  }

  vec3 displace(vec3 p, vec3 n){
    return p + n * (surface(p) * uAmp);
  }
`;

export function Scene3D({
  className = "fixed inset-0 -z-10",
  accent = "#5aa9ff",
}: SceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const disposeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarse || reduce) return;

    let cancelled = false;

    (async () => {
      const THREE = await import("three");

      const mount = mountRef.current;
      if (cancelled || !mount) return;

      /* ----------------------------------------------------- renderer */
      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true, // transparent, so the tube canvas stays visible behind
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.45;
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        35,
        mount.clientWidth / mount.clientHeight,
        0.1,
        100,
      );
      camera.position.set(0, 0, 8.5);

      /* -------------------------------------------- image-based lighting */
      /**
       * A hand-built lighting studio, captured to an environment map.
       *
       * three's stock RoomEnvironment is a uniform grey box — a mirror surface
       * reflecting it just looks grey and matte. Chrome needs contrast: bright
       * strips against near-black, which is what produces the long travelling
       * highlights that make the morph read as expensive metal.
       */
      const buildStudio = () => {
        const env = new THREE.Scene();
        const box = new THREE.BoxGeometry(1, 1, 1);

        const panel = (
          color: number,
          intensity: number,
          scale: [number, number, number],
          pos: [number, number, number],
          rotY = 0,
        ) => {
          const mesh = new THREE.Mesh(
            box,
            new THREE.MeshBasicMaterial({
              // Values above 1 survive because PMREM captures to half-float.
              color: new THREE.Color(color).multiplyScalar(intensity),
              side: THREE.DoubleSide,
            }),
          );
          mesh.scale.set(...scale);
          mesh.position.set(...pos);
          mesh.rotation.y = rotY;
          env.add(mesh);
        };

        // Near-black room so the strips read as highlights, not ambient wash.
        const room = new THREE.Mesh(
          box,
          new THREE.MeshBasicMaterial({ color: 0x060608, side: THREE.BackSide }),
        );
        room.scale.setScalar(34);
        env.add(room);

        panel(0xffffff, 10, [14, 0.5, 9], [0, 9, 0]); // overhead softbox
        panel(0xffffff, 11, [0.5, 16, 3.5], [-10, 0, 1], 0.35); // left strip
        panel(0xbcd8ff, 9, [0.5, 16, 3.5], [10, 0, -1], -0.35); // cool right strip
        panel(0xffd2a1, 6, [7, 0.4, 7], [0, -8, 2]); // warm bounce from below
        panel(new THREE.Color(accent).getHex(), 8, [4, 8, 0.5], [3, 2, -11]); // accent kicker

        return env;
      };

      const pmrem = new THREE.PMREMGenerator(renderer);
      const studio = buildStudio();
      const envRT = pmrem.fromScene(studio, 0.02);
      scene.environment = envRT.texture;

      /* -------------------------------------------------------- lighting */
      const key = new THREE.DirectionalLight(0xffffff, 2.6);
      key.position.set(4, 5, 6);
      scene.add(key);

      const rim = new THREE.DirectionalLight(new THREE.Color(accent), 4);
      rim.position.set(-5, -1, -4);
      scene.add(rim);

      const warm = new THREE.PointLight(0xffd9b0, 18, 30);
      warm.position.set(3, -3, 3);
      scene.add(warm);

      scene.add(new THREE.AmbientLight(0xffffff, 0.2));

      /* ---------------------------------------------------- the object */
      const group = new THREE.Group();
      scene.add(group);

      const uniforms = {
        uTime: { value: 0 },
        uAmp: { value: 0.32 },
        uFreq: { value: 0.85 },
      };

      // Liquid chrome. Polished, iridescent metal that morphs continuously —
      // reflections slide across the surface as it deforms, which is what makes
      // the movement read. Glass or a matte finish would swallow it.
      const chrome = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#e6ecf6"),
        metalness: 1,
        roughness: 0.075,
        envMapIntensity: 2.4,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        iridescence: 1,
        iridescenceIOR: 1.9,
        iridescenceThicknessRange: [100, 620],
      });

      chrome.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = uniforms.uTime;
        shader.uniforms.uAmp = uniforms.uAmp;
        shader.uniforms.uFreq = uniforms.uFreq;

        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", `#include <common>\n${NOISE_GLSL}`)
          .replace(
            "#include <beginnormal_vertex>",
            /* glsl */ `
            #include <beginnormal_vertex>
            // Everything is kept on the sphere of radius R. Sampling the
            // neighbours at unit length instead would put them on a different
            // shell, producing wrong normals and a flat, matte-looking surface.
            float R = length(position);
            vec3 nrm = position / R;
            vec3 dpos = nrm * (R + surface(position) * uAmp);

            vec3 tA = normalize(abs(nrm.y) < 0.99
              ? cross(nrm, vec3(0.0, 1.0, 0.0))
              : cross(nrm, vec3(1.0, 0.0, 0.0)));
            vec3 tB = normalize(cross(nrm, tA));

            float eps = 0.06;
            vec3 pA = normalize(nrm + tA * eps) * R;
            vec3 pB = normalize(nrm + tB * eps) * R;
            vec3 dA = normalize(pA) * (R + surface(pA) * uAmp);
            vec3 dB = normalize(pB) * (R + surface(pB) * uAmp);
            objectNormal = normalize(cross(dB - dpos, dA - dpos));
          `,
          )
          .replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\n  transformed = dpos;",
          );
      };
      // Distinct cache key so this variant isn't shared with a plain material.
      chrome.customProgramCacheKey = () => "liquid-chrome";

      const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 48), chrome);
      group.add(blob);

      // Counter-rotating rings — the luxury-watch detail, and a second motion
      // that contrasts with the organic morph.
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.15, 0.018, 16, 220),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(accent),
          metalness: 1,
          roughness: 0.14,
          envMapIntensity: 2.2,
        }),
      );
      ring.rotation.x = Math.PI * 0.42;
      group.add(ring);

      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(2.6, 0.01, 12, 220),
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          metalness: 1,
          roughness: 0.25,
          envMapIntensity: 1.6,
          transparent: true,
          opacity: 0.55,
        }),
      );
      ring2.rotation.set(Math.PI * 0.62, 0.4, 0);
      group.add(ring2);

      /* ------------------------------------------------------ particles */
      const COUNT = 700;
      const positions = new Float32Array(COUNT * 3);
      const drift = new Float32Array(COUNT);
      for (let i = 0; i < COUNT; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 24;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
        drift[i] = 0.15 + Math.random() * 0.55;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const particles = new THREE.Points(
        particleGeo,
        new THREE.PointsMaterial({
          size: 0.03,
          color: 0xffffff,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          sizeAttenuation: true,
        }),
      );
      scene.add(particles);

      /* -------------------------------------------------- interaction */
      const pointer = { x: 0, y: 0 };
      const smoothed = { x: 0, y: 0 };
      const onPointerMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      /* --------------------------------------- scroll choreography */
      type Anchor = { top: number; kf: (typeof sceneKeyframes)[number] };
      let anchors: Anchor[] = [];
      const measure = () => {
        anchors = sceneKeyframes
          .map((kf) => {
            const el = document.getElementById(kf.id);
            return el ? { top: el.offsetTop, kf } : null;
          })
          .filter((a): a is Anchor => a !== null)
          .sort((a, b) => a.top - b.top);
      };
      measure();

      const target = { x: 0, y: 0, z: 0, scale: 1, rotX: 0, rotY: 0 };
      const readScroll = () => {
        if (anchors.length === 0) return;
        const y = window.scrollY + window.innerHeight * 0.5;

        let i = 0;
        while (i < anchors.length - 1 && y >= anchors[i + 1].top) i++;

        const a = anchors[i];
        const b = anchors[Math.min(i + 1, anchors.length - 1)];
        const span = b.top - a.top;
        const raw = span > 0 ? Math.min(Math.max((y - a.top) / span, 0), 1) : 0;
        const t = raw * raw * (3 - 2 * raw); // smoothstep hand-off

        target.x = a.kf.x + (b.kf.x - a.kf.x) * t;
        target.y = a.kf.y + (b.kf.y - a.kf.y) * t;
        target.z = a.kf.z + (b.kf.z - a.kf.z) * t;
        target.scale = a.kf.scale + (b.kf.scale - a.kf.scale) * t;
        target.rotX = a.kf.rotX + (b.kf.rotX - a.kf.rotX) * t;
        target.rotY = a.kf.rotY + (b.kf.rotY - a.kf.rotY) * t;
      };
      readScroll();

      const onScroll = () => readScroll();
      window.addEventListener("scroll", onScroll, { passive: true });

      const onResize = () => {
        if (!mountRef.current) return;
        const w = mountRef.current.clientWidth;
        const h = mountRef.current.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        measure();
        readScroll();
      };
      window.addEventListener("resize", onResize);

      /* ------------------------------------------------------- loop */
      const clock = new THREE.Clock();
      let frame = 0;

      const tick = () => {
        frame = requestAnimationFrame(tick);
        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.elapsedTime;

        uniforms.uTime.value = t;
        // The surface breathes — it swells and settles instead of churning at
        // one constant rate, which is what keeps it feeling expensive.
        uniforms.uAmp.value = 0.3 + Math.sin(t * 0.42) * 0.11;

        smoothed.x = damp(smoothed.x, pointer.x, 3, dt);
        smoothed.y = damp(smoothed.y, pointer.y, 3, dt);

        group.position.x = damp(group.position.x, target.x + smoothed.x * 0.3, 3, dt);
        group.position.y = damp(
          group.position.y,
          target.y + Math.sin(t * 0.55) * 0.11 - smoothed.y * 0.2,
          3,
          dt,
        );
        group.position.z = damp(group.position.z, target.z, 3, dt);

        const s = damp(group.scale.x, target.scale, 3, dt);
        group.scale.setScalar(s);

        group.rotation.y = damp(group.rotation.y, target.rotY + smoothed.x * 0.32, 2.5, dt);
        group.rotation.x = damp(group.rotation.x, target.rotX + smoothed.y * 0.22, 2.5, dt);
        group.rotation.y += dt * 0.16;

        // The blob tumbles inside the group so reflections keep travelling.
        blob.rotation.y += dt * 0.22;
        blob.rotation.z = Math.sin(t * 0.3) * 0.16;

        ring.rotation.z += dt * 0.5;
        ring.rotation.y = Math.sin(t * 0.35) * 0.35;
        ring2.rotation.z -= dt * 0.32;
        ring2.rotation.x = Math.PI * 0.62 + Math.cos(t * 0.28) * 0.3;

        const pos = particleGeo.attributes.position as ThreeTypes.BufferAttribute;
        for (let i = 0; i < COUNT; i++) {
          let py = pos.getY(i) + drift[i] * dt * 0.35;
          if (py > 7.5) py = -7.5;
          pos.setY(i, py);
        }
        pos.needsUpdate = true;
        particles.rotation.y = smoothed.x * 0.05;

        camera.position.x = damp(camera.position.x, smoothed.x * 0.5, 2, dt);
        camera.position.y = damp(camera.position.y, -smoothed.y * 0.32, 2, dt);
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };
      tick();

      /* ---------------------------------------------------- teardown */
      disposeRef.current = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        blob.geometry.dispose();
        chrome.dispose();
        ring.geometry.dispose();
        (ring.material as ThreeTypes.Material).dispose();
        ring2.geometry.dispose();
        (ring2.material as ThreeTypes.Material).dispose();
        particleGeo.dispose();
        (particles.material as ThreeTypes.Material).dispose();
        envRT.texture.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch((err) => console.error("Scene3D failed to load:", err));

    return () => {
      cancelled = true;
      disposeRef.current?.();
      disposeRef.current = null;
    };
  }, [accent]);

  return <div ref={mountRef} aria-hidden="true" className={className} />;
}

export default Scene3D;
