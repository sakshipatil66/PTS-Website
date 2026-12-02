import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface AssemblyLayerSpec {
  id: string;
  code: string;
  title: string;
  accentHex: number;
  accentCss: string;
}

export const SIX_LAYER_SPECS: AssemblyLayerSpec[] = [
  {
    id: "frontend",
    code: "01 · FRONTEND",
    title: "UI & Client Experience",
    accentHex: 0x00d9ff,
    accentCss: "#00D9FF",
  },
  {
    id: "backend",
    code: "02 · BACKEND",
    title: "Domain APIs & Services",
    accentHex: 0x35e6ff,
    accentCss: "#35E6FF",
  },
  {
    id: "api",
    code: "03 · API MESH",
    title: "Payment & Webhook Gateways",
    accentHex: 0x3478f6,
    accentCss: "#3478F6",
  },
  {
    id: "database",
    code: "04 · DATABASE",
    title: "Data & Transactional Ledger",
    accentHex: 0x38bdf8,
    accentCss: "#38BDF8",
  },
  {
    id: "cloud",
    code: "05 · CLOUD INFRA",
    title: "Containers, CDN & Backups",
    accentHex: 0x818cf8,
    accentCss: "#818CF8",
  },
  {
    id: "security",
    code: "06 · SECURITY",
    title: "RBAC, TLS & Audit Trails",
    accentHex: 0xc7d2de,
    accentCss: "#C7D2DE",
  },
];

interface ProductAssembly3DProps {
  selectedIndex: number;
  onSelectLayer: (index: number) => void;
  explodeFactor: number; // 0 = assembled monolith, 1 = exploded layers
  className?: string;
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

function createLayerPlateTexture(
  code: string,
  title: string,
  accentCss: string
): THREE.CanvasTexture | null {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#07111F";
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = "rgba(0, 217, 255, 0.14)";
    ctx.lineWidth = 2;
    for (let i = 36; i < 490; i += 52) {
      ctx.beginPath();
      ctx.moveTo(i, 24);
      ctx.lineTo(i, 488);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(24, i);
      ctx.lineTo(488, i);
      ctx.stroke();
    }

    ctx.strokeStyle = accentCss;
    ctx.lineWidth = 6;
    ctx.strokeRect(20, 20, 472, 472);

    ctx.fillStyle = accentCss;
    ctx.font = "700 28px monospace";
    ctx.fillText(code, 44, 78);

    ctx.fillStyle = "#F8FAFC";
    ctx.font = "700 30px system-ui, sans-serif";
    ctx.fillText(title.slice(0, 24), 44, 130);

    ctx.strokeStyle = accentCss;
    ctx.lineWidth = 3;
    ctx.strokeRect(44, 176, 424, 276);

    ctx.fillStyle = "rgba(52, 120, 246, 0.2)";
    ctx.fillRect(72, 214, 172, 88);
    ctx.fillRect(268, 214, 172, 88);
    ctx.fillRect(72, 332, 368, 86);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  } catch {
    return null;
  }
}

/**
 * Interactive 6-Layer 3D Object Assembly & Disassembly Stage.
 * Smoothly expands/contracts architectural tiers between unified monolith and exploded layers.
 */
