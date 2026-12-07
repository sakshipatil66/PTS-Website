import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type TechArchMode =
  | "enterprise"
  | "cloud"
  | "software"
  | "security"
  | "analytics";

interface ArchitectureLayer {
  id: string;
  code: string;
  title: string;
  metric: string;
  accentHex: number;
  accentCss: string;
}

const MODE_LAYERS: Record<TechArchMode, ArchitectureLayer[]> = {
  enterprise: [
    {
      id: "edge",
      code: "L4 · EXPERIENCE",
      title: "Client Interfaces & Portals",
      metric: "React · TypeScript · WebGL",
      accentHex: 0x00d9ff,
      accentCss: "#00D9FF",
    },
    {
      id: "mesh",
      code: "L3 · ORCHESTRATION",
      title: "CRM · ERP · BIS Logic Mesh",
      metric: "REST · Webhooks · Workers",
      accentHex: 0x35e6ff,
      accentCss: "#35E6FF",
    },
    {
      id: "data",
      code: "L2 · CORE DATA",
      title: "Transactional Ledger & Storage",
      metric: "PostgreSQL · Firestore · Redis",
      accentHex: 0x3478f6,
      accentCss: "#3478F6",
    },
    {
      id: "vault",
      code: "L1 · CLOUD & TRUST",
      title: "Zero-Trust Cloud Infrastructure",
      metric: "AWS · Docker · TLS 1.3",
      accentHex: 0xc7d2de,
      accentCss: "#C7D2DE",
    },
  ],
  cloud: [
    {
      id: "edge",
      code: "CDN · EDGE",
      title: "Global Edge Routing & SSL",
      metric: "CloudFront · Anycast DNS",
      accentHex: 0x00d9ff,
      accentCss: "#00D9FF",
    },
    {
      id: "mesh",
      code: "COMPUTE · K8S",
      title: "Auto-Scaled Container Clusters",
      metric: "ECS · Kubernetes · Terraform",
      accentHex: 0x3478f6,
      accentCss: "#3478F6",
    },
    {
      id: "data",
      code: "MULTI-AZ",
      title: "Replicated Databases & Snapshots",
      metric: "RDS · S3 · Automated DR",
      accentHex: 0x35e6ff,
      accentCss: "#35E6FF",
    },
    {
      id: "vault",
      code: "OBSERVABILITY",
      title: "Telemetry, Logs & Alerting",
      metric: "99.95% Target Availability",
      accentHex: 0xc7d2de,
      accentCss: "#C7D2DE",
    },
  ],
  software: [
    {
      id: "edge",
      code: "UI · SYSTEM",
      title: "Multi-Role Operational Console",
      metric: "Design System · Role Views",
      accentHex: 0x00d9ff,
      accentCss: "#00D9FF",
    },
    {
      id: "mesh",
      code: "DOMAIN · API",
      title: "Modular Services & Workflows",
      metric: "Node · TypeScript · Queues",
      accentHex: 0x35e6ff,
      accentCss: "#35E6FF",
    },
    {
      id: "data",
      code: "SCHEMA · ACID",
      title: "Audit-Ready Data Persistence",
      metric: "Row Security · Indexing",
      accentHex: 0x3478f6,
      accentCss: "#3478F6",
    },
    {
      id: "vault",
      code: "CI/CD · QA",
      title: "Automated Release Verification",
      metric: "Zero-Downtime Deploys",
      accentHex: 0xc7d2de,
      accentCss: "#C7D2DE",
    },
  ],
  security: [
    {
      id: "edge",
      code: "WAF · SHIELD",
      title: "Perimeter Rate Limit & Filtering",
      metric: "OWASP Top 10 Mitigation",
      accentHex: 0x00d9ff,
      accentCss: "#00D9FF",
    },
    {
      id: "mesh",
      code: "RBAC · AUTH",
      title: "Least-Privilege Session Control",
      metric: "MFA · JWT · Scoped Tokens",
      accentHex: 0x35e6ff,
      accentCss: "#35E6FF",
    },
    {
      id: "data",
      code: "AES · 256",
      title: "Encrypted Storage & Key Vaults",
      metric: "At-Rest & In-Transit TLS",
      accentHex: 0x3478f6,
      accentCss: "#3478F6",
    },
    {
      id: "vault",
      code: "AUDIT · VAPT",
      title: "Continuous Audit & Compliance",
      metric: "Immutable Event Trails",
      accentHex: 0xc7d2de,
      accentCss: "#C7D2DE",
    },
  ],
  analytics: [
    {
      id: "edge",
      code: "FUNNEL · KPI",
      title: "Executive Revenue & ROAS Views",
      metric: "Real-Time Attribution",
      accentHex: 0x00d9ff,
      accentCss: "#00D9FF",
    },
    {
      id: "mesh",
      code: "CRM · PIPELINE",
      title: "Lead Scoring & Automation Loops",
      metric: "WhatsApp · Email · CRM Sync",
      accentHex: 0x35e6ff,
      accentCss: "#35E6FF",
    },
    {
      id: "data",
      code: "WAREHOUSE",
      title: "Unified Cohort & Campaign Store",
      metric: "GA4 · Search · Ad Pixels",
      accentHex: 0x3478f6,
      accentCss: "#3478F6",
    },
    {
      id: "vault",
      code: "GOVERNANCE",
      title: "Verified Attribution Integrity",
      metric: "Server-Side Event Tracking",
      accentHex: 0xc7d2de,
      accentCss: "#C7D2DE",
    },
  ],
};

