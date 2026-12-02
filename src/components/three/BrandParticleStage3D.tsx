import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type ParticleFormation = "constellation" | "pts" | "wave";

interface BrandParticleStage3DProps {
  formation?: ParticleFormation;
  className?: string;
  compact?: boolean;
}

const SOFTWARE_GL_REGEX = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i;

function detectWebGLSupport(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const probeCanvas = document.createElement("canvas");
    const gl =
      (probeCanvas.getContext("webgl2") as WebGL2RenderingContext | null) ||
      (probeCanvas.getContext("webgl") as WebGLRenderingContext | null);
    if (!gl) return { supported: false, isSoftwareGl: false };
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererStr = String(gl.getParameter(param) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return {
      supported: true,
      isSoftwareGl: SOFTWARE_GL_REGEX.test(rendererStr),
    };
  } catch {
    return { supported: false, isSoftwareGl: false };
  }
}

/**
 * Sample 2D canvas-drawn "PTS" typography coordinates into normalized 3D space.
 */
function samplePtsTextCoordinates(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  const c = document.createElement("canvas");
  c.width = 360;
  c.height = 140;
  const ctx = c.getContext("2d");
  const hits: Array<[number, number]> = [];

  if (ctx) {
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 108px Sora, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("PTS", c.width / 2, c.height / 2 + 4);

    const img = ctx.getImageData(0, 0, c.width, c.height).data;
    for (let y = 0; y < c.height; y += 3) {
      for (let x = 0; x < c.width; x += 3) {
        const idx = (y * c.width + x) * 4;
        if (img[idx] > 128) {
          hits.push([x, y]);
        }
      }
    }
  }

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    if (hits.length > 0 && i < Math.floor(count * 0.85)) {
      const sample = hits[(i * 17) % hits.length];
      out[i3] = ((sample[0] / c.width) - 0.5) * 4.8;
      out[i3 + 1] = -((sample[1] / c.height) - 0.5) * 2.1;
      out[i3 + 2] = (((i * 23) % 19) / 19 - 0.5) * 0.36;
    } else {
      // Halo orbital particles framing PTS
      const a = (i / count) * Math.PI * 2;
      const r = 2.65 + (i % 5) * 0.14;
      out[i3] = Math.cos(a) * r;
      out[i3 + 1] = Math.sin(a) * 1.15;
      out[i3 + 2] = Math.sin(a * 2) * 0.45;
    }
  }
  return out;
}

/**
 * Cinematic Particle Typography & Atmospheric GLSL Backdrop Stage:
 * Morphs GPU particle clouds cleanly between orbital constellation, "PTS" architectural crest,
 * and harmonic wave surface with waypoint camera interpolation.
 */
