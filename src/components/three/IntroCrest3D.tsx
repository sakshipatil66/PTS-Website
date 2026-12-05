import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const SOFTWARE_GL_REGEX = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i;

function detectWebGLSupport(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const probeCanvas = document.createElement("canvas");
    const gl =
      (probeCanvas.getContext("webgl2") as WebGL2RenderingContext | null) ||
      (probeCanvas.getContext("webgl") as WebGLRenderingContext | null);
    if (!gl) {
      return { supported: false, isSoftwareGl: false };
    }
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
 * Corporate 3D Architectural Emblem Stage for EntranceSplash:
 * Renders a brushed-titanium octagonal medallion, beveled obsidian glass core,
 * precision dual gyroscopic cyan rings, and subtle orbital stardust particles.
 */
export default function IntroCrest3D({
  className = "",
}: {
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setWebglReady(false);
      return;
    }

    const { supported, isSoftwareGl } = detectWebGLSupport();
    if (!supported || isSoftwareGl) {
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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.pointerEvents = "none";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.18, 6.2);
    camera.lookAt(0, 0, 0);

    let envTarget: THREE.WebGLRenderTarget | null = null;
    if (!isSoftwareGl) {
      try {
        const pmrem = new THREE.PMREMGenerator(renderer);
        const roomEnv = new RoomEnvironment();
        envTarget = pmrem.fromScene(roomEnv, 0.04);
        scene.environment = envTarget.texture;
        roomEnv.dispose();
        pmrem.dispose();
      } catch {
        envTarget = null;
      }
    }

    // Studio & rim lighting
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x050e1c, 1.4);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4.5, 6.5, 5.2);
    scene.add(keyLight);

    const cyanRim = new THREE.DirectionalLight(0x00d9ff, 2.8);
    cyanRim.position.set(-4.8, 2.4, -3.5);
    scene.add(cyanRim);

    const cobaltFill = new THREE.PointLight(0x3478f6, 3.6, 12, 1.4);
    cobaltFill.position.set(2.8, -2.2, 2.8);
    scene.add(cobaltFill);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const emblemGroup = new THREE.Group();
    scene.add(emblemGroup);

    // 1. Brushed titanium architectural octagonal bezel
    const outerRingGeo = new THREE.TorusGeometry(1.52, 0.058, 12, 8);
    const outerRingMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.88,
      roughness: 0.22,
    });
    const outerBezel = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerBezel.rotation.z = Math.PI / 8;
    emblemGroup.add(outerBezel);
    geometries.push(outerRingGeo);
    materials.push(outerRingMat);

    // 2. Recessed obsidian glass disc behind the PTS logo mark
    const discGeo = new THREE.CylinderGeometry(1.26, 1.26, 0.14, 8);
    const discMat = new THREE.MeshStandardMaterial({
      color: 0x071525,
      metalness: 0.65,
      roughness: 0.24,
      emissive: 0x041224,
      emissiveIntensity: 0.6,
    });
    const coreDisc = new THREE.Mesh(discGeo, discMat);
    coreDisc.rotation.x = Math.PI / 2;
    coreDisc.rotation.y = Math.PI / 8;
    emblemGroup.add(coreDisc);
    geometries.push(discGeo);
    materials.push(discMat);

    // 3. Electric cyan precision inner circuit ring
    const cyanInnerGeo = new THREE.TorusGeometry(1.3, 0.018, 10, 64);
    const cyanInnerMat = new THREE.MeshStandardMaterial({
      color: 0x35e6ff,
      emissive: 0x00d9ff,
      emissiveIntensity: 1.45,
      metalness: 0.4,
      roughness: 0.2,
    });
    const cyanInner = new THREE.Mesh(cyanInnerGeo, cyanInnerMat);
    cyanInner.position.z = 0.09;
    emblemGroup.add(cyanInner);
    geometries.push(cyanInnerGeo);
    materials.push(cyanInnerMat);

    // 4. Dual architectural gyroscopic orbit rings
    const orbit1Geo = new THREE.TorusGeometry(1.92, 0.014, 10, 96);
    const orbit1Mat = new THREE.MeshStandardMaterial({
      color: 0x00d9ff,
      emissive: 0x00a8cc,
      emissiveIntensity: 0.9,
      metalness: 0.5,
      roughness: 0.25,
      transparent: true,
      opacity: 0.72,
    });
    const orbit1 = new THREE.Mesh(orbit1Geo, orbit1Mat);
    orbit1.rotation.set(Math.PI * 0.34, Math.PI * 0.18, 0);
    emblemGroup.add(orbit1);
    geometries.push(orbit1Geo);
    materials.push(orbit1Mat);

    const orbit2Geo = new THREE.TorusGeometry(2.14, 0.012, 10, 96);
    const orbit2Mat = new THREE.MeshStandardMaterial({
      color: 0x3478f6,
      emissive: 0x3478f6,
      emissiveIntensity: 0.75,
      metalness: 0.6,
      roughness: 0.3,
      transparent: true,
      opacity: 0.55,
    });
    const orbit2 = new THREE.Mesh(orbit2Geo, orbit2Mat);
    orbit2.rotation.set(-Math.PI * 0.28, -Math.PI * 0.24, 0);
    emblemGroup.add(orbit2);
    geometries.push(orbit2Geo);
    materials.push(orbit2Mat);

    // 5. Subtle orbital stardust field
    const particleCount = isSoftwareGl ? 64 : 140;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + (i % 5) * 0.37;
      const radius = 1.65 + ((i * 19) % 23) * 0.06;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.85;
      positions[i * 3 + 2] = (((i * 13) % 11) - 5) * 0.16;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x35e6ff,
      size: isSoftwareGl ? 0.045 : 0.036,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const stardust = new THREE.Points(particleGeo, particleMat);
    scene.add(stardust);
    geometries.push(particleGeo);
    materials.push(particleMat);

    let disposed = false;
    let pendingFrameId: number | null = null;
    let pendingTimeoutId: number | null = null;
    let resizeRafId: number | null = null;
    const startMs = performance.now();

    const syncAfterDraw = (cb: () => void) => {
      const glCtx = renderer.getContext();
      const isWebGL2 =
        typeof WebGL2RenderingContext !== "undefined" &&
        glCtx instanceof WebGL2RenderingContext;
      if (isWebGL2 && typeof glCtx.fenceSync === "function") {
        const fence = glCtx.fenceSync(glCtx.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (fence) {
          glCtx.flush();
          const poll = () => {
            if (disposed) {
              glCtx.deleteSync(fence);
              return;
            }
            const status = glCtx.clientWaitSync(fence, 0, 0);
            if (status === glCtx.TIMEOUT_EXPIRED) {
              pendingTimeoutId = window.setTimeout(poll, 24);
            } else {
              glCtx.deleteSync(fence);
              pendingTimeoutId = window.setTimeout(cb, 42);
            }
          };
          pendingTimeoutId = window.setTimeout(poll, 24);
          return;
        }
      }
      pendingTimeoutId = window.setTimeout(cb, 65);
    };

    const tick = () => {
      pendingFrameId = null;
      pendingTimeoutId = null;
      if (disposed) return;

      const t = (performance.now() - startMs) / 1000;
      const revealProgress = Math.min(1, t / 0.85);
      const easedReveal = 1 - Math.pow(1 - revealProgress, 3);

      const scale = 0.76 + 0.24 * easedReveal;
      emblemGroup.scale.setScalar(scale);
      emblemGroup.rotation.y = (1 - easedReveal) * -0.8 + Math.sin(t * 1.15) * 0.14;
      emblemGroup.rotation.x = (1 - easedReveal) * 0.35 + Math.cos(t * 0.9) * 0.08;

      outerBezel.rotation.z = Math.PI / 8 + t * 0.16;
      orbit1.rotation.z = t * 0.55;
      orbit2.rotation.z = -t * 0.42;
      stardust.rotation.z = t * 0.18;
      stardust.rotation.y = Math.sin(t * 0.45) * 0.15;

      try {
        renderer.render(scene, camera);
      } catch {
        setWebglReady(false);
        return;
      }

      if (!isSoftwareGl && !disposed) {
        pendingFrameId = requestAnimationFrame(tick);
      } else if (isSoftwareGl && !disposed) {
        syncAfterDraw(tick);
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);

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
      ro.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      if (envTarget) envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglReady) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none flex items-center justify-center ${className || "relative"}`}
      >
        <div className="pts-intro-orbital-fallback relative flex h-[196px] w-[196px] items-center justify-center sm:h-[236px] sm:w-[236px]">
          <svg
            viewBox="0 0 260 260"
            className="pts-orbit-slow h-full w-full opacity-90"
            fill="none"
          >
            <polygon
              points="130,14 212,48 246,130 212,212 130,246 48,212 14,130 48,48"
              stroke="#C5CDD6"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
            <circle
              cx="130"
              cy="130"
              r="102"
              stroke="#00D9FF"
              strokeWidth="1.35"
              strokeOpacity="0.65"
              strokeDasharray="18 10 4 10"
            />
          </svg>
          <svg
            viewBox="0 0 260 260"
            className="pts-orbit-reverse absolute inset-0 h-full w-full opacity-85"
            fill="none"
          >
            <circle
              cx="130"
              cy="130"
              r="82"
              stroke="#35E6FF"
              strokeWidth="1.2"
              strokeOpacity="0.7"
              strokeDasharray="42 22"
            />
            <circle cx="212" cy="130" r="2.5" fill="#35E6FF" />
            <circle cx="48" cy="130" r="2" fill="#00D9FF" />
          </svg>
          <div className="absolute inset-6 rounded-full border border-[#00D9FF]/25 bg-[radial-gradient(circle,rgba(0,217,255,0.14)_0%,rgba(7,17,31,0.75)_64%,transparent_76%)]" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
