import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface HeroShowcase3DProps {
  activeSlide: number;
  className?: string;
}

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
 * Hero right-column 3D technology stage dedicated exclusively to Slides 2, 3, and 4:
 * - Slide 1 (activeSlide === 0): Intentionally renders nothing so Slide 1 displays
 *   its full-bleed cinematic PTS Corporate Building video cleanly unobstructed.
 * - Slide 2 (activeSlide === 1): Enterprise Software (CRM, ERP, Billing).
 * - Slide 3 (activeSlide === 2): Cloud Computing & Connected Ecosystem.
 * - Slide 4 (activeSlide === 3): Digital Infrastructure & Growth Architecture.
 */
export default function HeroShowcase3D({
  activeSlide,
  className = "",
}: HeroShowcase3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeSlideRef = useRef(activeSlide);
  const slideActivatedAtRef = useRef<number>(
    typeof performance !== "undefined" ? performance.now() : 0
  );
  const forceRenderRef = useRef<(() => void) | null>(null);
  const syncLoopRef = useRef<(() => void) | null>(null);

  const [webglSupported, setWebglSupported] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    if (activeSlideRef.current !== activeSlide) {
      activeSlideRef.current = activeSlide;
      slideActivatedAtRef.current = performance.now();
      forceRenderRef.current?.();
      syncLoopRef.current?.();
    }
  }, [activeSlide]);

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
      isSoftwareGl
        ? 1
        : Math.min(window.devicePixelRatio || 1, isMobileView ? 1.5 : 2)
    );
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x040a13, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "pan-y";

    container.appendChild(renderer.domElement);

    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040a13, 0.014);

    let envTarget: THREE.WebGLRenderTarget | null = null;
    if (!isSoftwareGl) {
      try {
        const pmremGenerator = new THREE.PMREMGenerator(renderer);
        const roomEnv = new RoomEnvironment();
        envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
        scene.environment = envTarget.texture;
        roomEnv.dispose();
        pmremGenerator.dispose();
      } catch {
        envTarget = null;
      }
    }

    const camera = new THREE.PerspectiveCamera(37, width / height, 0.1, 80);
    camera.position.set(0.18, 0.58, 8.85);
    camera.lookAt(0.04, 0.08, 0);

    // Calibrated Deep Navy & Electric Cyan Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xdbe8f5, 0x061120, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 2.45);
    keyLight.position.set(7.5, 11.5, 8.2);
    scene.add(keyLight);

    const cyanRimLight = new THREE.DirectionalLight(0x00d9ff, 2.35);
    cyanRimLight.position.set(-7.5, 3.8, -6.0);
    scene.add(cyanRimLight);

    const skyFillLight = new THREE.DirectionalLight(0x3478f6, 1.4);
    skyFillLight.position.set(4.5, -4.5, 5.5);
    scene.add(skyFillLight);

    const plazaUplight = new THREE.PointLight(0x35e6ff, 5.8, 16, 1.35);
    plazaUplight.position.set(0.2, -1.65, 2.35);
    scene.add(plazaUplight);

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
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    const createWindowGridTexture = (): THREE.CanvasTexture => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 1024;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        bgGrad.addColorStop(0, "#0A203B");
        bgGrad.addColorStop(0.55, "#07162A");
        bgGrad.addColorStop(1, "#040E1C");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const cols = 10;
        const rows = 20;
        const cellW = canvas.width / cols;
        const cellH = canvas.height / rows;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = c * cellW + 4;
            const y = r * cellH + 5;
            const w = cellW - 8;
            const h = cellH - 10;
            const seed = ((r * 17 + c * 31) % 19) / 19;
            ctx.fillStyle =
              seed > 0.78
                ? "rgba(53, 230, 255, 0.52)"
                : seed > 0.45
                ? "rgba(52, 120, 246, 0.28)"
                : "rgba(10, 28, 52, 0.72)";
            ctx.fillRect(x, y, w, h);
          }
        }
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      tex.needsUpdate = true;
      return trackTex(tex);
    };

    const createPanelTelemetryTexture = (
      title: string,
      subtitle: string,
      accentHex: string
    ): THREE.CanvasTexture => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 312;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "rgba(7, 20, 38, 0.96)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = "rgba(0, 217, 255, 0.55)";
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

        ctx.fillStyle = accentHex;
        ctx.fillRect(26, 28, 8, 40);

        ctx.font = "700 26px Sora, system-ui, sans-serif";
        ctx.fillStyle = "#F7F9FC";
        ctx.fillText(title, 48, 48);

        ctx.font = "600 16px monospace";
        ctx.fillStyle = "#35E6FF";
        ctx.fillText(subtitle, 48, 72);

        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let x = 28; x <= canvas.width - 28; x += 24) {
          const y = 152 + Math.sin(x * 0.045) * 30 + Math.cos(x * 0.085) * 14;
          if (x === 28) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        const bars = [380, 295, 420];
        bars.forEach((bw, idx) => {
          ctx.fillStyle = "rgba(20, 40, 61, 0.92)";
          ctx.fillRect(28, 214 + idx * 26, canvas.width - 56, 12);
          ctx.fillStyle = idx === 1 ? "#35E6FF" : accentHex;
          ctx.fillRect(28, 214 + idx * 26, bw, 12);
        });
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      tex.needsUpdate = true;
      return trackTex(tex);
    };

    // Shared Materials
    const brushedAluminumMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc7d2de,
        emissive: 0x091628,
        emissiveIntensity: 0.25,
        metalness: 0.9,
        roughness: 0.18,
      })
    );
    const darkTitaniumMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b192e,
        metalness: 0.72,
        roughness: 0.26,
      })
    );
    const basaltPlinthMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x071220,
        metalness: 0.35,
        roughness: 0.58,
      })
    );
    const cyanEmitMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x35e6ff,
        emissive: 0x00d9ff,
        emissiveIntensity: 1.15,
        metalness: 0.4,
        roughness: 0.15,
      })
    );
    const electricBlueMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x3478f6,
        emissive: 0x16449e,
        emissiveIntensity: 0.8,
        metalness: 0.65,
        roughness: 0.2,
      })
    );
    const dataGridTex = createWindowGridTexture();
    const infraGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        map: dataGridTex,
        emissiveMap: dataGridTex,
        emissive: new THREE.Color(0x1f629c),
        emissiveIntensity: 0.55,
        color: 0x8cc8ff,
        metalness: 0.38,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1.7,
      })
    );
    const translucentGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x2665b8,
        metalness: 0.12,
        roughness: 0.14,
        transmission: isSoftwareGl || isMobileView ? 0 : 0.52,
        transparent: true,
        opacity: isSoftwareGl || isMobileView ? 0.52 : 0.62,
        ior: 1.48,
        thickness: 0.45,
      })
    );

    let disposed = false;

    const stageRoot = new THREE.Group();
    stageRoot.position.set(0.04, 0.12, 0);
    scene.add(stageRoot);

    // Three tech groups mapped ONLY to Slides 2, 3, and 4 (Slide 1 -> index -1 -> all hidden)
    const techSceneGroups: THREE.Group[] = [];

    // =========================================================================
    // SLIDE 2 (index 0): ENTERPRISE SOFTWARE, CRM · ERP · BILLING RIG
    // =========================================================================
    const softwareScene = new THREE.Group();
    stageRoot.add(softwareScene);
    techSceneGroups.push(softwareScene);

    const swBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(2.15, 2.3, 0.16, 8)),
      basaltPlinthMat
    );
    swBase.position.y = -2.05;
    softwareScene.add(swBase);

    const swCoreRig = new THREE.Group();
    softwareScene.add(swCoreRig);

    const tierConfigs = [
      { y: -1.12, w: 1.9, h: 0.46, d: 1.9, mat: darkTitaniumMat },
      { y: -0.25, w: 1.56, h: 0.48, d: 1.56, mat: translucentGlassMat },
      { y: 0.64, w: 1.24, h: 0.48, d: 1.24, mat: darkTitaniumMat },
    ];
    const swTiers: THREE.Group[] = [];
    tierConfigs.forEach((tier, i) => {
      const tGroup = new THREE.Group();
      tGroup.position.y = tier.y;
      const block = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(tier.w, tier.h, tier.d)),
        tier.mat
      );
      const collar = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(tier.w + 0.08, 0.05, tier.d + 0.08)),
        i === 1 ? cyanEmitMat : brushedAluminumMat
      );
      collar.position.y = tier.h * 0.52;
      const wire = new THREE.LineSegments(
        trackGeo(
          new THREE.EdgesGeometry(
            new THREE.BoxGeometry(tier.w + 0.02, tier.h + 0.02, tier.d + 0.02)
          )
        ),
        trackMat(
          new THREE.LineBasicMaterial({
            color: 0x35e6ff,
            transparent: true,
            opacity: 0.65,
          })
        )
      );
      tGroup.add(block, collar, wire);
      swCoreRig.add(tGroup);
      swTiers.push(tGroup);
    });

    const swAxisPillar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.18, 0.22, 2.9, 16)),
      electricBlueMat
    );
    swAxisPillar.position.y = -0.25;
    swCoreRig.add(swAxisPillar);

    const swPanels: Array<{ group: THREE.Group; baseY: number; phase: number }> =
      [];
    const swPanelData = [
      {
        title: "CRM PIPELINE",
        sub: "LEADS · DEALS · AUTOMATION",
        accent: "#00D9FF",
        pos: new THREE.Vector3(1.92, 0.72, 1.12),
        rotY: -0.44,
        phase: 0,
      },
      {
        title: "ERP CORE SUITE",
        sub: "OPS · HR · INVENTORY",
        accent: "#35E6FF",
        pos: new THREE.Vector3(-1.88, 0.05, 1.18),
        rotY: 0.46,
        phase: 2.1,
      },
      {
        title: "BILLING ENGINE",
        sub: "GST INVOICES · LEDGER",
        accent: "#3478F6",
        pos: new THREE.Vector3(0.18, -0.98, 1.56),
        rotY: 0.06,
        phase: 4.1,
      },
    ];
    swPanelData.forEach((pd) => {
      const pGroup = new THREE.Group();
      pGroup.position.copy(pd.pos);
      pGroup.rotation.y = pd.rotY;

      const card = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.24, 0.74, 0.04)),
        darkTitaniumMat
      );
      const face = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(1.18, 0.68)),
        trackMat(
          new THREE.MeshBasicMaterial({
            map: createPanelTelemetryTexture(pd.title, pd.sub, pd.accent),
          })
        )
      );
      face.position.z = 0.024;
      const border = new THREE.LineSegments(
        trackGeo(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(1.26, 0.76, 0.05))
        ),
        trackMat(new THREE.LineBasicMaterial({ color: 0x00d9ff }))
      );
      pGroup.add(card, face, border);
      softwareScene.add(pGroup);
      swPanels.push({ group: pGroup, baseY: pd.pos.y, phase: pd.phase });
    });

    const swRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.26, 0.025, 12, 84)),
      cyanEmitMat
    );
    swRing.rotation.set(Math.PI / 2.25, 0.16, 0);
    softwareScene.add(swRing);

    // =========================================================================
    // SLIDE 3 (index 1): CLOUD COMPUTING & CONNECTED ECOSYSTEM
    // =========================================================================
    const cloudScene = new THREE.Group();
    stageRoot.add(cloudScene);
    techSceneGroups.push(cloudScene);

    const cloudCoreGroup = new THREE.Group();
    cloudScene.add(cloudCoreGroup);

    const aiCoreCrystal = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.68, 1)),
      cyanEmitMat
    );
    const cloudGlassShell = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(1.18, 28, 28)),
      translucentGlassMat
    );
    const innerLattice = new THREE.LineSegments(
      trackGeo(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.48, 2))),
      trackMat(
        new THREE.LineBasicMaterial({
          color: 0x35e6ff,
          transparent: true,
          opacity: 0.7,
        })
      )
    );
    const outerLattice = new THREE.LineSegments(
      trackGeo(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.78, 1))),
      trackMat(
        new THREE.LineBasicMaterial({
          color: 0xc7d2de,
          transparent: true,
          opacity: 0.42,
        })
      )
    );
    cloudCoreGroup.add(
      aiCoreCrystal,
      cloudGlassShell,
      innerLattice,
      outerLattice
    );

    const cloudGyroOuter = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.38, 0.028, 14, 90)),
      cyanEmitMat
    );
    cloudGyroOuter.rotation.set(Math.PI / 2.3, 0.22, 0);
    const cloudGyroMid = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.98, 0.022, 14, 80)),
      electricBlueMat
    );
    cloudGyroMid.rotation.set(-Math.PI / 3.0, -0.24, 0.26);
    cloudScene.add(cloudGyroOuter, cloudGyroMid);

    const cloudNodes: THREE.Group[] = [];
    const cloudPulses: Array<{
      mesh: THREE.Mesh;
      curve: THREE.CatmullRomCurve3;
      offset: number;
    }> = [];
    const pulseSphereGeo = trackGeo(new THREE.SphereGeometry(0.058, 10, 10));
    const pulseSphereMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xf7f9fc })
    );

    const nodePositions = [
      [2.28, 1.05, 0.68],
      [-2.25, 0.95, 0.62],
      [2.12, -1.08, -0.55],
      [-2.12, -1.02, -0.62],
      [0.32, 2.08, -0.78],
      [-0.28, -1.96, 0.78],
    ] as const;

    nodePositions.forEach((p, idx) => {
      const target = new THREE.Vector3(p[0], p[1], p[2]);
      const nGroup = new THREE.Group();
      nGroup.position.copy(target);

      const blade = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.36, 6)),
        darkTitaniumMat
      );
      const cap = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 6)),
        idx % 2 === 0 ? cyanEmitMat : electricBlueMat
      );
      cap.position.y = 0.21;
      nGroup.add(blade, cap);
      cloudScene.add(nGroup);
      cloudNodes.push(nGroup);

      const start = target.clone().normalize().multiplyScalar(1.22);
      const mid = target.clone().multiplyScalar(0.64);
      mid.y += idx % 2 === 0 ? 0.32 : -0.28;
      const curve = new THREE.CatmullRomCurve3([start, mid, target]);
      const conduit = new THREE.Mesh(
        trackGeo(new THREE.TubeGeometry(curve, 18, 0.016, 6, false)),
        trackMat(
          new THREE.MeshBasicMaterial({
            color: 0x00d9ff,
            transparent: true,
            opacity: 0.45,
          })
        )
      );
      cloudScene.add(conduit);

      const bead = new THREE.Mesh(pulseSphereGeo, pulseSphereMat);
      cloudScene.add(bead);
      cloudPulses.push({ mesh: bead, curve, offset: idx * 0.18 });
    });

    // =========================================================================
    // SLIDE 4 (index 2): DIGITAL INFRASTRUCTURE & GROWTH ARCHITECTURE
    // =========================================================================
    const growthScene = new THREE.Group();
    stageRoot.add(growthScene);
    techSceneGroups.push(growthScene);

    const growthPlatform = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(2.35, 2.5, 0.16, 8)),
      basaltPlinthMat
    );
    growthPlatform.position.y = -2.06;
    growthScene.add(growthPlatform);

    const growthGridRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.15, 0.022, 12, 72)),
      cyanEmitMat
    );
    growthGridRing.rotation.x = Math.PI / 2;
    growthGridRing.position.y = -1.96;
    growthScene.add(growthGridRing);

    const growthRig = new THREE.Group();
    growthScene.add(growthRig);

    const pillarSpecs = [
      { x: -1.32, z: 0.35, h: 1.05, w: 0.5, highlight: false },
      { x: -0.78, z: -0.45, h: 1.55, w: 0.54, highlight: true },
      { x: -0.22, z: 0.45, h: 2.05, w: 0.56, highlight: false },
      { x: 0.35, z: -0.28, h: 2.65, w: 0.62, highlight: true },
      { x: 0.92, z: 0.32, h: 3.2, w: 0.58, highlight: false },
      { x: 1.38, z: -0.35, h: 3.72, w: 0.54, highlight: true },
    ];
    pillarSpecs.forEach((sp) => {
      const baseY = -1.98 + sp.h / 2;
      const tower = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(sp.w, sp.h, sp.w)),
        sp.highlight ? infraGlassMat : darkTitaniumMat
      );
      tower.position.set(sp.x, baseY, sp.z);
      const topCap = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(sp.w + 0.04, 0.06, sp.w + 0.04)),
        sp.highlight ? cyanEmitMat : brushedAluminumMat
      );
      topCap.position.set(sp.x, -1.98 + sp.h + 0.03, sp.z);
      growthRig.add(tower, topCap);
    });

    const growthCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.75, -1.35, 0.85),
      new THREE.Vector3(-0.65, -0.45, 0.95),
      new THREE.Vector3(0.42, 0.72, 0.85),
      new THREE.Vector3(1.52, 2.22, 0.48),
    ]);
    const growthRibbon = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(growthCurve, 44, 0.055, 10, false)),
      cyanEmitMat
    );
    const growthBeacon = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.18, 0.44, 16)),
      brushedAluminumMat
    );
    growthBeacon.position.set(1.58, 2.34, 0.46);
    growthBeacon.rotation.set(0.25, 0, -0.58);
    growthRig.add(growthRibbon, growthBeacon);

    const growthHalo = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.34, 0.02, 12, 84)),
      electricBlueMat
    );
    growthHalo.rotation.set(Math.PI / 2.25, -0.18, 0);
    growthScene.add(growthHalo);

    // Ambient particle field (only shown on tech slides 2-4)
    const particleCount = isSoftwareGl ? 24 : isMobileView ? 32 : 56;
    const particleInstanced = new THREE.InstancedMesh(
      trackGeo(new THREE.OctahedronGeometry(0.04, 0)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xc7d2de,
          emissive: 0x35e6ff,
          emissiveIntensity: 0.9,
          roughness: 0.22,
          metalness: 0.5,
        })
      ),
      particleCount
    );
    const pDummy = new THREE.Object3D();
    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const rad = 2.65 + ((i * 9) % 16) * 0.14;
      pDummy.position.set(
        rad * Math.sin(phi) * Math.cos(theta),
        rad * Math.cos(phi) * 0.85,
        rad * Math.sin(phi) * Math.sin(theta)
      );
      pDummy.scale.setScalar(0.55 + (i % 4) * 0.2);
      pDummy.updateMatrix();
      particleInstanced.setMatrixAt(i, pDummy.matrix);
    }
    particleInstanced.instanceMatrix.needsUpdate = true;
    stageRoot.add(particleInstanced);

    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerCurrentX = 0;
    let pointerCurrentY = 0;
    let isInViewport = true;
    let pendingFrameId: number | null = null;
    let pendingTimeoutId: number | null = null;
    let resizeRafId: number | null = null;
    let lastTime = performance.now();
    let elapsedTotal = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isInViewport) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerTargetX = (e.clientX / w - 0.5) * 2;
      pointerTargetY = (e.clientY / h - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const syncAfterDraw = (cb: () => void) => {
      const rawGl = renderer.getContext();
      if ("fenceSync" in rawGl && typeof rawGl.fenceSync === "function") {
        const gl2 = rawGl as WebGL2RenderingContext;
        const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (sync) {
          gl2.flush();
          const pollStart = performance.now();
          const poll = () => {
            if (disposed) {
              gl2.deleteSync(sync);
              return;
            }
            const status = gl2.getSyncParameter(sync, gl2.SYNC_STATUS);
            if (
              status === gl2.UNSIGNALED &&
              performance.now() - pollStart < 75
            ) {
              pendingTimeoutId = window.setTimeout(poll, 8);
            } else {
              gl2.deleteSync(sync);
              pendingTimeoutId = window.setTimeout(cb, 80);
            }
          };
          pendingTimeoutId = window.setTimeout(poll, 8);
          return;
        }
      }
      pendingTimeoutId = window.setTimeout(cb, 80);
    };

    const applySceneVisibility = (now: number) => {
      // Slide 1 (activeSlide === 0) => techIndex = -1 => nothing rendered in 3D overlay
      const techIndex = activeSlideRef.current - 1;
      const sinceSwitchMs = Math.max(0, now - slideActivatedAtRef.current);
      const inRaw = Math.min(1, sinceSwitchMs / 420);
      const inEase = 1 - Math.pow(1 - inRaw, 3);

      particleInstanced.visible = techIndex >= 0;

      techSceneGroups.forEach((group, idx) => {
        const isActive = idx === techIndex;
        group.visible = isActive;
        if (isActive) {
          if (prefersReducedMotion) {
            group.scale.setScalar(1);
            group.position.y = 0;
          } else {
            group.scale.setScalar(0.88 + 0.12 * inEase);
            group.position.y = (1 - inEase) * -0.22;
          }
        }
      });
      return techIndex;
    };

    const renderTick = () => {
      pendingFrameId = null;
      pendingTimeoutId = null;
      // Pause completely while Slide 1's 3D building stage is active so GPU is 100% dedicated to Slide 1
      if (disposed || !isInViewport || activeSlideRef.current <= 0) return;

      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsedTotal += dt;

      const techIndex = applySceneVisibility(now);

      if (!prefersReducedMotion && techIndex >= 0) {
        pointerCurrentX = THREE.MathUtils.damp(
          pointerCurrentX,
          pointerTargetX,
          4.2,
          dt
        );
        pointerCurrentY = THREE.MathUtils.damp(
          pointerCurrentY,
          pointerTargetY,
          4.2,
          dt
        );

        // Slide 2: Enterprise Software animations
        swCoreRig.rotation.y += dt * 0.22;
        swTiers.forEach((tier, idx) => {
          tier.rotation.y += dt * (idx % 2 === 0 ? 0.35 : -0.42);
        });
        swRing.rotation.z += dt * 0.28;
        swPanels.forEach((panel) => {
          panel.group.position.y =
            panel.baseY + Math.sin(elapsedTotal * 1.45 + panel.phase) * 0.1;
        });

        // Slide 3: Cloud & Connected Ecosystem animations
        cloudCoreGroup.rotation.y += dt * 0.34;
        aiCoreCrystal.rotation.y -= dt * 0.65;
        outerLattice.rotation.y -= dt * 0.14;
        cloudGyroOuter.rotation.z += dt * 0.25;
        cloudGyroMid.rotation.z -= dt * 0.3;
        cloudNodes.forEach((node, idx) => {
          node.rotation.y += dt * (0.4 + idx * 0.05);
        });
        cloudPulses.forEach((pulse) => {
          const t = (elapsedTotal * 0.44 + pulse.offset) % 1;
          pulse.curve.getPointAt(t, pulse.mesh.position);
        });

        // Slide 4: Growth Infrastructure animations
        growthRig.rotation.y =
          Math.sin(elapsedTotal * 0.55) * 0.28 + pointerCurrentX * 0.22;
        growthHalo.rotation.z -= dt * 0.26;

        particleInstanced.rotation.y += dt * 0.06;

        const camOrbitAngle = Math.sin(elapsedTotal * 0.36) * 0.22;
        const targetCamX =
          Math.sin(camOrbitAngle) * 1.1 + pointerCurrentX * 0.36;
        const targetCamY = 0.6 - pointerCurrentY * 0.22;
        const targetCamZ = 8.85;

        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          targetCamX,
          3.8,
          dt
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          targetCamY,
          3.8,
          dt
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          targetCamZ,
          3.8,
          dt
        );
        camera.lookAt(0.04, 0.08, 0);
      }

      try {
        renderer.render(scene, camera);
      } catch {
        setWebglSupported(false);
        return;
      }

      if (!isSoftwareGl && !prefersReducedMotion && !disposed && isInViewport) {
        pendingFrameId = requestAnimationFrame(renderTick);
      } else if (
        isSoftwareGl &&
        !prefersReducedMotion &&
        !disposed &&
        isInViewport
      ) {
        syncAfterDraw(renderTick);
      }
    };

    const syncLoop = () => {
      const shouldRun =
        !disposed &&
        !prefersReducedMotion &&
        isInViewport &&
        activeSlideRef.current > 0;
      if (shouldRun) {
        if (pendingFrameId === null && pendingTimeoutId === null) {
          lastTime = performance.now();
          pendingFrameId = requestAnimationFrame(renderTick);
        }
      } else {
        if (pendingFrameId !== null) {
          cancelAnimationFrame(pendingFrameId);
          pendingFrameId = null;
        }
        if (pendingTimeoutId !== null) {
          window.clearTimeout(pendingTimeoutId);
          pendingTimeoutId = null;
        }
      }
    };
    syncLoopRef.current = syncLoop;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
      syncLoop();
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
        syncLoop();
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const nextWidth = Math.max(1, Math.round(entry.contentRect.width));
      const nextHeight = Math.max(1, Math.round(entry.contentRect.height));
      if (nextWidth < 2 || nextHeight < 2) return;
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        if (disposed) return;
        camera.aspect = nextWidth / nextHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(nextWidth, nextHeight, false);
        if (activeSlideRef.current > 0) {
          try {
            renderer.render(scene, camera);
          } catch {
            setWebglSupported(false);
          }
        }
      });
    });
    resizeObserver.observe(container);

    forceRenderRef.current = () => {
      if (disposed) return;
      applySceneVisibility(performance.now());
      if (activeSlideRef.current <= 0) return;
      try {
        renderer.render(scene, camera);
      } catch {
        // Ignore single-frame error if context lost
      }
    };

    applySceneVisibility(performance.now());
    camera.position.set(0.18, 0.58, 8.85);
    camera.lookAt(0.04, 0.08, 0);

    if (activeSlideRef.current > 0) {
      try {
        renderer.render(scene, camera);
      } catch {
        setWebglSupported(false);
      }
    }

    syncLoop();

    return () => {
      disposed = true;
      forceRenderRef.current = null;
      syncLoopRef.current = null;
      if (pendingFrameId !== null) cancelAnimationFrame(pendingFrameId);
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      if (pendingTimeoutId !== null) window.clearTimeout(pendingTimeoutId);

      window.removeEventListener("pointermove", handlePointerMove);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();

      renderer.domElement.removeEventListener(
        "webglcontextlost",
        handleContextLost
      );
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
  }, []);

  if (!webglSupported || contextLost) {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center ${className}`}
        aria-label="Technology systems architecture visual"
      >
        <svg
          viewBox="0 0 360 320"
          className="h-full max-h-[290px] w-full max-w-[330px]"
          role="img"
          aria-label="Connected enterprise systems visualization"
        >
          <circle
            cx="180"
            cy="160"
            r="110"
            fill="none"
            stroke="#14283D"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle
            cx="180"
            cy="160"
            r="72"
            fill="none"
            stroke="#35E6FF"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          <ellipse
            cx="180"
            cy="160"
            rx="110"
            ry="42"
            fill="none"
            stroke="#3478F6"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          <circle cx="180" cy="160" r="24" fill="#0B1930" stroke="#00D9FF" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full ${className}`}>
      <div
        ref={containerRef}
        className="h-full w-full"
        aria-label="Interactive 3D Enterprise Technology Stage"
      />
    </div>
  );
}
