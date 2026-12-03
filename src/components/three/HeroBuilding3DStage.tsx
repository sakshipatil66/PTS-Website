import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface HeroBuilding3DStageProps {
  desktopImage: string;
  mobileImage: string;
  isActive: boolean;
  isMobile: boolean;
  prefersReducedMotion: boolean;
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

function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Pronounced architectural 3D depth profiles matched to:
 * - Desktop: pts_corporate_hq_desktop_1796199302200.jpg (1376x768)
 * - Mobile:  pts_corporate_hq_mobile_1796199302626.jpg (768x1376)
 */
function getDesktopDepth(uImg: number, vImg: number): number {
  const vTop = 1 - vImg;

  // Ground plaza / street slopes smoothly forward toward camera
  const groundBlend = smoothstep(0.60, 0.94, vTop);
  const plazaZ = -5.2 + groundBlend * 8.4;

  // Crisp planar architectural Z-rake across facade: left corner at -5.8 advancing linearly to +3.2 on right
  const facadeT = clamp01((uImg - 0.405) / (1.0 - 0.405));
  const buildingZ = -5.8 + facadeT * 9.0;

  // Left horizon street smoothly joins building base depth with zero sudden Z cliff
  const horizonT = smoothstep(0.54, 0.94, vTop);
  const leftStreetZ = -9.0 + horizonT * 11.8;
  const sideMask = smoothstep(0.395, 0.445, uImg);

  const upperZ = THREE.MathUtils.lerp(leftStreetZ, buildingZ, sideMask);
  return THREE.MathUtils.lerp(upperZ, plazaZ, groundBlend);
}

function getMobileTowerDepth(_uImg: number, vImg: number): number {
  const vTop = 1 - vImg;
  const groundBlend = smoothstep(0.76, 0.96, vTop);
  // Crisp flat rigid glass tower facade (+1.55) seamlessly meeting sloped foreground courtyard (+3.3)
  return 1.55 + groundBlend * 1.75;
}

function buildSkyBackdropTexture(
  img: HTMLImageElement,
  mobile: boolean,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const srcW = img.naturalWidth || img.width;
  const srcH = img.naturalHeight || img.height;

  const skyCanvas = document.createElement("canvas");
  skyCanvas.width = mobile ? 512 : 768;
  skyCanvas.height = mobile ? 768 : 480;
  const skyCtx = skyCanvas.getContext("2d")!;

  if (!mobile) {
    const sliceW = Math.round(srcW * 0.37);
    skyCtx.drawImage(
      img,
      0,
      0,
      sliceW,
      srcH,
      0,
      0,
      skyCanvas.width * 0.5,
      skyCanvas.height
    );

    skyCtx.save();
    skyCtx.translate(skyCanvas.width, 0);
    skyCtx.scale(-1, 1);
    skyCtx.drawImage(
      img,
      0,
      0,
      sliceW,
      srcH,
      0,
      0,
      skyCanvas.width * 0.5,
      skyCanvas.height
    );
    skyCtx.restore();
  } else {
    const skyGrad = skyCtx.createLinearGradient(0, 0, 0, skyCanvas.height);
    skyGrad.addColorStop(0.0, "#0b2447");
    skyGrad.addColorStop(0.32, "#133159");
    skyGrad.addColorStop(0.48, "#284162");
    skyGrad.addColorStop(0.56, "#4d4c5c");
    skyGrad.addColorStop(0.64, "#1d2b40");
    skyGrad.addColorStop(1.0, "#07101c");
    skyCtx.fillStyle = skyGrad;
    skyCtx.fillRect(0, 0, skyCanvas.width, skyCanvas.height);

    skyCtx.save();
    skyCtx.globalAlpha = 0.55;
    skyCtx.filter = "blur(12px)";
    skyCtx.drawImage(
      img,
      0,
      0,
      Math.round(srcW * 0.17),
      Math.round(srcH * 0.56),
      0,
      0,
      skyCanvas.width * 0.55,
      skyCanvas.height * 0.65
    );
    skyCtx.drawImage(
      img,
      Math.round(srcW * 0.83),
      0,
      Math.round(srcW * 0.17),
      Math.round(srcH * 0.56),
      skyCanvas.width * 0.45,
      0,
      skyCanvas.width * 0.55,
      skyCanvas.height * 0.65
    );
    skyCtx.restore();
  }

  const skyTexture = new THREE.CanvasTexture(skyCanvas);
  skyTexture.colorSpace = THREE.SRGBColorSpace;
  skyTexture.anisotropy = maxAnisotropy;
  skyTexture.needsUpdate = true;
  return skyTexture;
}

function createReturnFacadeTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, "#0d1b2f");
  grad.addColorStop(0.55, "#102138");
  grad.addColorStop(1, "#08121f");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const cols = 10;
  const rows = 8;
  const cellW = canvas.width / cols;
  const cellH = canvas.height / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cellW + 4;
      const y = r * cellH + 5;
      const w = cellW - 8;
      const h = cellH - 10;

      const paneGrad = ctx.createLinearGradient(x, y, x, y + h);
      const isWarm = r >= 1 && r <= 6 && (c + r) % 3 !== 0;
      if (isWarm) {
        paneGrad.addColorStop(0, "rgba(24, 48, 78, 0.94)");
        paneGrad.addColorStop(0.66, "rgba(56, 74, 98, 0.88)");
        paneGrad.addColorStop(1, "rgba(138, 112, 78, 0.54)");
      } else {
        paneGrad.addColorStop(0, "rgba(16, 34, 58, 0.96)");
        paneGrad.addColorStop(1, "rgba(10, 24, 42, 0.96)");
      }
      ctx.fillStyle = paneGrad;
      ctx.fillRect(x, y, w, h);

      ctx.strokeStyle = "rgba(96, 138, 184, 0.24)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, w, h);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function createSubdividedQuadGeometry(
  topLeft: THREE.Vector3,
  topRight: THREE.Vector3,
  bottomLeft: THREE.Vector3,
  bottomRight: THREE.Vector3,
  segX = 8,
  segY = 12,
  flipWinding = false
): THREE.BufferGeometry {
  const cols = segX + 1;
  const rows = segY + 1;
  const positions = new Float32Array(cols * rows * 3);
  const uvs = new Float32Array(cols * rows * 2);
  const indices: number[] = [];

  const tmpTop = new THREE.Vector3();
  const tmpBot = new THREE.Vector3();
  const tmpPos = new THREE.Vector3();

  for (let iy = 0; iy < rows; iy++) {
    const v = iy / segY;
    for (let ix = 0; ix < cols; ix++) {
      const u = ix / segX;
      tmpTop.lerpVectors(topLeft, topRight, u);
      tmpBot.lerpVectors(bottomLeft, bottomRight, u);
      tmpPos.lerpVectors(tmpBot, tmpTop, v);

      const idx = iy * cols + ix;
      positions[idx * 3] = tmpPos.x;
      positions[idx * 3 + 1] = tmpPos.y;
      positions[idx * 3 + 2] = tmpPos.z;
      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = v;
    }
  }

  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iy * cols + ix;
      const b = a + 1;
      const c = (iy + 1) * cols + ix;
      const d = c + 1;
      if (flipWinding) {
        indices.push(a, d, b, a, c, d);
      } else {
        indices.push(a, b, d, a, d, c);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

type ShaderLayerMode = "desktop-main" | "mobile-tower" | "mobile-midground";

function createArchitecturalShaderMaterial(
  map: THREE.Texture,
  mode: ShaderLayerMode
): THREE.ShaderMaterial {
  const modeInt =
    mode === "desktop-main" ? 0 : mode === "mobile-tower" ? 1 : 2;

  return new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: map },
      uMode: { value: modeInt },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform int uMode;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vec4 texel = texture2D(uMap, clamp(vUv, 0.001, 0.999));
        float u = vUv.x;
        float vTop = 1.0 - vUv.y;
        float alpha = 1.0;

        if (uMode == 0) {
          float roofU = 0.651 - 0.655 * vTop;
          float leftWallU = 0.409 + clamp((vTop - 0.369) / (0.715 - 0.369), 0.0, 1.0) * 0.018;
          float edgeU = vTop < 0.369 ? roofU : leftWallU;

          if (u < edgeU && vTop < 0.715) {
            float skyCut = 1.0 - smoothstep(0.0, 0.0032, edgeU - u);
            float horizonKeep = smoothstep(0.54, 0.68, vTop);
            alpha = max(skyCut, horizonKeep);
          }
        } else if (uMode == 1) {
          float inLeft = smoothstep(0.1835, 0.1875, u);
          float inRight = 1.0 - smoothstep(0.8125, 0.8165, u);
          float inTop = smoothstep(0.262, 0.266, vTop);
          float towerAlpha = inLeft * inRight * inTop;
          float courtyardAlpha = smoothstep(0.77, 0.82, vTop);
          alpha = max(towerAlpha, courtyardAlpha);
        } else {
          float inLeft = smoothstep(0.183, 0.188, u);
          float inRight = 1.0 - smoothstep(0.812, 0.817, u);
          float inTop = smoothstep(0.261, 0.267, vTop);
          float outsideTower = 1.0 - (inLeft * inRight * inTop);
          float horizonAlpha = smoothstep(0.44, 0.51, vTop);
          alpha = horizonAlpha * outsideTower;
        }

        if (alpha < 0.015) discard;

        vec3 color = texel.rgb;

        if (uMode != 2) {
          // Dynamic sky Fresnel & sun-angle reflection shifting visibly across glass windows during 3D orbit
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          vec3 nrm = normalize(vWorldNormal);
          float ndotv = clamp(dot(nrm, viewDir), 0.0, 1.0);
          float fresnel = pow(1.0 - ndotv, 2.0);

          float glassMask = smoothstep(0.02, 0.14, color.b - color.r * 0.72) * smoothstep(0.10, 0.36, vUv.y);
          vec3 twilightSky = vec3(0.26, 0.54, 0.90);
          color += twilightSky * fresnel * glassMask * 0.45;
        }

        gl_FragColor = vec4(color, alpha);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: true,
  });
}

