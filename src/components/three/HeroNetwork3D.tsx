import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface HeroNetwork3DProps {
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

const SATELLITE_CONFIGS = [
  { label: "Web & Apps", pos: [2.95, 1.38, 0.85] as const, color: 0x00d9ff },
  { label: "CRM · ERP · BIS", pos: [-2.95, 1.18, 0.72] as const, color: 0x35e6ff },
  { label: "Cloud & DevOps", pos: [2.62, -1.32, -0.68] as const, color: 0xc7d2de },
  { label: "UI/UX Systems", pos: [-2.62, -1.28, -0.78] as const, color: 0x00d9ff },
  { label: "Digital Growth", pos: [0.38, 2.58, -0.92] as const, color: 0x3478f6 },
  { label: "Consulting", pos: [-0.38, -2.38, 0.92] as const, color: 0x35e6ff },
];

export default function HeroNetwork3D({ className = "" }: HeroNetwork3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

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
    renderer.setClearColor(0x07111f, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "pan-y";

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x07111f, 0.014);

    let envTarget: THREE.WebGLRenderTarget | null = null;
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

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    camera.position.set(0.15, 0.85, 8.8);
    camera.lookAt(0, 0, 0);

    // Calibrated Deep Navy & Electric Cyan Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xc7d2de, 0x071525, 1.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(6, 9, 7);
    scene.add(keyLight);

    const rimCyanLight = new THREE.DirectionalLight(0x00d9ff, 2.25);
    rimCyanLight.position.set(-7, -3, -5);
    scene.add(rimCyanLight);

    const brightCyanAccentLight = new THREE.DirectionalLight(0x35e6ff, 1.55);
    brightCyanAccentLight.position.set(5, -6, 4);
    scene.add(brightCyanAccentLight);

    const coreLight = new THREE.PointLight(0x00d9ff, 7.2, 18, 1.3);
    coreLight.position.set(0, 0.2, 1.6);
    scene.add(coreLight);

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

    const createPanelTelemetryTexture = (
      title: string,
      accentHex: string
    ): THREE.CanvasTexture | null => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 512;
        canvas.height = 312;
        const ctx = canvas.getContext("2d");
        if (!ctx) return null;

        ctx.fillStyle = "rgba(7, 21, 37, 0.94)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = "rgba(0, 217, 255, 0.42)";
        ctx.lineWidth = 3;
        ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

        ctx.fillStyle = accentHex;
        ctx.fillRect(24, 28, 8, 28);

        ctx.font = "700 22px monospace";
        ctx.fillStyle = "#35E6FF";
        ctx.fillText(title, 44, 50);

        // Abstract geometric telemetry waveform
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let x = 24; x <= canvas.width - 24; x += 28) {
          const y = 148 + Math.sin(x * 0.045) * 34 + Math.cos(x * 0.09) * 14;
          if (x === 24) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Stepped bars
        const widths = [340, 260, 410];
        widths.forEach((bw, idx) => {
          ctx.fillStyle = "rgba(20, 40, 61, 0.9)";
          ctx.fillRect(24, 212 + idx * 24, canvas.width - 48, 12);
          ctx.fillStyle = idx === 1 ? "#35E6FF" : accentHex;
          ctx.fillRect(24, 212 + idx * 24, bw, 12);
        });

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        return trackTex(tex);
      } catch {
        return null;
      }
    };

    const masterRig = new THREE.Group();
    masterRig.rotation.x = 0.18;
    scene.add(masterRig);

    // Deep Navy, Silver & Electric Cyan PBR Materials
    const metallicSilverMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc7d2de,
        emissive: 0x0b1930,
        emissiveIntensity: 0.28,
        metalness: 0.88,
        roughness: 0.18,
      })
    );
    const electricCyanRingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x00d9ff,
        emissive: 0x006b80,
        emissiveIntensity: 0.52,
        metalness: 0.88,
        roughness: 0.16,
      })
    );
    const deepNavyMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b1930,
        metalness: 0.62,
        roughness: 0.3,
      })
    );
    const electricBlueMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x3478f6,
        emissive: 0x0b1930,
        emissiveIntensity: 0.9,
        metalness: 0.6,
        roughness: 0.2,
      })
    );
    const softCyanMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x35e6ff,
        emissive: 0x00d9ff,
        emissiveIntensity: 1.05,
        metalness: 0.45,
        roughness: 0.16,
      })
    );
    const glassSphereMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x3478f6,
        metalness: 0.08,
        roughness: 0.12,
        transmission: isSoftwareGl || isMobileView ? 0 : 0.62,
        transparent: true,
        opacity: isSoftwareGl || isMobileView ? 0.46 : 0.56,
        ior: 1.48,
        thickness: 0.6,
      })
    );
    const glassPanelMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x14283d,
        metalness: 0.15,
        roughness: 0.15,
        transmission: isSoftwareGl || isMobileView ? 0 : 0.52,
        transparent: true,
        opacity: isSoftwareGl || isMobileView ? 0.62 : 0.5,
        ior: 1.42,
        thickness: 0.2,
      })
    );

    // 1. Central Rotating Digital Globe + Geodesic Network Lattice
    const globeGroup = new THREE.Group();
    masterRig.add(globeGroup);

    const innerCoreBeacon = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.68, 1)),
      softCyanMat
    );
    globeGroup.add(innerCoreBeacon);

    const glassGlobe = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(1.24, isMobileView ? 24 : 32, isMobileView ? 24 : 32)),
      glassSphereMat
    );
    globeGroup.add(glassGlobe);

    const latticeBaseGeo = trackGeo(new THREE.IcosahedronGeometry(1.56, 2));
    const latticeEdges = new THREE.LineSegments(
      trackGeo(new THREE.EdgesGeometry(latticeBaseGeo)),
      trackMat(
        new THREE.LineBasicMaterial({
          color: 0x35e6ff,
          transparent: true,
          opacity: 0.62,
        })
      )
    );
    globeGroup.add(latticeEdges);

    const outerLatticeGeo = trackGeo(new THREE.IcosahedronGeometry(1.86, 1));
    const outerLattice = new THREE.LineSegments(
      trackGeo(new THREE.EdgesGeometry(outerLatticeGeo)),
      trackMat(
        new THREE.LineBasicMaterial({
          color: 0xc5d0dc,
          transparent: true,
          opacity: 0.36,
        })
      )
    );
    globeGroup.add(outerLattice);

    const vertexDotGeo = trackGeo(new THREE.SphereGeometry(0.048, 8, 8));
    const posAttr = outerLatticeGeo.getAttribute("position");
    const uniqueVerts = new Map<string, THREE.Vector3>();
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const key = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`;
      if (!uniqueVerts.has(key)) {
        uniqueVerts.set(key, new THREE.Vector3(vx, vy, vz));
      }
    }
    const vertexInstanced = new THREE.InstancedMesh(
      vertexDotGeo,
      metallicSilverMat,
      uniqueVerts.size
    );
    const vDummy = new THREE.Object3D();
    let vIdx = 0;
    uniqueVerts.forEach((vec) => {
      vDummy.position.copy(vec);
      vDummy.updateMatrix();
      vertexInstanced.setMatrixAt(vIdx++, vDummy.matrix);
    });
    vertexInstanced.instanceMatrix.needsUpdate = true;
    globeGroup.add(vertexInstanced);

    const gyroOuter = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.44, 0.028, 14, 96)),
      electricCyanRingMat
    );
    gyroOuter.rotation.set(Math.PI / 2.25, 0.18, 0);
    masterRig.add(gyroOuter);

    // Caliper precision ticks along equatorial ring
    const caliperGroup = new THREE.Group();
    caliperGroup.rotation.copy(gyroOuter.rotation);
    const tickGeo = trackGeo(new THREE.BoxGeometry(0.035, 0.035, 0.14));
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2;
      const tick = new THREE.Mesh(
        tickGeo,
        i % 6 === 0 ? electricCyanRingMat : metallicSilverMat
      );
      tick.position.set(Math.cos(ang) * 2.55, Math.sin(ang) * 2.55, 0);
      tick.rotation.z = ang + Math.PI / 2;
      caliperGroup.add(tick);
    }
    masterRig.add(caliperGroup);

    const gyroMid = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.04, 0.022, 14, 84)),
      electricBlueMat
    );
    gyroMid.rotation.set(-Math.PI / 3.1, -0.25, 0.25);
    masterRig.add(gyroMid);

    // 2. Floating Translucent Interface Panels orbiting the Globe with procedural telemetry faces
    const floatingPanels: Array<{
      group: THREE.Group;
      basePos: THREE.Vector3;
      phase: number;
    }> = [];
    const panelSpecs = [
      {
        pos: new THREE.Vector3(2.15, 0.65, 1.35),
        rotY: -0.45,
        phase: 0,
        title: "CLOUD MESH",
        accent: "#00D9FF",
      },
      {
        pos: new THREE.Vector3(-2.1, -0.55, 1.38),
        rotY: 0.48,
        phase: 2.1,
        title: "CRM · ERP",
        accent: "#35E6FF",
      },
      {
        pos: new THREE.Vector3(0.15, -1.65, 1.65),
        rotY: 0.08,
        phase: 4.2,
        title: "GROWTH OPS",
        accent: "#3478F6",
      },
    ];

    panelSpecs.forEach((spec, idx) => {
      const pGroup = new THREE.Group();
      pGroup.position.copy(spec.pos);
      pGroup.rotation.y = spec.rotY;

      const cardMesh = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.08, 0.66, 0.035)),
        glassPanelMat
      );
      const borderLines = new THREE.LineSegments(
        trackGeo(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.09, 0.67, 0.04))),
        trackMat(
          new THREE.LineBasicMaterial({
            color: idx === 1 ? 0x35e6ff : 0x00d9ff,
            transparent: true,
            opacity: 0.82,
          })
        )
      );
      pGroup.add(cardMesh, borderLines);

      const faceTex = createPanelTelemetryTexture(spec.title, spec.accent);
      if (faceTex) {
        const facePlane = new THREE.Mesh(
          trackGeo(new THREE.PlaneGeometry(1.02, 0.6)),
          trackMat(
            new THREE.MeshBasicMaterial({
              map: faceTex,
              transparent: true,
              opacity: 0.94,
            })
          )
        );
        facePlane.position.z = 0.022;
        pGroup.add(facePlane);
      }

      masterRig.add(pGroup);
      floatingPanels.push({
        group: pGroup,
        basePos: spec.pos.clone(),
        phase: spec.phase,
      });
    });

    // 3. Orbiting Modular Service Nodes + Spline Conduits + Data Pulses + Raycast Proxies
    const satelliteGroups: THREE.Group[] = [];
    const satelliteHitTargets: THREE.Mesh[] = [];
    const satelliteCoreMats: THREE.MeshStandardMaterial[] = [];
    const pulseBeads: Array<{
      mesh: THREE.Mesh;
      curve: THREE.CatmullRomCurve3;
      offset: number;
    }> = [];
    const pulseGeo = trackGeo(new THREE.SphereGeometry(0.058, 10, 10));
    const pulseMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xf7f9fc }));
    const invisibleHitMat = trackMat(new THREE.MeshBasicMaterial({ visible: false }));
    const hitSphereGeo = trackGeo(new THREE.SphereGeometry(0.46, 10, 10));

    SATELLITE_CONFIGS.forEach((cfg, index) => {
      const targetVec = new THREE.Vector3(cfg.pos[0], cfg.pos[1], cfg.pos[2]);

      const nodeMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: cfg.color,
          emissive: cfg.color,
          emissiveIntensity: 0.85,
          metalness: 0.5,
          roughness: 0.2,
        })
      );
      satelliteCoreMats.push(nodeMat);

      const satGroup = new THREE.Group();
      satGroup.position.copy(targetVec);
      masterRig.add(satGroup);
      satelliteGroups.push(satGroup);

      const frameMesh = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.4, 0.26, 0.4)),
        deepNavyMat
      );
      const coreNode = new THREE.Mesh(
        index % 2 === 0
          ? trackGeo(new THREE.OctahedronGeometry(0.18, 0))
          : trackGeo(new THREE.BoxGeometry(0.24, 0.24, 0.24)),
        nodeMat
      );
      coreNode.position.y = 0.22;

      const collarMesh = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.36, 0.018, 10, 32)),
        metallicSilverMat
      );
      collarMesh.rotation.x = Math.PI / 2;

      const hitProxy = new THREE.Mesh(hitSphereGeo, invisibleHitMat);
      hitProxy.userData = { index, label: cfg.label };
      satelliteHitTargets.push(hitProxy);

      satGroup.add(frameMesh, coreNode, collarMesh, hitProxy);

      const anchorDir = targetVec.clone().normalize().multiplyScalar(1.42);
      const midVec = targetVec.clone().multiplyScalar(0.62);
      midVec.y += index % 2 === 0 ? 0.36 : -0.32;

      const curve = new THREE.CatmullRomCurve3([anchorDir, midVec, targetVec]);

      const conduitMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.42,
        })
      );
      const conduitMesh = new THREE.Mesh(
        trackGeo(new THREE.TubeGeometry(curve, 22, 0.016, 6, false)),
        conduitMat
      );
      masterRig.add(conduitMesh);

      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
      curve.getPointAt((index * 0.17) % 1, pulseMesh.position);
      masterRig.add(pulseMesh);
      pulseBeads.push({
        mesh: pulseMesh,
        curve,
        offset: index * 0.17,
      });
    });

    // 4. Instanced Atmospheric Cyan Particle Field
    const particleCount = isSoftwareGl ? 32 : isMobileView ? 42 : 84;
    const particleGeo = trackGeo(new THREE.OctahedronGeometry(0.045, 0));
    const particleMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc5d0dc,
        emissive: 0x35e6ff,
        emissiveIntensity: 0.9,
        roughness: 0.2,
        metalness: 0.55,
      })
    );
    const particleInstanced = new THREE.InstancedMesh(
      particleGeo,
      particleMat,
      particleCount
    );
    const dummy = new THREE.Object3D();
    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const rad = 2.65 + ((i * 11) % 20) * 0.13;
      dummy.position.set(
        rad * Math.sin(phi) * Math.cos(theta),
        rad * Math.cos(phi) * 0.85,
        rad * Math.sin(phi) * Math.sin(theta)
      );
      dummy.scale.setScalar(0.6 + (i % 4) * 0.22);
      dummy.updateMatrix();
      particleInstanced.setMatrixAt(i, dummy.matrix);
    }
    particleInstanced.instanceMatrix.needsUpdate = true;
    particleInstanced.computeBoundingSphere();
    masterRig.add(particleInstanced);

    // Interaction state (preallocated Raycaster + Vector2 for zero-GC inspection)
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerCurrentX = 0;
    let pointerCurrentY = 0;
    let scrollFactor = 0;
    let hoveredSatIndex = -1;

    let disposed = false;
    let isInViewport = true;
    let pendingFrameId: number | null = null;
    let pendingTimeoutId: number | null = null;
    let resizeRafId: number | null = null;
    let lastTime = performance.now();
    let elapsedTotal = 0;
    let hasRenderedFirstFrame = false;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isInViewport) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerTargetX = (e.clientX / w - 0.5) * 2;
      pointerTargetY = (e.clientY / h - 0.5) * 2;

      const rect = renderer.domElement.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(satelliteHitTargets, false);
        if (hits.length > 0) {
          const hitData = hits[0].object.userData as {
            index: number;
            label: string;
          };
          if (hoveredSatIndex !== hitData.index) {
            hoveredSatIndex = hitData.index;
            renderer.domElement.style.cursor = "pointer";
            setHoveredLabel(hitData.label);
          }
        } else if (hoveredSatIndex !== -1) {
          hoveredSatIndex = -1;
          renderer.domElement.style.cursor = "default";
          setHoveredLabel(null);
        }
      } else if (hoveredSatIndex !== -1) {
        hoveredSatIndex = -1;
        renderer.domElement.style.cursor = "default";
        setHoveredLabel(null);
      }
    };

    const handleScroll = () => {
      const heroH = Math.max(window.innerHeight, 640);
      scrollFactor = Math.min(1.4, Math.max(0, window.scrollY / heroH));
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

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
            const status = gl2.getSyncParameter(sync, gl2.SYNC_STATUS);
            if (status === gl2.UNSIGNALED) {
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

    const renderTick = () => {
      pendingFrameId = null;
      if (disposed || !isInViewport) return;

      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsedTotal += dt;

      if (!prefersReducedMotion) {
        pointerCurrentX = THREE.MathUtils.damp(
          pointerCurrentX,
          pointerTargetX,
          4.5,
          dt
        );
        pointerCurrentY = THREE.MathUtils.damp(
          pointerCurrentY,
          pointerTargetY,
          4.5,
          dt
        );

        masterRig.rotation.y =
          elapsedTotal * 0.14 + pointerCurrentX * 0.28 + scrollFactor * 0.45;
        masterRig.rotation.x =
          0.18 - pointerCurrentY * 0.14 + scrollFactor * 0.16;

        globeGroup.rotation.y += dt * 0.26;
        innerCoreBeacon.rotation.y -= dt * 0.65;
        outerLattice.rotation.y -= dt * 0.12;
        gyroOuter.rotation.z += dt * 0.22;
        caliperGroup.rotation.z -= dt * 0.1;
        gyroMid.rotation.z -= dt * 0.28;

        floatingPanels.forEach((panel) => {
          panel.group.position.y =
            panel.basePos.y + Math.sin(elapsedTotal * 1.4 + panel.phase) * 0.12;
        });

        satelliteGroups.forEach((group, idx) => {
          const isHovered = idx === hoveredSatIndex;
          group.rotation.y += dt * (isHovered ? 1.45 : 0.35 + idx * 0.04);
          const nextScale = THREE.MathUtils.damp(
            group.scale.x,
            isHovered ? 1.32 : 1.0,
            7,
            dt
          );
          group.scale.setScalar(nextScale);
          satelliteCoreMats[idx].emissiveIntensity = THREE.MathUtils.damp(
            satelliteCoreMats[idx].emissiveIntensity,
            isHovered ? 1.65 : 0.85,
            7,
            dt
          );
        });

        pulseBeads.forEach((bead) => {
          const t = (elapsedTotal * 0.42 + bead.offset) % 1;
          bead.curve.getPointAt(t, bead.mesh.position);
        });

        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          9.1 + scrollFactor * 1.35,
          4.5,
          dt
        );
      }

      try {
        renderer.render(scene, camera);
        if (!hasRenderedFirstFrame) {
          hasRenderedFirstFrame = true;
          setSceneReady(true);
        }
      } catch {
        setWebglSupported(false);
        return;
      }

      if (!isSoftwareGl && !prefersReducedMotion && !disposed && isInViewport) {
        pendingFrameId = requestAnimationFrame(renderTick);
      } else if (isSoftwareGl && !prefersReducedMotion && !disposed && isInViewport) {
        syncAfterDraw(renderTick);
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
      if (pendingFrameId === null && !disposed && isInViewport) {
        pendingFrameId = requestAnimationFrame(renderTick);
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
          pendingFrameId = requestAnimationFrame(renderTick);
        } else if (!visible && pendingFrameId !== null) {
          cancelAnimationFrame(pendingFrameId);
          pendingFrameId = null;
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const nextWidth = Math.max(1, Math.round(entry.contentRect.width));
      const nextHeight = Math.max(1, Math.round(entry.contentRect.height));
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        if (disposed) return;
        camera.aspect = nextWidth / nextHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(nextWidth, nextHeight, false);
        renderer.render(scene, camera);
      });
    });
    resizeObserver.observe(container);

    try {
      renderer.render(scene, camera);
      hasRenderedFirstFrame = true;
      setSceneReady(true);
    } catch {
      setWebglSupported(false);
    }

    if (!prefersReducedMotion) {
      pendingFrameId = requestAnimationFrame(renderTick);
    }

    return () => {
      disposed = true;
      if (pendingFrameId !== null) cancelAnimationFrame(pendingFrameId);
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      if (pendingTimeoutId !== null) window.clearTimeout(pendingTimeoutId);

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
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
        aria-label="Pawar Technology Services digital network schematic"
      >
        <svg
          viewBox="0 0 420 420"
          className="h-full max-h-[380px] w-full max-w-[380px]"
          role="img"
          aria-label="PTS interconnected digital globe"
        >
          <defs>
            <radialGradient id="heroSvgGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#35E6FF" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#3478F6" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#07111F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="210" cy="210" r="185" fill="url(#heroSvgGlow)" />
          <circle
            cx="210"
            cy="210"
            r="142"
            fill="none"
            stroke="#14283D"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle
            cx="210"
            cy="210"
            r="96"
            fill="none"
            stroke="#C5D0DC"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <ellipse
            cx="210"
            cy="210"
            rx="96"
            ry="38"
            fill="none"
            stroke="#35E6FF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <ellipse
            cx="210"
            cy="210"
            rx="38"
            ry="96"
            fill="none"
            stroke="#3478F6"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          {SATELLITE_CONFIGS.map((node, i) => {
            const angle = (i / SATELLITE_CONFIGS.length) * Math.PI * 2 - Math.PI / 6;
            const x = 210 + Math.cos(angle) * 142;
            const y = 210 + Math.sin(angle) * 142;
            return (
              <g key={node.label}>
                <line
                  x1="210"
                  y1="210"
                  x2={x}
                  y2={y}
                  stroke="#35E6FF"
                  strokeOpacity="0.5"
                  strokeWidth="1.4"
                />
                <rect
                  x={x - 10}
                  y={y - 10}
                  width="20"
                  height="20"
                  rx="5"
                  fill="#0B192B"
                  stroke="#C5D0DC"
                  strokeWidth="1.8"
                />
                <circle cx={x} cy={y} r="3.5" fill="#3478F6" />
              </g>
            );
          })}
          <circle
            cx="210"
            cy="210"
            r="46"
            fill="#0B192B"
            stroke="#35E6FF"
            strokeWidth="2"
          />
          <text
            x="210"
            y="214"
            textAnchor="middle"
            fill="#F7F9FC"
            fontSize="13"
            fontWeight="700"
          >
            PTS 360°
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full ${className}`}>
      {!sceneReady && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-44 w-44 rounded-full border border-[#35E6FF]/35 bg-[radial-gradient(circle,rgba(52,120,246,0.24),transparent_70%)]" />
        </div>
      )}

      {hoveredLabel && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-lg border border-[#00D9FF]/65 bg-[#071525]/95 px-3 py-1.5 shadow-[0_12px_30px_rgba(4,10,19,0.85)]"
        >
          <span className="h-2 w-2 rotate-45 bg-[#00D9FF]" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#35E6FF]">
            Active Node
          </span>
          <span className="font-display text-xs font-bold text-[#FFFFFF]">
            {hoveredLabel}
          </span>
        </div>
      )}

      <div
        ref={containerRef}
        className="h-full w-full"
        aria-label="Interactive 3D PTS Digital Ecosystem"
      />

      <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-20 hidden items-center justify-between sm:flex">
        <span className="rounded-md border border-[#1E3A5F]/80 bg-[#071525]/92 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.14em] text-[#94A3B8]">
          6 Practice Satellites · Move Cursor to Inspect
        </span>
        <span className="rounded-md border border-[#1E3A5F]/80 bg-[#071525]/92 px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF] tabular-nums">
          PTS 360° Core
        </span>
      </div>
    </div>
  );
}
