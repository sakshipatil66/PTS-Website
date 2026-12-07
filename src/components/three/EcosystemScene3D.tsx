import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface EcosystemNode {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  href: string;
  accentHex: number;
  accentCss: string;
  angle: number;
}

interface EcosystemScene3DProps {
  nodes: EcosystemNode[];
  activeId: string | null;
  onSelectNode: (id: string | null) => void;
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

function createHubLabelTexture(
  number: string,
  label: string,
  accentCss: string
): THREE.CanvasTexture | null {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 580;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const padX = 18;
    const padY = 18;
    const w = canvas.width - padX * 2;
    const h = canvas.height - padY * 2;
    const r = 22;

    ctx.beginPath();
    ctx.moveTo(padX + r, padY);
    ctx.lineTo(padX + w - r, padY);
    ctx.quadraticCurveTo(padX + w, padY, padX + w, padY + r);
    ctx.lineTo(padX + w, padY + h - r);
    ctx.quadraticCurveTo(padX + w, padY + h, padX + w - r, padY + h);
    ctx.lineTo(padX + r, padY + h);
    ctx.quadraticCurveTo(padX, padY + h, padX, padY + h - r);
    ctx.lineTo(padX, padY + r);
    ctx.quadraticCurveTo(padX, padY, padX + r, padY);
    ctx.closePath();

    ctx.fillStyle = "rgba(7, 21, 37, 0.94)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = accentCss;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(padX + 34, canvas.height / 2, 8, 0, Math.PI * 2);
    ctx.fillStyle = accentCss;
    ctx.fill();

    ctx.font = "700 24px monospace";
    ctx.fillStyle = "#00D9FF";
    ctx.textBaseline = "middle";
    ctx.fillText(number, padX + 54, canvas.height / 2 + 1);

    ctx.font = "700 27px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(label, padX + 104, canvas.height / 2 + 1);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  } catch {
    return null;
  }
}