export default function ProductAssembly3D({
  selectedIndex,
  onSelectLayer,
  explodeFactor,
  className = "",
}: ProductAssembly3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selectedRef = useRef(selectedIndex);
  const explodeRef = useRef(explodeFactor);
  const onSelectRef = useRef(onSelectLayer);

  const [webglSupported, setWebglSupported] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    selectedRef.current = selectedIndex;
  }, [selectedIndex]);

  useEffect(() => {
    explodeRef.current = explodeFactor;
  }, [explodeFactor]);

  useEffect(() => {
    onSelectRef.current = onSelectLayer;
  }, [onSelectLayer]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const { supported, isSoftwareGl } = detectWebGLSupport();
    if (!supported) {
      setWebglSupported(false);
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
      setWebglSupported(false);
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
    renderer.toneMappingExposure = 1.2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "pan-y";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    let envTarget: THREE.WebGLRenderTarget | null = null;
    if (!isSoftwareGl) {
      try {
        const pmrem = new THREE.PMREMGenerator(renderer);
        const room = new RoomEnvironment();
        envTarget = pmrem.fromScene(room, 0.04);
        scene.environment = envTarget.texture;
        room.dispose();
        pmrem.dispose();
      } catch {
        envTarget = null;
      }
    }

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(4.9, 3.25, 5.6);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = 0.4;
    controls.maxPolarAngle = Math.PI * 0.46;
    controls.autoRotate = !isSoftwareGl && !prefersReduced;
    controls.autoRotateSpeed = 0.55;

    scene.add(new THREE.HemisphereLight(0xdbe8f5, 0x040a13, 1.35));
    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.25);
    keyLight.position.set(6, 9, 6);
    scene.add(keyLight);
    const cyanRim = new THREE.DirectionalLight(0x00d9ff, 1.9);
    cyanRim.position.set(-6, 3, -5);
    scene.add(cyanRim);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const rig = new THREE.Group();
    scene.add(rig);

    const slabMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b1930,
        metalness: 0.68,
        roughness: 0.28,
      })
    );
    const spineMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc7d2de,
        metalness: 0.85,
        roughness: 0.22,
      })
    );

    const spinePositions = [
      [-1.12, -1.12],
      [1.12, -1.12],
      [-1.12, 1.12],
      [1.12, 1.12],
    ];
    const spineGeo = trackGeo(new THREE.CylinderGeometry(0.025, 0.025, 3.6, 10));
    const spines: THREE.Mesh[] = [];
    spinePositions.forEach(([sx, sz]) => {
      const m = new THREE.Mesh(spineGeo, spineMat);
      m.position.set(sx, 0, sz);
      rig.add(m);
      spines.push(m);
    });

    const layerGroups: THREE.Group[] = [];
    const edgeMats: THREE.LineBasicMaterial[] = [];
    const hitMeshes: THREE.Mesh[] = [];

    SIX_LAYER_SPECS.forEach((spec, idx) => {
      const g = new THREE.Group();
      rig.add(g);
      layerGroups.push(g);

      const slab = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2.36, 0.16, 2.36)),
        slabMat
      );
      g.add(slab);

      const eMat = trackMat(
        new THREE.LineBasicMaterial({
          color: spec.accentHex,
          transparent: true,
          opacity: idx === selectedRef.current ? 1 : 0.42,
        })
      );
      edgeMats.push(eMat);

      const edge = new THREE.LineSegments(
        trackGeo(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.38, 0.17, 2.38))),
        eMat
      );
      g.add(edge);

      const topTex = createLayerPlateTexture(spec.code, spec.title, spec.accentCss);
      if (topTex) {
        textures.push(topTex);
        const topPlate = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(2.22, 2.22)),
          trackMat(
            new THREE.MeshBasicMaterial({
              map: topTex,
              transparent: true,
              opacity: 0.92,
            })
          )
        );
        topPlate.rotation.x = -Math.PI / 2;
        topPlate.position.y = 0.085;
        g.add(topPlate);
      }

      const hit = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2.46, 0.28, 2.46)),
        trackMat(new THREE.MeshBasicMaterial({ visible: false }))
      );
      hit.userData = { index: idx };
      g.add(hit);
      hitMeshes.push(hit);
    });

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const handleDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };
    const handleMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      renderer.domElement.style.cursor = hits.length > 0 ? "pointer" : "grab";
    };
    const handleUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.index as number;
        onSelectRef.current(idx);
      }
    };

    renderer.domElement.addEventListener("pointerdown", handleDown);
    renderer.domElement.addEventListener("pointermove", handleMove);
    renderer.domElement.addEventListener("pointerup", handleUp);

    let disposed = false;
    let isInViewport = true;
    let pendingFrameId: number | null = null;
    let pendingTimeoutId: number | null = null;
    let resizeRafId: number | null = null;
    let lastTime = performance.now();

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
              pendingTimeoutId = window.setTimeout(cb, 85);
            }
          };
          pendingTimeoutId = window.setTimeout(poll, 8);
          return;
        }
      }
      pendingTimeoutId = window.setTimeout(cb, 85);
    };

    const tick = () => {
      pendingFrameId = null;
      pendingTimeoutId = null;
      if (disposed || !isInViewport) return;

      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const active = selectedRef.current;
      const explode = Math.max(0, Math.min(1, explodeRef.current));
      const gap = 0.22 + explode * 0.44;
      const midIndex = (SIX_LAYER_SPECS.length - 1) / 2;

      spines.forEach((sp) => {
        const targetSy = 0.48 + explode * 0.6;
        sp.scale.y = THREE.MathUtils.damp(sp.scale.y, targetSy, 7, dt);
      });

      layerGroups.forEach((g, idx) => {
        const isSel = idx === active;
        const offsetOrder = midIndex - idx; // top = index 0
        const targetY =
          offsetOrder * gap +
          (isSel ? 0.08 : 0);
        g.position.y = THREE.MathUtils.damp(g.position.y, targetY, 7, dt);
        const targetScale = isSel ? 1.06 : 0.97;
        g.scale.x = THREE.MathUtils.damp(g.scale.x, targetScale, 7, dt);
        g.scale.z = THREE.MathUtils.damp(g.scale.z, targetScale, 7, dt);
        edgeMats[idx].opacity = isSel ? 1 : 0.4;
      });

      try {
        controls.update();
        renderer.render(scene, camera);
      } catch {
        setWebglSupported(false);
        return;
      }

      if (!isSoftwareGl && !prefersReduced && !disposed && isInViewport) {
        pendingFrameId = requestAnimationFrame(tick);
      } else if (isSoftwareGl && !prefersReduced && !disposed && isInViewport) {
        syncAfterDraw(tick);
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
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
        if (visible && !disposed && !prefersReduced && pendingFrameId === null) {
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
        try {
          renderer.render(scene, camera);
        } catch {
          setWebglSupported(false);
        }
      });
    });
    ro.observe(container);

    // Initial synchronous draw even under reduced motion
    tick();

    return () => {
      disposed = true;
      if (pendingFrameId !== null) cancelAnimationFrame(pendingFrameId);
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      if (pendingTimeoutId !== null) window.clearTimeout(pendingTimeoutId);
      visibilityObserver.disconnect();
      ro.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener("pointerdown", handleDown);
      renderer.domElement.removeEventListener("pointermove", handleMove);
      renderer.domElement.removeEventListener("pointerup", handleUp);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", handleContextRestored);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglSupported || contextLost) {
    return (
      <div
        className={`flex h-full min-h-[340px] flex-col justify-center gap-2 rounded-xl bg-[#040A13] p-5 ${className}`}
      >
        {SIX_LAYER_SPECS.map((spec, idx) => {
          const active = idx === selectedIndex;
          return (
            <button
              key={spec.id}
              type="button"
              onClick={() => onSelectLayer(idx)}
              style={{
                transform: `translateY(${(idx - 2.5) * explodeFactor * 6}px)`,
              }}
              className={`flex items-center justify-between rounded-lg border px-4 py-2.5 text-left transition-all ${
                active
                  ? "border-[#00D9FF] bg-[#0B1930]"
                  : "border-[#14283D] bg-[#071525]"
              }`}
            >
              <span className="font-mono text-xs font-semibold text-[#00D9FF]">
                {spec.code}
              </span>
              <span className="text-xs font-semibold text-white">{spec.title}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 6-Layer 3D Product Architecture Assembly"
      className={`relative h-full min-h-[340px] w-full ${className}`}
    />
  );
}