export default function BrandParticleStage3D({
  formation = "pts",
  className = "",
  compact = false,
}: BrandParticleStage3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const formationRef = useRef<ParticleFormation>(formation);
  const [webglReady, setWebglReady] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    formationRef.current = formation;
  }, [formation]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) return;

    const container = containerRef.current;
    if (!container) return;

    const { supported, isSoftwareGl } = detectWebGLSupport();
    if (!supported) {
      setWebglReady(false);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: isSoftwareGl ? "default" : "high-performance",
        alpha: true,
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    );
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x040a13, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.pointerEvents = "none";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.1, 5.4);

    const count = isSoftwareGl ? 380 : isMobile ? 540 : 1080;
    const positions = new Float32Array(count * 3);
    const constellationTarget = new Float32Array(count * 3);
    const ptsTarget = samplePtsTextCoordinates(count);
    const waveTarget = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const cCyan = new THREE.Color(0x35e6ff);
    const cBlue = new THREE.Color(0x3478f6);
    const cIvory = new THREE.Color(0xe2e8f0);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.65 + ((i * 7) % 13) * 0.09;

      constellationTarget[i3] = radius * Math.sin(phi) * Math.cos(theta);
      constellationTarget[i3 + 1] = radius * Math.cos(phi) * 0.72;
      constellationTarget[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      const cols = 36;
      const col = i % cols;
      const row = Math.floor(i / cols);
      const rows = Math.max(1, Math.ceil(count / cols));
      const nx = (col / (cols - 1) - 0.5) * 5.4;
      const nz = (row / Math.max(1, rows - 1) - 0.5) * 3.0;
      waveTarget[i3] = nx;
      waveTarget[i3 + 1] = Math.sin(nx * 1.1) * 0.48 + Math.cos(nz * 1.6) * 0.3;
      waveTarget[i3 + 2] = nz;

      const startArr =
        formation === "constellation"
          ? constellationTarget
          : formation === "wave"
          ? waveTarget
          : ptsTarget;
      positions[i3] = startArr[i3];
      positions[i3 + 1] = startArr[i3 + 1];
      positions[i3 + 2] = startArr[i3 + 2];

      const mix = i % 5 === 0 ? cIvory : i % 3 === 0 ? cBlue : cCyan;
      colors[i3] = mix.r;
      colors[i3 + 1] = mix.g;
      colors[i3 + 2] = mix.b;
      sizes[i] = 1.6 + (i % 4) * 0.65;
    }

    const geometry = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    geometry.setAttribute("position", posAttr);
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const shaderMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      vertexShader: `
        attribute float aSize;
        attribute vec3 color;
        varying vec3 vColor;
        uniform float uTime;
        uniform float uPixelRatio;
        void main() {
          vColor = color;
          vec3 pos = position;
          pos.y += sin(uTime * 1.3 + pos.x * 1.8) * 0.03;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * uPixelRatio * (16.0 / max(1.0, -mvPosition.z));
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.08, dist);
          gl_FragColor = vec4(vColor, alpha * 0.86);
        }
      `,
    });

    const points = new THREE.Points(geometry, shaderMat);
    scene.add(points);

    // Subtle atmospheric orbital ring
    const ringGeo = new THREE.TorusGeometry(2.75, 0.014, 8, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00d9ff,
      transparent: true,
      opacity: 0.25,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI / 2.35;
    scene.add(orbitalRing);

    let disposed = false;
    let isInViewport = true;
    let pendingFrameId: number | null = null;
    let pendingTimeoutId: number | null = null;
    let resizeRafId: number | null = null;
    let pointerX = 0;
    let pointerY = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isInViewport) return;
      pointerX = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
      pointerY = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const syncAfterDraw = (cb: () => void) => {
      const rawGl = renderer.getContext();
      if ("fenceSync" in rawGl && typeof rawGl.fenceSync === "function") {
        const gl2 = rawGl as WebGL2RenderingContext;
        const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (sync) {
          gl2.flush();
          const poll = () => {
            if (disposed) {
              gl2.deleteSync(sync);
              return;
            }
            if (gl2.getSyncParameter(sync, gl2.SYNC_STATUS) === gl2.UNSIGNALED) {
              pendingTimeoutId = window.setTimeout(poll, 8);
            } else {
              gl2.deleteSync(sync);
              pendingTimeoutId = window.setTimeout(cb, 75);
            }
          };
          pendingTimeoutId = window.setTimeout(poll, 8);
          return;
        }
      }
      pendingTimeoutId = window.setTimeout(cb, 75);
    };

    const tick = () => {
      pendingFrameId = null;
      pendingTimeoutId = null;
      if (disposed || !isInViewport) return;

      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;
      shaderMat.uniforms.uTime.value = elapsed;

      const active = formationRef.current;
      const targetArr =
        active === "constellation"
          ? constellationTarget
          : active === "wave"
          ? waveTarget
          : ptsTarget;

      const dampFactor = 1 - Math.exp(-4.5 * dt);
      for (let i = 0; i < count * 3; i++) {
        positions[i] += (targetArr[i] - positions[i]) * dampFactor;
      }
      posAttr.needsUpdate = true;

      // Waypoint camera choreography by formation
      const targetCamX =
        (active === "constellation" ? 0.55 : active === "wave" ? -0.45 : 0) +
        pointerX * 0.25;
      const targetCamY =
        (active === "wave" ? 0.85 : 0.12) - pointerY * 0.18;
      const targetCamZ = active === "pts" ? 5.1 : 5.6;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.5, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 3.5, dt);
      camera.lookAt(0, 0, 0);

      points.rotation.y =
        active === "pts"
          ? Math.sin(elapsed * 0.4) * 0.12
          : points.rotation.y + dt * 0.14;
      orbitalRing.rotation.z += dt * 0.18;

      try {
        renderer.render(scene, camera);
      } catch {
        setWebglReady(false);
        return;
      }

      if (!isSoftwareGl && !disposed && isInViewport) {
        pendingFrameId = requestAnimationFrame(tick);
      } else if (isSoftwareGl && !disposed && isInViewport) {
        syncAfterDraw(tick);
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    const handleContextRestored = () => {
      setWebglReady(true);
      if (pendingFrameId === null && !disposed && isInViewport) {
        pendingFrameId = requestAnimationFrame(tick);
      }
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", handleContextRestored);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isInViewport = visible;
        if (visible && !disposed && pendingFrameId === null && pendingTimeoutId === null) {
          lastTime = performance.now();
          pendingFrameId = requestAnimationFrame(tick);
        } else if (!visible && pendingFrameId !== null) {
          cancelAnimationFrame(pendingFrameId);
          pendingFrameId = null;
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const nw = Math.max(1, Math.round(entry.contentRect.width));
      const nh = Math.max(1, Math.round(entry.contentRect.height));
      if (nw < 2 || nh < 2) return;
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        if (disposed) return;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh, false);
      });
    });
    ro.observe(container);

    pendingFrameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      if (pendingFrameId !== null) cancelAnimationFrame(pendingFrameId);
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      if (pendingTimeoutId !== null) window.clearTimeout(pendingTimeoutId);
      window.removeEventListener("pointermove", handlePointerMove);
      visibilityObserver.disconnect();
      ro.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", handleContextRestored);
      geometry.dispose();
      shaderMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [formation]);

  if (reducedMotion || !webglReady) {
    return (
      <div
        className={`relative flex w-full items-center justify-center rounded-2xl border border-[#14283D] bg-[#040A13] ${
          compact ? "min-h-[220px]" : "min-h-[280px]"
        } ${className}`}
        aria-label="PTS Architectural Particle Identity Stage"
      >
        <div className="text-center">
          <p className="font-display text-5xl font-extrabold tracking-[0.22em] text-[#35E6FF]">
            PTS
          </p>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
            Pawar Technology Services · Pune
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D PTS Particle Typography Canvas"
      className={`relative w-full overflow-hidden ${
        compact ? "min-h-[220px]" : "min-h-[280px]"
      } ${className}`}
    />
  );
}