function createProjectedPlaneGeometry(
  segX: number,
  segY: number,
  planeW: number,
  planeH: number,
  yOffset: number,
  camDist: number,
  depthFn: (uImg: number, vImg: number) => number
): THREE.BufferGeometry {
  const cols = segX + 1;
  const rows = segY + 1;
  const positions = new Float32Array(cols * rows * 3);
  const uvs = new Float32Array(cols * rows * 2);
  const indices: number[] = [];

  for (let iy = 0; iy < rows; iy++) {
    const vImg = iy / segY;
    for (let ix = 0; ix < cols; ix++) {
      const uImg = ix / segX;

      const z = depthFn(uImg, vImg);
      const rayScale = (camDist - z) / camDist;

      const x0 = (uImg - 0.5) * planeW;
      const y0 = (vImg - 0.5) * planeH + yOffset;

      const vIdx = iy * cols + ix;
      positions[vIdx * 3] = x0 * rayScale;
      positions[vIdx * 3 + 1] = y0 * rayScale;
      positions[vIdx * 3 + 2] = z;

      uvs[vIdx * 2] = uImg;
      uvs[vIdx * 2 + 1] = vImg;
    }
  }

  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iy * cols + ix;
      const b = a + 1;
      const c = (iy + 1) * cols + ix;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export default function HeroBuilding3DStage({
  desktopImage,
  mobileImage,
  isActive,
  isMobile,
  prefersReducedMotion,
  className = "",
}: HeroBuilding3DStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isActiveRef = useRef(isActive);
  const isMobileRef = useRef(isMobile);

  const [webglReady, setWebglReady] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const webglReadyRef = useRef(false);

  const rebuildSceneRef = useRef<(() => void) | null>(null);
  const resumeLoopRef = useRef<(() => void) | null>(null);
  const handleActiveChangeRef = useRef<((active: boolean) => void) | null>(null);

  useEffect(() => {
    isActiveRef.current = isActive;
    handleActiveChangeRef.current?.(isActive);
    if (isActive) {
      resumeLoopRef.current?.();
    }
  }, [isActive]);

  useEffect(() => {
    if (isMobileRef.current !== isMobile) {
      isMobileRef.current = isMobile;
      rebuildSceneRef.current?.();
    }
  }, [isMobile]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    webglReadyRef.current = false;
    setWebglReady(false);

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

    const initW = Math.max(1, container.clientWidth);
    const initH = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(
      isSoftwareGl
        ? 1
        : Math.min(window.devicePixelRatio || 1, isMobileRef.current ? 1.5 : 2)
    );
    renderer.setSize(initW, initH, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x040a13, 1);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const scene = new THREE.Scene();
    const camDist = 11.2;
    const fovDeg = 38;
    const camera = new THREE.PerspectiveCamera(fovDeg, initW / initH, 0.2, 90);

    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    const _pivot = new THREE.Vector3();
    const _baseCamPos = new THREE.Vector3(0, 0, camDist);
    const _baseLookPos = new THREE.Vector3(0, 0, 0);
    const _offsetCam = new THREE.Vector3();
    const _offsetLook = new THREE.Vector3();
    const _euler = new THREE.Euler(0, 0, 0, "YXZ");
    const _camPos = new THREE.Vector3();
    const _lookPos = new THREE.Vector3();
    let frustumWCurrent = 12;

    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];
    const disposableTexs: THREE.Texture[] = [];

    const clearSceneObjects = () => {
      while (sceneGroup.children.length > 0) {
        sceneGroup.remove(sceneGroup.children[0]);
      }
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      disposableTexs.forEach((t) => t.dispose());
      disposableGeos.length = 0;
      disposableMats.length = 0;
      disposableTexs.length = 0;
    };

    const imageCache: Record<"desktop" | "mobile", HTMLImageElement | null> = {
      desktop: null,
      mobile: null,
    };
    let disposed = false;

    const loadImg = (src: string): Promise<HTMLImageElement> =>
      new Promise((resolve, reject) => {
        const img = new window.Image();
        img.decoding = "async";
        img.referrerPolicy = "no-referrer";
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });

    const buildArchitectureForViewport = () => {
      if (disposed) return;
      const mobileMode = isMobileRef.current;
      const img = mobileMode ? imageCache.mobile : imageCache.desktop;
      if (!img) {
        const targetSrc = mobileMode ? mobileImage : desktopImage;
        loadImg(targetSrc)
          .then((loaded) => {
            if (disposed) return;
            imageCache[mobileMode ? "mobile" : "desktop"] = loaded;
            buildArchitectureForViewport();
          })
          .catch(() => {
            if (!disposed) setWebglSupported(false);
          });
        return;
      }

      const viewW = Math.max(1, container.clientWidth);
      const viewH = Math.max(1, container.clientHeight);
      const viewAspect = viewW / viewH;
      const imgAspect =
        (img.naturalWidth || img.width) /
        Math.max(1, img.naturalHeight || img.height);

      const frustumH = 2 * camDist * Math.tan((fovDeg * Math.PI) / 360);
      const frustumW = frustumH * viewAspect;
      frustumWCurrent = frustumW;

      // Generous overscan ensures continuous left-to-right architectural pan never exposes canvas edges
      const overscanScale = mobileMode ? 1.26 : 1.24;
      let planeW: number;
      let planeH: number;
      let yOffset = 0;

      if (viewAspect >= imgAspect) {
        planeW = frustumW * overscanScale;
        planeH = planeW / imgAspect;
        yOffset = mobileMode ? 0 : -(planeH - frustumH) * 0.5;
      } else {
        planeH = frustumH * overscanScale;
        planeW = planeH * imgAspect;
        yOffset = 0;
      }

      clearSceneObjects();

      const mainTexture = new THREE.Texture(img);
      mainTexture.colorSpace = THREE.SRGBColorSpace;
      mainTexture.anisotropy = maxAnisotropy;
      mainTexture.wrapS = THREE.ClampToEdgeWrapping;
      mainTexture.wrapT = THREE.ClampToEdgeWrapping;
      mainTexture.needsUpdate = true;

      const skyTexture = buildSkyBackdropTexture(img, mobileMode, maxAnisotropy);
      const returnFacadeTex = createReturnFacadeTexture(maxAnisotropy);
      disposableTexs.push(mainTexture, skyTexture, returnFacadeTex);

      const projectPoint = (uImg: number, vImg: number, z: number) => {
        const scale = (camDist - z) / camDist;
        return new THREE.Vector3(
          (uImg - 0.5) * planeW * scale,
          (vImg - 0.5) * planeH * scale + yOffset * scale,
          z
        );
      };

      // Layer 1: Deep Distant Sky & Skyline Backdrop (z = -24 for unmistakable parallax)
      const skyScale = (camDist - -24) / camDist;
      const skyGeo = new THREE.PlaneGeometry(
        planeW * skyScale * 1.9,
        planeH * skyScale * 1.75
      );
      const skyMat = new THREE.MeshBasicMaterial({
        map: skyTexture,
        depthWrite: false,
      });
      const skyMesh = new THREE.Mesh(skyGeo, skyMat);
      skyMesh.position.set(0, yOffset * skyScale, -24);
      sceneGroup.add(skyMesh);
      disposableGeos.push(skyGeo);
      disposableMats.push(skyMat);

      if (!mobileMode) {
        // DESKTOP 3D ARCHITECTURAL CORPORATE BUILDING
        const bldgGeo = createProjectedPlaneGeometry(
          112,
          72,
          planeW,
          planeH,
          yOffset,
          camDist,
          getDesktopDepth
        );
        const bldgMat = createArchitecturalShaderMaterial(
          mainTexture,
          "desktop-main"
        );
        sceneGroup.add(new THREE.Mesh(bldgGeo, bldgMat));
        disposableGeos.push(bldgGeo);
        disposableMats.push(bldgMat);

        // Deep 3D Extruded Left Return Curtain Wall (swings wide into view during side orbit)
        const pTopFront = projectPoint(
          0.409,
          1 - 0.369,
          getDesktopDepth(0.409, 1 - 0.369)
        );
        const pBotFront = projectPoint(
          0.427,
          1 - 0.715,
          getDesktopDepth(0.427, 1 - 0.715)
        );
        const pTopBack = pTopFront
          .clone()
          .add(new THREE.Vector3(-2.15, -0.48, -4.8));
        const pBotBack = pBotFront
          .clone()
          .add(new THREE.Vector3(-2.15, 0.1, -4.8));

        const retGeo = createSubdividedQuadGeometry(
          pTopBack,
          pTopFront,
          pBotBack,
          pBotFront,
          10,
          14,
          false
        );
        const retMat = new THREE.MeshBasicMaterial({
          map: returnFacadeTex,
          side: THREE.DoubleSide,
        });
        sceneGroup.add(new THREE.Mesh(retGeo, retMat));
        disposableGeos.push(retGeo);
        disposableMats.push(retMat);

        // Deep 3D Roof Parapet Slab along sloping roofline
        const pRoofRightFront = projectPoint(
          0.651,
          1.0,
          getDesktopDepth(0.651, 1.0)
        );
        const pRoofRightBack = pRoofRightFront
          .clone()
          .add(new THREE.Vector3(-2.15, -0.72, -4.8));
        const roofGeo = createSubdividedQuadGeometry(
          pTopBack,
          pRoofRightBack,
          pTopFront,
          pRoofRightFront,
          10,
          8,
          false
        );
        const roofMat = new THREE.MeshBasicMaterial({
          color: 0x162538,
          side: THREE.DoubleSide,
        });
        sceneGroup.add(new THREE.Mesh(roofGeo, roofMat));
        disposableGeos.push(roofGeo);
        disposableMats.push(roofMat);

        // Orbit pivot anchored behind PAWAR TECHNOLOGY SERVICES on the glass curtain wall
        _pivot.copy(projectPoint(0.73, 0.68, 0.5));
      } else {
        // MOBILE 3D ARCHITECTURAL CORPORATE TOWER
        const midGeo = createProjectedPlaneGeometry(
          48,
          64,
          planeW,
          planeH,
          yOffset,
          camDist,
          (_u, v) => -4.6 + smoothstep(0.68, 0.98, 1 - v) * 6.4
        );
        const midMat = createArchitecturalShaderMaterial(
          mainTexture,
          "mobile-midground"
        );
        sceneGroup.add(new THREE.Mesh(midGeo, midMat));
        disposableGeos.push(midGeo);
        disposableMats.push(midMat);

        const towerGeo = createProjectedPlaneGeometry(
          64,
          96,
          planeW,
          planeH,
          yOffset,
          camDist,
          getMobileTowerDepth
        );
        const towerMat = createArchitecturalShaderMaterial(
          mainTexture,
          "mobile-tower"
        );
        sceneGroup.add(new THREE.Mesh(towerGeo, towerMat));
        disposableGeos.push(towerGeo);
        disposableMats.push(towerMat);

        // Deep 3.6-unit 3D Left & Right Tower Side Return Walls
        const makeTowerSideWall = (uEdge: number, flipWinding: boolean) => {
          const zEdge = getMobileTowerDepth(uEdge, 0.5);
          const topP = projectPoint(uEdge, 1 - 0.264, zEdge);
          const botP = projectPoint(uEdge, 1 - 0.79, zEdge);
          const backOffset = new THREE.Vector3(0, 0, -3.65);
          const topB = topP.clone().add(backOffset);
          const botB = botP.clone().add(backOffset);

          const geo = createSubdividedQuadGeometry(
            topB,
            topP,
            botB,
            botP,
            10,
            16,
            flipWinding
          );
          const mat = new THREE.MeshBasicMaterial({
            map: returnFacadeTex,
            side: THREE.DoubleSide,
          });
          sceneGroup.add(new THREE.Mesh(geo, mat));
          disposableGeos.push(geo);
          disposableMats.push(mat);
        };

        makeTowerSideWall(0.185, false);
        makeTowerSideWall(0.815, true);

        const zCrown = getMobileTowerDepth(0.5, 1 - 0.264);
        const rL = projectPoint(0.185, 1 - 0.264, zCrown);
        const rR = projectPoint(0.815, 1 - 0.264, zCrown);
        const rLB = rL.clone().add(new THREE.Vector3(0, 0, -3.65));
        const rRB = rR.clone().add(new THREE.Vector3(0, 0, -3.65));
        const crownGeo = createSubdividedQuadGeometry(
          rLB,
          rRB,
          rL,
          rR,
          10,
          6,
          false
        );
        const crownMat = new THREE.MeshBasicMaterial({
          color: 0x162538,
          side: THREE.DoubleSide,
        });
        sceneGroup.add(new THREE.Mesh(crownGeo, crownMat));
        disposableGeos.push(crownGeo);
        disposableMats.push(crownMat);

        _pivot.copy(projectPoint(0.5, 0.34, 1.35));
      }

      // Subtle Foreground Atmospheric Depth Motes
      const moteCount = isSoftwareGl ? 18 : 34;
      const moteGeo = new THREE.BufferGeometry();
      const motePositions = new Float32Array(moteCount * 3);
      for (let i = 0; i < moteCount; i++) {
        const s1 = Math.sin(i * 12.9898) * 43758.5453;
        const s2 = Math.sin(i * 78.233) * 19341.123;
        const s3 = Math.sin(i * 45.164) * 31987.456;
        const r1 = s1 - Math.floor(s1);
        const r2 = s2 - Math.floor(s2);
        const r3 = s3 - Math.floor(s3);
        motePositions[i * 3] = (r1 - 0.5) * planeW * 0.85;
        motePositions[i * 3 + 1] = (r2 - 0.5) * planeH * 0.72 + yOffset;
        motePositions[i * 3 + 2] = 3.0 + r3 * 2.2;
      }
      moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
      const moteMat = new THREE.PointsMaterial({
        color: 0x7ce8ff,
        size: mobileMode ? 0.045 : 0.055,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      });
      sceneGroup.add(new THREE.Points(moteGeo, moteMat));
      disposableGeos.push(moteGeo);
      disposableMats.push(moteMat);

      camera.aspect = viewAspect;
      camera.updateProjectionMatrix();
      renderer.setSize(viewW, viewH, false);
    };

    rebuildSceneRef.current = buildArchitectureForViewport;

    let pendingFrameId: number | null = null;
    let pendingTimeoutId: number | null = null;
    let resetPanTimeoutId: number | null = null;
    let resizeRafId: number | null = null;
    let isInViewport = true;
    let lastTickMs = performance.now();
    let elapsedPan = 0.0;

    const updateCameraOrbit = (elapsed: number) => {
      // Strictly monotonic left-to-right cinema dolly pan + subtle forward zoom.
      // Moving camPos.x and lookAt.x together from +panHalf toward -panHalf ensures
      // every architectural plane (foreground plaza, glass facade, sky) glides strictly
      // left-to-right across the viewport with natural 3D depth parallax and zero reversal.
      const panDuration = 6.5;
      const t = clamp01(elapsed / panDuration);
      const eased = Math.sin((t * Math.PI) / 2);

      const panHalf = Math.min(0.68, frustumWCurrent * 0.056);
      const camX = THREE.MathUtils.lerp(panHalf, -panHalf, eased);
      const camY = THREE.MathUtils.lerp(-0.04, 0.05, eased);
      const camZ = camDist - 0.44 * eased;

      _camPos.set(camX, camY, camZ);
      _lookPos.set(camX, camY * 0.65, 0);

      camera.position.copy(_camPos);
      camera.lookAt(_lookPos);
    };

    handleActiveChangeRef.current = (active: boolean) => {
      if (resetPanTimeoutId !== null) {
        window.clearTimeout(resetPanTimeoutId);
        resetPanTimeoutId = null;
      }
      if (!active) {
        // Freeze during the 700ms opacity fade-out, then reset invisibly off-screen
        resetPanTimeoutId = window.setTimeout(() => {
          resetPanTimeoutId = null;
          if (disposed || isActiveRef.current) return;
          elapsedPan = 0.0;
          updateCameraOrbit(0.0);
          try {
            renderer.render(scene, camera);
          } catch {
            // ignore
          }
        }, 780);
      }
    };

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
            if (status === gl2.UNSIGNALED && performance.now() - pollStart < 75) {
              pendingTimeoutId = window.setTimeout(poll, 8);
            } else {
              gl2.deleteSync(sync);
              pendingTimeoutId = window.setTimeout(cb, 60);
            }
          };
          pendingTimeoutId = window.setTimeout(poll, 8);
          return;
        }
      }
      pendingTimeoutId = window.setTimeout(cb, 60);
    };

    const renderTick = () => {
      pendingFrameId = null;
      pendingTimeoutId = null;
      if (disposed || !isInViewport || !isActiveRef.current) return;

      const now = performance.now();
      const dt = Math.min(0.12, Math.max(0.001, (now - lastTickMs) / 1000));
      lastTickMs = now;
      elapsedPan += dt;

      updateCameraOrbit(elapsedPan);

      try {
        renderer.render(scene, camera);
      } catch {
        setWebglSupported(false);
        return;
      }

      if (!isSoftwareGl && !disposed && isInViewport && isActiveRef.current) {
        pendingFrameId = requestAnimationFrame(renderTick);
      } else if (isSoftwareGl && !disposed && isInViewport && isActiveRef.current) {
        syncAfterDraw(renderTick);
      }
    };

    resumeLoopRef.current = () => {
      if (
        disposed ||
        !webglReadyRef.current ||
        !isInViewport ||
        !isActiveRef.current
      )
        return;
      if (pendingFrameId === null && pendingTimeoutId === null) {
        lastTickMs = performance.now();
        pendingFrameId = requestAnimationFrame(renderTick);
      }
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isInViewport = visible;
        if (
          visible &&
          isActiveRef.current &&
          webglReadyRef.current &&
          pendingFrameId === null &&
          pendingTimeoutId === null
        ) {
          lastTickMs = performance.now();
          pendingFrameId = requestAnimationFrame(renderTick);
        } else if (!visible && pendingFrameId !== null) {
          cancelAnimationFrame(pendingFrameId);
          pendingFrameId = null;
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      if (disposed) return;
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        if (disposed) return;
        buildArchitectureForViewport();
        updateCameraOrbit(elapsedPan);
        try {
          renderer.render(scene, camera);
        } catch {
          // ignore
        }
      });
    });
    resizeObserver.observe(container);

    const initialMode = isMobileRef.current ? "mobile" : "desktop";
    const initialSrc = initialMode === "mobile" ? mobileImage : desktopImage;
    loadImg(initialSrc)
      .then((img) => {
        if (disposed) return;
        imageCache[initialMode] = img;
        buildArchitectureForViewport();
        updateCameraOrbit(elapsedPan);
        renderer.render(scene, camera);
        webglReadyRef.current = true;
        setWebglReady(true);
        if (isActiveRef.current && isInViewport) {
          lastTickMs = performance.now();
          pendingFrameId = requestAnimationFrame(renderTick);
        }
      })
      .catch(() => {
        if (!disposed) setWebglSupported(false);
      });

    return () => {
      disposed = true;
      webglReadyRef.current = false;
      rebuildSceneRef.current = null;
      resumeLoopRef.current = null;
      handleActiveChangeRef.current = null;
      if (pendingFrameId !== null) cancelAnimationFrame(pendingFrameId);
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      if (pendingTimeoutId !== null) window.clearTimeout(pendingTimeoutId);
      if (resetPanTimeoutId !== null) window.clearTimeout(resetPanTimeoutId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      clearSceneObjects();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [desktopImage, mobileImage, prefersReducedMotion]);

  if (prefersReducedMotion || !webglSupported) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      data-building-3d-stage="true"
      className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
        webglReady ? "opacity-100" : "opacity-0"
      } ${className}`}
      aria-hidden="true"
    />
  );
}