export default function EcosystemScene3D({
  nodes,
  activeId,
  onSelectNode,
}: EcosystemScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [viewMode, setViewMode] = useState<"3d" | "2d">("3d");

  const activeIdRef = useRef<string | null>(activeId);
  const autoOrbitRef = useRef<boolean>(autoOrbit);
  const onSelectRef = useRef(onSelectNode);
  const requestRenderRef = useRef<() => void>(() => {});
  const resetViewRef = useRef<() => void>(() => {});
  const controlsRef = useRef<OrbitControls | null>(null);

  useEffect(() => {
    activeIdRef.current = activeId;
    requestRenderRef.current();
  }, [activeId]);

  useEffect(() => {
    autoOrbitRef.current = autoOrbit;
    if (controlsRef.current) {
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      controlsRef.current.autoRotate = autoOrbit && !prefersReducedMotion;
    }
    requestRenderRef.current();
  }, [autoOrbit]);

  useEffect(() => {
    onSelectRef.current = onSelectNode;
  }, [onSelectNode]);

  useEffect(() => {
    if (viewMode === "2d") return;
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
        alpha: false,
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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isSoftwareGl && !isMobileView;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.outline = "none";
    renderer.domElement.style.touchAction = "pan-y";

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07111f);
    scene.fog = new THREE.FogExp2(0x07111f, 0.013);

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

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 130);
    const defaultCamPos = new THREE.Vector3(0, 6.4, 13.8);
    const defaultTarget = new THREE.Vector3(0, 0.25, 0);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controlsRef.current = controls;
    controls.target.copy(defaultTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 6.5;
    controls.maxDistance = 22;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.autoRotate = !isSoftwareGl && !prefersReducedMotion && autoOrbitRef.current;
    controls.autoRotateSpeed = 0.42;

    const hemiLight = new THREE.HemisphereLight(0xc5d0dc, 0x07111f, 1.4);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf7f9fc, 2.55);
    keyLight.position.set(8, 13, 9);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 38;
      const d = 11;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x35e6ff, 2.1);
    rimLight.position.set(-9, 7, -8);
    scene.add(rimLight);

    const corePointLight = new THREE.PointLight(0x3478f6, 7.2, 22, 1.35);
    corePointLight.position.set(0, 1.5, 0);
    scene.add(corePointLight);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];
    const texturesToDispose: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometriesToDispose.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materialsToDispose.push(m);
      return m;
    };

    const floorMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x07111f,
        roughness: 0.65,
        metalness: 0.3,
      })
    );
    const floorGeo = trackGeo(new THREE.CircleGeometry(20, 64));
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.85;
    floor.receiveShadow = !isSoftwareGl;
    scene.add(floor);

    const polarGrid = new THREE.PolarGridHelper(
      10.4,
      16,
      5,
      64,
      0x3478f6,
      0x14283d
    );
    polarGrid.position.y = -0.82;
    trackGeo(polarGrid.geometry);
    if (Array.isArray(polarGrid.material)) {
      polarGrid.material.forEach((m) => trackMat(m));
    } else {
      trackMat(polarGrid.material);
    }
    scene.add(polarGrid);

    const orbitRadius = 6.2;
    const ringRadii = [3.15, orbitRadius, 8.85];
    const orbitTrackMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x14283d,
        emissive: 0x0b192b,
        emissiveIntensity: 0.75,
        roughness: 0.3,
        metalness: 0.82,
      })
    );
    ringRadii.forEach((r, idx) => {
      const tGeo = trackGeo(
        new THREE.TorusGeometry(r, idx === 1 ? 0.032 : 0.022, 12, 96)
      );
      const track = new THREE.Mesh(tGeo, orbitTrackMat);
      track.rotation.x = Math.PI / 2;
      track.position.y = idx === 1 ? -0.66 : -0.78;
      scene.add(track);
    });

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const titaniumMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc7d2de,
        emissive: 0x0b1930,
        emissiveIntensity: 0.28,
        metalness: 0.88,
        roughness: 0.2,
      })
    );
    const cyanCollarMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x00d9ff,
        emissive: 0x006680,
        emissiveIntensity: 0.45,
        metalness: 0.88,
        roughness: 0.16,
      })
    );
    const slateMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b1930,
        metalness: 0.58,
        roughness: 0.35,
      })
    );
    const coreCrystalMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x35e6ff,
        emissive: 0x00d9ff,
        emissiveIntensity: 1.15,
        metalness: 0.42,
        roughness: 0.14,
      })
    );
    const blueGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x3478f6,
        emissive: 0x0b1930,
        emissiveIntensity: 1.0,
        metalness: 0.55,
        roughness: 0.2,
      })
    );

    const corePedestal = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.68, 2.04, 0.38, 36)),
      slateMat
    );
    corePedestal.position.y = -0.62;
    corePedestal.castShadow = !isSoftwareGl;
    corePedestal.receiveShadow = !isSoftwareGl;
    coreGroup.add(corePedestal);

    const coreCollar = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.56, 0.06, 16, 64)),
      cyanCollarMat
    );
    coreCollar.rotation.x = Math.PI / 2;
    coreCollar.position.y = -0.42;
    coreGroup.add(coreCollar);

    const crystalMesh = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.92, 0)),
      coreCrystalMat
    );
    crystalMesh.position.y = 0.96;
    crystalMesh.castShadow = !isSoftwareGl;
    coreGroup.add(crystalMesh);

    const gyroRingOuter = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.48, 0.055, 16, 64)),
      cyanCollarMat
    );
    gyroRingOuter.position.y = 0.96;
    gyroRingOuter.rotation.set(0.45, 0.2, 0);
    coreGroup.add(gyroRingOuter);

    const gyroRingInner = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.18, 0.04, 16, 64)),
      blueGlowMat
    );
    gyroRingInner.position.y = 0.96;
    gyroRingInner.rotation.set(-0.55, 0.4, 0.35);
    coreGroup.add(gyroRingInner);

    const beamMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x35e6ff,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
      })
    );
    const coreBeam = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.46, 1.15, 2.8, 28, 1, true)),
      beamMat
    );
    coreBeam.position.y = 0.85;
    coreGroup.add(coreBeam);

    const steppedTrimRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.05, 0.025, 12, 72)),
      titaniumMat
    );
    steppedTrimRing.rotation.x = Math.PI / 2;
    steppedTrimRing.position.y = -0.8;
    coreGroup.add(steppedTrimRing);

    const hubProxies: THREE.Mesh[] = [];
    const pulseBeads: Array<{
      mesh: THREE.Mesh;
      curve: THREE.CatmullRomCurve3;
      offset: number;
    }> = [];
    const pulseGeo = trackGeo(new THREE.SphereGeometry(0.08, 12, 12));
    const hubMap = new Map<
      string,
      {
        group: THREE.Group;
        emblem: THREE.Object3D;
        collarMat: THREE.MeshStandardMaterial;
        worldPos: THREE.Vector3;
      }
    >();

    nodes.forEach((node, index) => {
      const x = Math.cos(node.angle) * orbitRadius;
      const z = Math.sin(node.angle) * orbitRadius;
      const hubGroup = new THREE.Group();
      hubGroup.position.set(x, 0, z);
      scene.add(hubGroup);

      const baseDisk = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.96, 1.08, 0.28, 32)),
        slateMat
      );
      baseDisk.position.y = -0.66;
      baseDisk.castShadow = !isSoftwareGl;
      baseDisk.receiveShadow = !isSoftwareGl;
      hubGroup.add(baseDisk);

      const accentMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: node.accentHex,
          emissive: node.accentHex,
          emissiveIntensity: 0.9,
          metalness: 0.48,
          roughness: 0.2,
        })
      );

      const statusCollar = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.92, 0.044, 12, 48)),
        accentMat
      );
      statusCollar.rotation.x = Math.PI / 2;
      statusCollar.position.y = -0.51;
      hubGroup.add(statusCollar);

      const emblemGroup = new THREE.Group();
      emblemGroup.position.y = 0.42;
      hubGroup.add(emblemGroup);

      // Distinct architectural silhouette per ecosystem pillar (8 variations)
      const variant = index % 4;
      if (variant === 0) {
        const coreBox = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.66, 0.66, 0.66)),
          titaniumMat
        );
        coreBox.rotation.set(0.35, 0.45, 0);
        coreBox.castShadow = !isSoftwareGl;
        const halo = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.64, 0.036, 12, 36)),
          accentMat
        );
        halo.rotation.x = Math.PI / 2.4;
        emblemGroup.add(coreBox, halo);
      } else if (variant === 1) {
        const pillarA = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.18, 0.22, 0.86, 20)),
          titaniumMat
        );
        pillarA.position.x = -0.22;
        pillarA.castShadow = !isSoftwareGl;
        const pillarB = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.18, 0.22, 0.62, 20)),
          accentMat
        );
        pillarB.position.set(0.22, -0.12, 0);
        pillarB.castShadow = !isSoftwareGl;
        emblemGroup.add(pillarA, pillarB);
      } else if (variant === 2) {
        const prism = new THREE.Mesh(
          trackGeo(new THREE.IcosahedronGeometry(0.46, 0)),
          accentMat
        );
        prism.castShadow = !isSoftwareGl;
        const guardRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.68, 0.035, 12, 36)),
          titaniumMat
        );
        guardRing.rotation.y = Math.PI / 4;
        emblemGroup.add(prism, guardRing);
      } else {
        const stepLower = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.76, 0.16, 0.76)),
          slateMat
        );
        stepLower.position.y = -0.24;
        const stepUpper = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.48, 0.48, 0.48)),
          accentMat
        );
        stepUpper.position.y = 0.08;
        stepUpper.rotation.y = Math.PI / 4;
        stepUpper.castShadow = !isSoftwareGl;
        const capRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.58, 0.03, 12, 36)),
          titaniumMat
        );
        capRing.rotation.x = Math.PI / 3;
        emblemGroup.add(stepLower, stepUpper, capRing);
      }

      const labelTexture = createHubLabelTexture(
        node.number,
        node.shortLabel,
        node.accentCss
      );
      if (labelTexture) {
        texturesToDispose.push(labelTexture);
        const spriteMat = trackMat(
          new THREE.SpriteMaterial({
            map: labelTexture,
            transparent: true,
            depthTest: false,
          })
        );
        const labelSprite = new THREE.Sprite(spriteMat);
        labelSprite.position.set(0, 1.48, 0);
        labelSprite.scale.set(2.38, 0.54, 1);
        labelSprite.renderOrder = 5;
        hubGroup.add(labelSprite);
      }

      const proxyMat = trackMat(
        new THREE.MeshBasicMaterial({ visible: false })
      );
      const proxy = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(1.18, 12, 12)),
        proxyMat
      );
      proxy.position.y = 0.36;
      proxy.userData = { nodeId: node.id };
      hubGroup.add(proxy);
      hubProxies.push(proxy);

      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(
          Math.cos(node.angle) * 1.52,
          -0.42,
          Math.sin(node.angle) * 1.52
        ),
        new THREE.Vector3(
          Math.cos(node.angle) * 3.6,
          -0.08,
          Math.sin(node.angle) * 3.6
        ),
        new THREE.Vector3(x * 0.84, -0.5, z * 0.84),
      ]);
      const conduitGeo = trackGeo(
        new THREE.TubeGeometry(curve, 24, 0.03, 8, false)
      );
      const conduitMesh = new THREE.Mesh(conduitGeo, accentMat);
      scene.add(conduitMesh);

      const pulseMat = trackMat(
        new THREE.MeshBasicMaterial({ color: 0xf7f9fc })
      );
      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
      pulseMesh.position.copy(curve.getPointAt((index * 0.125) % 1));
      scene.add(pulseMesh);
      pulseBeads.push({
        mesh: pulseMesh,
        curve,
        offset: index * 0.125,
      });

      // Neighbor perimeter connector arc to reinforce 360° loop
      const nextNode = nodes[(index + 1) % nodes.length];
      const nx = Math.cos(nextNode.angle) * orbitRadius;
      const nz = Math.sin(nextNode.angle) * orbitRadius;
      const midAngle = (node.angle + (index === nodes.length - 1 ? Math.PI * 2 : nextNode.angle)) / 2;
      const arcCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, -0.56, z),
        new THREE.Vector3(
          Math.cos(midAngle) * (orbitRadius + 0.16),
          -0.56,
          Math.sin(midAngle) * (orbitRadius + 0.16)
        ),
        new THREE.Vector3(nx, -0.56, nz),
      ]);
      const arcGeo = trackGeo(new THREE.TubeGeometry(arcCurve, 14, 0.018, 6, false));
      const arcMesh = new THREE.Mesh(arcGeo, blueGlowMat);
      scene.add(arcMesh);

      hubMap.set(node.id, {
        group: hubGroup,
        emblem: emblemGroup,
        collarMat: accentMat,
        worldPos: new THREE.Vector3(x, 0.4, z),
      });
    });

    const particleCount = isSoftwareGl ? 36 : isMobileView ? 48 : 96;
    const beaconGeo = trackGeo(new THREE.OctahedronGeometry(0.05, 0));
    const beaconMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x35e6ff,
        emissive: 0x3478f6,
        emissiveIntensity: 1.0,
        roughness: 0.2,
        metalness: 0.6,
      })
    );
    const beaconInstanced = new THREE.InstancedMesh(
      beaconGeo,
      beaconMat,
      particleCount
    );
    const dummy = new THREE.Object3D();
    for (let i = 0; i < particleCount; i++) {
      const a = (i / particleCount) * Math.PI * 2 * 3;
      const rad = 2.6 + ((i * 19) % 100) / 13.5;
      const h = -0.25 + ((i * 7) % 10) * 0.3;
      dummy.position.set(Math.cos(a) * rad, h, Math.sin(a) * rad);
      dummy.scale.setScalar(0.65 + (i % 4) * 0.22);
      dummy.updateMatrix();
      beaconInstanced.setMatrixAt(i, dummy.matrix);
    }
    beaconInstanced.instanceMatrix.needsUpdate = true;
    beaconInstanced.computeBoundingSphere();
    scene.add(beaconInstanced);

    const desiredCamPos = new THREE.Vector3().copy(defaultCamPos);
    const desiredTarget = new THREE.Vector3().copy(defaultTarget);
    const radialOffset = new THREE.Vector3();
    const camYOffset = new THREE.Vector3(0, 2.55, 0);
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    let isTransitioning = false;
    let userDragging = false;
    let disposed = false;
    let isInViewport = true;
    let pendingFrameId: number | null = null;
    let pendingTimeoutId: number | null = null;
    let lastTime = performance.now();
    let elapsedTotal = 0;
    let hasRenderedFirstFrame = false;

    const computeDesiredPose = (nodeId: string | null) => {
      if (!nodeId) {
        desiredCamPos.copy(defaultCamPos);
        desiredTarget.copy(defaultTarget);
        return;
      }
      const entry = hubMap.get(nodeId);
      if (!entry) return;
      desiredTarget.copy(entry.worldPos);
      radialOffset
        .copy(entry.worldPos)
        .setY(0)
        .normalize()
        .multiplyScalar(4.4);
      desiredCamPos
        .copy(entry.worldPos)
        .add(radialOffset)
        .add(camYOffset);
    };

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
              pendingTimeoutId = window.setTimeout(cb, 80);
            }
          };
          pendingTimeoutId = window.setTimeout(poll, 5);
          return;
        }
      }
      pendingTimeoutId = window.setTimeout(cb, 80);
    };

    const renderTick = () => {
      pendingFrameId = null;
      if (disposed || !isInViewport) return;

      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsedTotal += dt;

      if (!isSoftwareGl && !prefersReducedMotion) {
        crystalMesh.rotation.y += dt * 0.55;
        gyroRingOuter.rotation.z += dt * 0.3;
        gyroRingInner.rotation.x -= dt * 0.35;
        hubMap.forEach((entry, id) => {
          const isSelected = activeIdRef.current === id;
          entry.emblem.rotation.y += dt * (isSelected ? 1.15 : 0.42);
          const nextScale = THREE.MathUtils.damp(
            entry.emblem.scale.x,
            isSelected ? 1.24 : 1.0,
            6.5,
            dt
          );
          entry.emblem.scale.setScalar(nextScale);
          entry.collarMat.emissiveIntensity = THREE.MathUtils.damp(
            entry.collarMat.emissiveIntensity,
            isSelected ? 1.75 : 0.9,
            6.5,
            dt
          );
        });
        pulseBeads.forEach((bead) => {
          const t = (elapsedTotal * 0.38 + bead.offset) % 1;
          bead.curve.getPointAt(t, bead.mesh.position);
        });
      } else {
        hubMap.forEach((entry, id) => {
          entry.collarMat.emissiveIntensity =
            activeIdRef.current === id ? 1.7 : 0.9;
        });
      }

      if (isTransitioning && !userDragging) {
        const lambda = isSoftwareGl ? 16 : 6.0;
        const transitionDt = isSoftwareGl ? Math.max(0.12, dt * 2.5) : dt;
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          desiredCamPos.x,
          lambda,
          transitionDt
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          desiredCamPos.y,
          lambda,
          transitionDt
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          desiredCamPos.z,
          lambda,
          transitionDt
        );
        controls.target.x = THREE.MathUtils.damp(
          controls.target.x,
          desiredTarget.x,
          lambda,
          transitionDt
        );
        controls.target.y = THREE.MathUtils.damp(
          controls.target.y,
          desiredTarget.y,
          lambda,
          transitionDt
        );
        controls.target.z = THREE.MathUtils.damp(
          controls.target.z,
          desiredTarget.z,
          lambda,
          transitionDt
        );

        const settleSq = isSoftwareGl ? 0.04 : 0.002;
        if (
          camera.position.distanceToSquared(desiredCamPos) < settleSq &&
          controls.target.distanceToSquared(desiredTarget) < settleSq
        ) {
          camera.position.copy(desiredCamPos);
          controls.target.copy(desiredTarget);
          isTransitioning = false;
        }
      }

      try {
        controls.update();
        renderer.render(scene, camera);
        if (!hasRenderedFirstFrame) {
          hasRenderedFirstFrame = true;
          setSceneReady(true);
        }
      } catch {
        setWebglSupported(false);
        return;
      }

      const keepAnimating =
        ((!isSoftwareGl && !prefersReducedMotion) || isTransitioning) && isInViewport;

      if (keepAnimating && !disposed) {
        if (isSoftwareGl) {
          syncAfterDraw(renderTick);
        } else {
          pendingFrameId = requestAnimationFrame(renderTick);
        }
      }
    };

    const requestRender = () => {
      computeDesiredPose(activeIdRef.current);
      if (activeIdRef.current !== null) {
        isTransitioning = true;
      }
      if (pendingFrameId === null && !disposed && isInViewport) {
        pendingFrameId = requestAnimationFrame(renderTick);
      }
    };

    requestRenderRef.current = requestRender;
    resetViewRef.current = () => {
      onSelectRef.current(null);
      computeDesiredPose(null);
      isTransitioning = true;
      requestRender();
    };

    const handleControlStart = () => {
      userDragging = true;
      isTransitioning = false;
    };
    const handleControlEnd = () => {
      userDragging = false;
    };
    const handleControlChange = () => {
      if (pendingFrameId === null && !disposed && isInViewport) {
        pendingFrameId = requestAnimationFrame(renderTick);
      }
    };

    controls.addEventListener("start", handleControlStart);
    controls.addEventListener("end", handleControlEnd);
    controls.addEventListener("change", handleControlChange);

    let pointerDownPos = { x: 0, y: 0 };
    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const updateRaycasterFromEvent = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      return raycaster.intersectObjects(hubProxies, false);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const hits = updateRaycasterFromEvent(e);
      const hitId = hits.length
        ? (hits[0].object.userData.nodeId as string)
        : null;
      setHoveredId(hitId);
      renderer.domElement.style.cursor = hitId ? "pointer" : "grab";
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return;

      const hits = updateRaycasterFromEvent(e);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.nodeId as string;
        onSelectRef.current(hitId);
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
      requestRender();
    };

    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener(
      "webglcontextrestored",
      handleContextRestored
    );
    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);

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

    let resizeRafId: number | null = null;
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
        requestRender();
      });
    });
    resizeObserver.observe(container);

    try {
      controls.update();
      renderer.render(scene, camera);
      hasRenderedFirstFrame = true;
      setSceneReady(true);
    } catch {
      setWebglSupported(false);
    }

    requestRender();

    return () => {
      disposed = true;
      if (pendingFrameId !== null) cancelAnimationFrame(pendingFrameId);
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      if (pendingTimeoutId !== null) window.clearTimeout(pendingTimeoutId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      controls.removeEventListener("start", handleControlStart);
      controls.removeEventListener("end", handleControlEnd);
      controls.removeEventListener("change", handleControlChange);
      controlsRef.current = null;
      controls.dispose();

      renderer.domElement.removeEventListener(
        "webglcontextlost",
        handleContextLost
      );
      renderer.domElement.removeEventListener(
        "webglcontextrestored",
        handleContextRestored
      );
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      texturesToDispose.forEach((t) => t.dispose());
      envTarget?.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [nodes, viewMode]);

  const hoveredNode = hoveredId
    ? nodes.find((n) => n.id === hoveredId) ?? null
    : null;

  if (!webglSupported || contextLost || viewMode === "2d") {
    return (
      <div className="relative overflow-hidden rounded-[16px] border border-[#14283D] bg-[#07111F] p-5 sm:p-8 lg:p-10">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(52,120,246,0.18), transparent 55%), radial-gradient(circle at 20% 80%, rgba(53,230,255,0.1), transparent 50%)",
          }}
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="flex w-full max-w-[820px] flex-wrap items-center justify-between gap-3">
            <div className="text-left">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#35E6FF]">
                360° Connected Ecosystem Map
              </p>
              <p className="mt-1 max-w-lg text-xs sm:text-sm text-[#C5D0DC]">
                Select any of the 8 capability hubs below to inspect deliverables
                and jump directly to its service page.
              </p>
            </div>

            {webglSupported && !contextLost && (
              <button
                type="button"
                onClick={() => {
                  setSceneReady(false);
                  setViewMode("3d");
                }}
                className="inline-flex min-h-[44px] sm:min-h-0 items-center rounded-md border border-[#14283D] bg-[#0B192B] px-3 py-1.5 text-xs font-semibold text-[#F7F9FC] transition-colors hover:border-[#35E6FF] hover:bg-[#14283D] whitespace-nowrap"
              >
                Switch to 3D View
              </button>
            )}
          </div>

          <div className="relative mt-5 w-full max-w-[880px]">
            <svg
              viewBox="0 0 880 390"
              className="w-full h-auto"
              role="img"
              aria-label="PTS 8-stage 360 degree service ecosystem diagram"
            >
              <defs>
                <radialGradient id="ptsCoreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#3478F6" stopOpacity="0.45" />
                  <stop offset="65%" stopColor="#35E6FF" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#07111F" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="440" cy="195" r="175" fill="url(#ptsCoreGlow)" />
              <circle
                cx="440"
                cy="195"
                r="142"
                fill="none"
                stroke="#14283D"
                strokeWidth="1.2"
                strokeDasharray="4 6"
              />
              <circle
                cx="440"
                cy="195"
                r="86"
                fill="none"
                stroke="#C5D0DC"
                strokeOpacity="0.4"
                strokeWidth="1"
              />

              {nodes.map((node, index) => {
                const rad = (index / nodes.length) * Math.PI * 2 - Math.PI / 2;
                const nx = 440 + Math.cos(rad) * 265;
                const ny = 195 + Math.sin(rad) * 130;
                const isSelected = activeId === node.id;
                const labelAnchor =
                  Math.abs(Math.cos(rad)) < 0.25
                    ? "middle"
                    : Math.cos(rad) > 0
                    ? "start"
                    : "end";
                const labelX =
                  labelAnchor === "middle"
                    ? nx
                    : labelAnchor === "start"
                    ? nx + 18
                    : nx - 18;
                const labelY =
                  Math.abs(Math.cos(rad)) < 0.25
                    ? Math.sin(rad) < 0
                      ? ny - 18
                      : ny + 26
                    : ny + 4;

                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectNode(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectNode(node.id);
                      }
                    }}
                    className="cursor-pointer"
                  >
                    <line
                      x1="440"
                      y1="195"
                      x2={nx}
                      y2={ny}
                      stroke={isSelected ? node.accentCss : "#14283D"}
                      strokeWidth={isSelected ? "2.4" : "1.4"}
                      strokeOpacity={isSelected ? "0.95" : "0.75"}
                    />
                    <circle
                      cx={nx}
                      cy={ny}
                      r={isSelected ? 14 : 11}
                      fill="#07111F"
                      stroke={node.accentCss}
                      strokeWidth={isSelected ? "2.5" : "1.8"}
                    />
                    <circle cx={nx} cy={ny} r={4.5} fill={node.accentCss} />
                    <text
                      x={labelX}
                      y={labelY}
                      textAnchor={labelAnchor}
                      fill={isSelected ? "#F7F9FC" : "#C5D0DC"}
                      fontSize="12.5"
                      fontWeight="700"
                    >
                      {node.number} {node.shortLabel}
                    </text>
                  </g>
                );
              })}

              <circle
                cx="440"
                cy="195"
                r="46"
                fill="#0B192B"
                stroke="#35E6FF"
                strokeWidth="2"
              />
              <text
                x="440"
                y="190"
                textAnchor="middle"
                fill="#F7F9FC"
                fontSize="15"
                fontWeight="800"
              >
                PTS
              </text>
              <text
                x="440"
                y="209"
                textAnchor="middle"
                fill="#35E6FF"
                fontSize="11"
                fontWeight="700"
                letterSpacing="1.6"
              >
                360° CORE
              </text>
            </svg>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {nodes.map((node) => {
                const selected = activeId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => onSelectNode(node.id)}
                    className={`flex items-center gap-3 rounded-[10px] border px-4 py-3 text-left transition-colors ${
                      selected
                        ? "border-[#35E6FF] bg-[#14283D] text-[#F7F9FC]"
                        : "border-[#14283D] bg-[#0B192B] text-[#C5D0DC] hover:border-[#35E6FF]/70 hover:text-[#F7F9FC]"
                    }`}
                  >
                    <span
                      className="h-2 w-2 rotate-45 shrink-0"
                      style={{ backgroundColor: node.accentCss }}
                    />
                    <span className="min-w-0">
                      <span className="block font-mono text-xs text-[#35E6FF] tabular-nums">
                        {node.number}
                      </span>
                      <span className="block truncate text-xs font-semibold text-[#F7F9FC]">
                        {node.shortLabel}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const activeIndex = nodes.findIndex((n) => n.id === activeId);
  const currentActiveNode = activeIndex >= 0 ? nodes[activeIndex] : null;

  const cycleNode = (delta: number) => {
    const baseIdx = activeIndex >= 0 ? activeIndex : 0;
    const nextIdx = (baseIdx + delta + nodes.length) % nodes.length;
    onSelectNode(nodes[nextIdx].id);
  };

  return (
    <div
      className="relative overflow-hidden rounded-[16px] border border-[#14283D] bg-[#07111F]"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          cycleNode(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          cycleNode(-1);
        }
      }}
    >
      {/* Pure Unobstructed 3D WebGL Viewport */}
      <div className="relative h-[340px] w-full sm:h-[390px] lg:h-[430px]">
        {!sceneReady && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(52,120,246,0.22),rgba(7,17,31,0.96)_65%)]"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
              Initializing 360° 3D Ecosystem
            </span>
          </div>
        )}

        <div
          ref={containerRef}
          className="h-full w-full"
          aria-label="Interactive 3D Pawar Technology Services Ecosystem"
        />

        {/* Subtle Corner Hint Over Non-Active Corner Space (Never blocks 3D nodes) */}
        <div className="pointer-events-none absolute left-3.5 top-3 z-[2] hidden rounded-md border border-[#14283D] bg-[#040A13]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8] sm:inline-flex">
          Drag to orbit · Scroll to zoom · Click pillar
        </div>

        {hoveredNode && (
          <div className="pointer-events-none absolute left-1/2 top-3 z-[3] -translate-x-1/2 rounded-md border border-[#00D9FF]/60 bg-[#040A13]/95 px-3 py-1.5 text-xs font-semibold text-[#F7F9FC] shadow-lg">
            <span className="mr-1.5 font-mono text-[#35E6FF]">
              {hoveredNode.number}
            </span>
            {hoveredNode.title}
          </div>
        )}
      </div>

      {/* Dedicated Control Dock Below Canvas (0% Canvas Occlusion) */}
      <div className="pts-3d-dock border-t border-[#14283D] bg-[#0B192B] px-3.5 py-3 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#35E6FF] tabular-nums">
              {currentActiveNode
                ? `Focused · ${currentActiveNode.number} ${currentActiveNode.shortLabel}`
                : "360° Overview · 8 Connected Pillars"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => cycleNode(-1)}
              aria-label="Previous ecosystem pillar"
              className="min-h-[44px] sm:min-h-[34px] rounded-md border border-[#1E3A5F] bg-[#07111F] px-2.5 py-1 font-mono text-xs font-semibold text-[#C5D0DC] transition-colors hover:border-[#35E6FF] hover:text-[#F7F9FC] whitespace-nowrap"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => cycleNode(1)}
              aria-label="Next ecosystem pillar"
              className="min-h-[44px] sm:min-h-[34px] rounded-md border border-[#1E3A5F] bg-[#07111F] px-2.5 py-1 font-mono text-xs font-semibold text-[#C5D0DC] transition-colors hover:border-[#35E6FF] hover:text-[#F7F9FC] whitespace-nowrap"
            >
              Next →
            </button>
            <button
              type="button"
              onClick={() => setAutoOrbit((prev) => !prev)}
              aria-pressed={autoOrbit}
              className={`min-h-[44px] sm:min-h-[34px] rounded-md border px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                autoOrbit
                  ? "border-[#00D9FF]/60 bg-[#07111F] text-[#35E6FF]"
                  : "border-[#1E3A5F] bg-[#07111F] text-[#94A3B8] hover:text-white"
              }`}
            >
              {autoOrbit ? "Pause Orbit" : "Resume Orbit"}
            </button>
            {activeId && (
              <button
                type="button"
                onClick={() => resetViewRef.current()}
                className="min-h-[44px] sm:min-h-[34px] rounded-md border border-[#1E3A5F] bg-[#14283D] px-3 py-1 text-xs font-semibold text-[#F7F9FC] transition-colors hover:border-[#35E6FF] whitespace-nowrap"
              >
                Reset View
              </button>
            )}
            <button
              type="button"
              onClick={() => setViewMode("2d")}
              className="min-h-[44px] sm:min-h-[34px] rounded-md border border-[#1E3A5F] bg-[#07111F] px-3 py-1 text-xs font-semibold text-[#C5D0DC] transition-colors hover:border-[#35E6FF] hover:text-[#F7F9FC] whitespace-nowrap"
            >
              2D Map
            </button>
            <button
              type="button"
              onClick={() => setDockCollapsed((prev) => !prev)}
              aria-expanded={!dockCollapsed}
              className="min-h-[44px] sm:min-h-[34px] rounded-md border border-[#1E3A5F] bg-[#07111F] px-3 py-1 text-xs font-semibold text-[#C5D0DC] transition-colors hover:border-[#35E6FF] hover:text-[#F7F9FC] whitespace-nowrap"
            >
              {dockCollapsed ? "Show Hubs" : "Hide Dock"}
            </button>
          </div>
        </div>

        {!dockCollapsed && (
          <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-8">
            {nodes.map((node) => {
              const isSelected = activeId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelectNode(isSelected ? null : node.id)}
                  className={`inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition-colors ${
                    isSelected
                      ? "border-[#35E6FF] bg-[#3478F6]/25 text-[#F7F9FC] shadow-[0_0_0_1px_rgba(53,230,255,0.25)]"
                      : "border-[#14283D] bg-[#07111F] text-[#C5D0DC] hover:border-[#35E6FF]/70 hover:text-[#F7F9FC]"
                  }`}
                >
                  <span
                    className="h-2 w-2 rotate-45 shrink-0"
                    style={{ backgroundColor: node.accentCss }}
                  />
                  <span className="font-mono text-[11px] text-[#35E6FF] tabular-nums">
                    {node.number}
                  </span>
                  <span className="truncate">{node.shortLabel}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