interface TechArchitecture3DProps {
  mode?: TechArchMode;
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

function createTierFaceTexture(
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

    // Architectural blueprint grid
    ctx.strokeStyle = "rgba(53, 230, 255, 0.12)";
    ctx.lineWidth = 2;
    for (let i = 32; i < 512; i += 48) {
      ctx.beginPath();
      ctx.moveTo(i, 20);
      ctx.lineTo(i, 492);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(20, i);
      ctx.lineTo(492, i);
      ctx.stroke();
    }

    ctx.strokeStyle = accentCss;
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 18, 476, 476);

    ctx.fillStyle = accentCss;
    ctx.font = "700 28px monospace";
    ctx.fillText(code, 42, 74);

    ctx.fillStyle = "#F7F9FC";
    ctx.font = "700 30px system-ui, sans-serif";
    ctx.fillText(title.slice(0, 26), 42, 126);

    // Micro node trace
    ctx.strokeStyle = "rgba(0, 217, 255, 0.55)";
    ctx.lineWidth = 4;
    ctx.strokeRect(42, 168, 428, 300);

    ctx.fillStyle = "rgba(52, 120, 246, 0.25)";
    ctx.fillRect(72, 210, 160, 95);
    ctx.fillRect(272, 210, 168, 95);
    ctx.fillRect(72, 338, 368, 95);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  } catch {
    return null;
  }
}

export default function TechArchitecture3D({
  mode = "enterprise",
  className = "",
  compact = false,
}: TechArchitecture3DProps) {
  const layers = MODE_LAYERS[mode];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [webglSupported, setWebglSupported] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  const selectedRef = useRef<number>(selectedIndex);
  useEffect(() => {
    selectedRef.current = selectedIndex;
  }, [selectedIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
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
    const isMobileView = typeof window !== "undefined" && window.innerWidth < 768;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isMobileView ? 1.5 : 2)
    );
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x040a13, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.outline = "none";
    renderer.domElement.style.touchAction = "pan-y";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    let envTarget: THREE.WebGLRenderTarget | null = null;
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

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(4.3, 3.15, 5.1);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = 0.45;
    controls.maxPolarAngle = Math.PI * 0.44;
    controls.autoRotate = !isSoftwareGl && !prefersReducedMotion;
    controls.autoRotateSpeed = 0.65;

    scene.add(new THREE.HemisphereLight(0xc5d0dc, 0x040a13, 1.35));
    const key = new THREE.DirectionalLight(0xf7f9fc, 2.35);
    key.position.set(6, 9, 6);
    scene.add(key);

    const cyanRim = new THREE.DirectionalLight(0x00d9ff, 1.95);
    cyanRim.position.set(-6, 3, -5);
    scene.add(cyanRim);

    const brightCyanRim = new THREE.DirectionalLight(0x35e6ff, 1.5);
    brightCyanRim.position.set(4, -4, 5);
    scene.add(brightCyanRim);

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

    const stackRig = new THREE.Group();
    scene.add(stackRig);

    const metalTrimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc7d2de,
        metalness: 0.88,
        roughness: 0.22,
      })
    );
    const cyanRingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x00d9ff,
        emissive: 0x006680,
        emissiveIntensity: 0.45,
        metalness: 0.85,
        roughness: 0.18,
      })
    );
    const darkSlabMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b1930,
        metalness: 0.62,
        roughness: 0.32,
      })
    );

    // Base foundation grid ring
    const baseRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.25, 0.025, 12, 72)),
      cyanRingMat
    );
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = -1.25;
    stackRig.add(baseRing);

    const verticalSpines = [
      [-1.12, -1.12],
      [1.12, -1.12],
      [-1.12, 1.12],
      [1.12, 1.12],
    ];
    const spineGeo = trackGeo(new THREE.CylinderGeometry(0.026, 0.026, 2.75, 12));
    const spinePulseGeo = trackGeo(new THREE.SphereGeometry(0.052, 10, 10));
    const spinePulseMat = trackMat(new THREE.MeshBasicMaterial({ color: 0x35e6ff }));
    const spinePulses: Array<{ mesh: THREE.Mesh; phase: number }> = [];

    verticalSpines.forEach(([sx, sz], sIdx) => {
      const spine = new THREE.Mesh(spineGeo, metalTrimMat);
      spine.position.set(sx, 0.05, sz);
      stackRig.add(spine);

      const pulse = new THREE.Mesh(spinePulseGeo, spinePulseMat);
      pulse.position.set(sx, -1.0, sz);
      stackRig.add(pulse);
      spinePulses.push({ mesh: pulse, phase: sIdx * 0.25 });
    });

    const tierGroups: THREE.Group[] = [];
    const tierEdgeMats: THREE.LineBasicMaterial[] = [];
    const tierHitMeshes: THREE.Mesh[] = [];
    const baseHeights = [0.98, 0.32, -0.34, -1.0];

    layers.forEach((layer, idx) => {
      const g = new THREE.Group();
      g.position.y = baseHeights[idx];
      stackRig.add(g);
      tierGroups.push(g);

      const slab = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2.35, 0.22, 2.35)),
        darkSlabMat
      );
      g.add(slab);

      const edgeMat = trackMat(
        new THREE.LineBasicMaterial({
          color: layer.accentHex,
          transparent: true,
          opacity: idx === 0 ? 0.95 : 0.45,
        })
      );
      tierEdgeMats.push(edgeMat);

      const edges = new THREE.LineSegments(
        trackGeo(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.37, 0.23, 2.37))),
        edgeMat
      );
      g.add(edges);

      const topTex = createTierFaceTexture(layer.code, layer.title, layer.accentCss);
      if (topTex) {
        textures.push(topTex);
        const topPlate = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(2.2, 2.2)),
          trackMat(
            new THREE.MeshBasicMaterial({
              map: topTex,
              transparent: true,
              opacity: 0.92,
            })
          )
        );
        topPlate.rotation.x = -Math.PI / 2;
        topPlate.position.y = 0.115;
        g.add(topPlate);
      }

      // Corner indicator collars
      const collarMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: layer.accentHex,
          emissive: layer.accentHex,
          emissiveIntensity: 0.7,
          metalness: 0.55,
          roughness: 0.2,
        })
      );
      verticalSpines.forEach(([sx, sz]) => {
        const node = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.11, 0.24, 0.11)),
          collarMat
        );
        node.position.set(sx, 0, sz);
        g.add(node);
      });

      const hitProxy = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2.45, 0.34, 2.45)),
        trackMat(new THREE.MeshBasicMaterial({ visible: false }))
      );
      hitProxy.userData = { tierIndex: idx };
      g.add(hitProxy);
      tierHitMeshes.push(hitProxy);
    });

    // Floating holographic telemetry ring
    const haloRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.05, 0.02, 12, 80)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x35e6ff,
          emissive: 0x3478f6,
          emissiveIntensity: 0.9,
        })
      )
    );
    haloRing.rotation.set(Math.PI / 2.2, 0.22, 0);
    haloRing.position.y = 0.15;
    stackRig.add(haloRing);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(tierHitMeshes, false);
      renderer.domElement.style.cursor = hits.length > 0 ? "pointer" : "grab";
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 6) {
        return;
      }
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(tierHitMeshes, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.tierIndex as number;
        setSelectedIndex(idx);
      }
    };
    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);

    let disposed = false;
    let isInViewport = true;
    let pendingFrameId: number | null = null;
    let pendingTimeoutId: number | null = null;
    let resizeRafId: number | null = null;
    let lastTime = performance.now();
    let elapsedTotal = 0;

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
              pendingTimeoutId = window.setTimeout(poll, 5);
            } else {
              gl2.deleteSync(sync);
              pendingTimeoutId = window.setTimeout(cb, 85);
            }
          };
          pendingTimeoutId = window.setTimeout(poll, 5);
          return;
        }
      }
      pendingTimeoutId = window.setTimeout(cb, 85);
    };

    const tick = () => {
      pendingFrameId = null;
      if (disposed || !isInViewport) return;

      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsedTotal += dt;

      const activeIdx = selectedRef.current;
      tierGroups.forEach((tg, idx) => {
        const isSel = idx === activeIdx;
        const targetY =
          baseHeights[idx] +
          (isSel ? 0.16 : idx < activeIdx ? 0.12 : -0.06) +
          (prefersReducedMotion ? 0 : Math.sin(elapsedTotal * 1.4 + idx) * 0.025);
        tg.position.y = THREE.MathUtils.damp(tg.position.y, targetY, 6, dt);
        const targetScale = isSel ? 1.04 : 0.985;
        tg.scale.x = THREE.MathUtils.damp(tg.scale.x, targetScale, 6, dt);
        tg.scale.z = THREE.MathUtils.damp(tg.scale.z, targetScale, 6, dt);
        tierEdgeMats[idx].opacity = isSel ? 1 : 0.45;
      });

      if (!prefersReducedMotion) {
        haloRing.rotation.z += dt * 0.28;
        spinePulses.forEach((sp) => {
          const cycle = (elapsedTotal * 0.36 + sp.phase) % 1;
          sp.mesh.position.y = -1.15 + cycle * 2.35;
        });
      }

      try {
        controls.update();
        renderer.render(scene, camera);
        setSceneReady(true);
      } catch {
        setWebglSupported(false);
        return;
      }

      if (!isSoftwareGl && !prefersReducedMotion && !disposed && isInViewport) {
        pendingFrameId = requestAnimationFrame(tick);
      } else if (isSoftwareGl && !prefersReducedMotion && !disposed && isInViewport) {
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
    renderer.domElement.addEventListener(
      "webglcontextrestored",
      handleContextRestored
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isInViewport = visible;
        if (visible && !disposed && !prefersReducedMotion && pendingFrameId === null) {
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

    try {
      controls.update();
      renderer.render(scene, camera);
      setSceneReady(true);
    } catch {
      setWebglSupported(false);
    }
    if (!prefersReducedMotion) {
      pendingFrameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      if (pendingFrameId !== null) cancelAnimationFrame(pendingFrameId);
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      if (pendingTimeoutId !== null) window.clearTimeout(pendingTimeoutId);
      visibilityObserver.disconnect();
      ro.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener(
        "webglcontextrestored",
        handleContextRestored
      );
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [layers]);

  const activeLayer = layers[selectedIndex] ?? layers[0];

  if (!webglSupported || contextLost) {
    return (
      <div
        className={`relative flex h-full min-h-[300px] w-full flex-col justify-between overflow-hidden rounded-xl bg-[#040A13] p-5 ${className}`}
      >
        <div className="space-y-2.5">
          {layers.map((layer, idx) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`flex w-full flex-wrap items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-left transition-colors ${
                selectedIndex === idx
                  ? "border-[#00D9FF] bg-[#0B1930]"
                  : "border-[#14283D] bg-[#071525]"
              }`}
            >
              <div>
                <span className="block font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D9FF]">
                  {layer.code}
                </span>
                <span className="block text-sm font-bold text-[#FFFFFF]">
                  {layer.title}
                </span>
              </div>
              <span className="font-mono text-xs text-[#35E6FF]">
                {layer.metric}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${
        compact ? "min-h-[205px] sm:min-h-[225px]" : "min-h-[300px]"
      } ${className}`}
    >
      {!sceneReady && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#040A13]"
        >
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#00D9FF]">
            Loading Architecture Core
          </span>
        </div>
      )}

      <div
        ref={containerRef}
        className={`h-full w-full ${
          compact ? "min-h-[205px] sm:min-h-[225px]" : "min-h-[280px]"
        }`}
        aria-label="Interactive 3D PTS System Architecture Stack"
      />

      {/* Bottom Interactive Layer Selector Bar (No backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute inset-x-2.5 bottom-2 z-20 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
        <div className="pointer-events-auto w-full min-w-0 rounded-lg border border-[#1E3A5F] bg-[#071525]/95 px-2.5 py-1.5 sm:w-auto sm:flex-1">
          <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
            {activeLayer.code}
          </p>
          <p className="truncate text-[11px] font-bold text-[#FFFFFF]">
            {activeLayer.title}
          </p>
        </div>

        <div className="pointer-events-auto flex w-full shrink-0 flex-nowrap items-center justify-between gap-1 rounded-lg border border-[#1E3A5F] bg-[#071525]/95 p-1 sm:w-auto sm:justify-start">
          {layers.map((layer, idx) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`inline-flex min-h-[44px] min-w-[44px] flex-1 items-center justify-center rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap sm:min-h-[28px] sm:min-w-0 sm:flex-none ${
                selectedIndex === idx
                  ? "bg-[#00D9FF] text-[#071525] font-bold"
                  : "text-[#C7D2DE] hover:text-[#35E6FF]"
              }`}
            >
              L{4 - idx}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
