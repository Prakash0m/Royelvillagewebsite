"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { DOHA_QIBLA_RAD } from "./config";
import type { LightingMode } from "./LightingRig";
import {
  buildProceduralTextures,
  type ProceduralTextureBundle,
} from "./proceduralTextures";

const WALL_T = 0.25;

type MatKey =
  | "limestone"
  | "limestoneDark"
  | "ceiling"
  | "marble"
  | "marbleDark"
  | "walnut"
  | "brass"
  | "linen"
  | "linenWarm"
  | "linenOlive"
  | "rug"
  | "prayerRug"
  | "stainless"
  | "tvScreen"
  | "bronze"
  | "sheer"
  | "glass"
  | "water"
  | "basalt"
  | "cove"
  | "palmBark"
  | "palmFrond"
  | "mashrabiya"
  | "ceramic"
  | "sunbeam";

interface BoxPart {
  pos: [number, number, number];
  size: [number, number, number];
  mat: MatKey;
  rotY?: number;
  castShadow?: boolean;
}

function buildWallX(
  x1: number,
  x2: number,
  z: number,
  height: number,
  opening?: { x1: number; x2: number; h: number },
  mat: MatKey = "limestone"
): BoxPart[] {
  const parts: BoxPart[] = [];
  if (!opening) {
    parts.push({ pos: [(x1 + x2) / 2, height / 2, z], size: [x2 - x1, height, WALL_T], mat });
    return parts;
  }
  if (opening.x1 > x1) {
    parts.push({ pos: [(x1 + opening.x1) / 2, height / 2, z], size: [opening.x1 - x1, height, WALL_T], mat });
  }
  if (opening.x2 < x2) {
    parts.push({ pos: [(opening.x2 + x2) / 2, height / 2, z], size: [x2 - opening.x2, height, WALL_T], mat });
  }
  if (opening.h < height) {
    const lintelH = height - opening.h;
    parts.push({
      pos: [(opening.x1 + opening.x2) / 2, opening.h + lintelH / 2, z],
      size: [opening.x2 - opening.x1, lintelH, WALL_T],
      mat,
    });
  }
  return parts;
}

function buildWallZ(
  z1: number,
  z2: number,
  x: number,
  height: number,
  opening?: { z1: number; z2: number; h: number },
  mat: MatKey = "limestone"
): BoxPart[] {
  const parts: BoxPart[] = [];
  if (!opening) {
    parts.push({ pos: [x, height / 2, (z1 + z2) / 2], size: [WALL_T, height, z2 - z1], mat });
    return parts;
  }
  if (opening.z1 > z1) {
    parts.push({ pos: [x, height / 2, (z1 + opening.z1) / 2], size: [WALL_T, height, opening.z1 - z1], mat });
  }
  if (opening.z2 < z2) {
    parts.push({ pos: [x, height / 2, (opening.z2 + z2) / 2], size: [WALL_T, height, z2 - opening.z2], mat });
  }
  if (opening.h < height) {
    const lintelH = height - opening.h;
    parts.push({
      pos: [x, opening.h + lintelH / 2, (opening.z1 + opening.z2) / 2],
      size: [WALL_T, lintelH, opening.z2 - opening.z1],
      mat,
    });
  }
  return parts;
}

function portalFrameX(cx: number, z: number, width: number, height: number): BoxPart[] {
  return [
    { pos: [cx - width / 2, height / 2, z], size: [0.11, height, WALL_T + 0.09], mat: "walnut" },
    { pos: [cx + width / 2, height / 2, z], size: [0.11, height, WALL_T + 0.09], mat: "walnut" },
    { pos: [cx, height, z], size: [width + 0.16, 0.14, WALL_T + 0.09], mat: "walnut" },
    { pos: [cx, height - 0.08, z], size: [width, 0.028, WALL_T + 0.12], mat: "brass" },
  ];
}

function portalFrameZ(x: number, cz: number, width: number, height: number): BoxPart[] {
  return [
    { pos: [x, height / 2, cz - width / 2], size: [WALL_T + 0.09, height, 0.11], mat: "walnut" },
    { pos: [x, height / 2, cz + width / 2], size: [WALL_T + 0.09, height, 0.11], mat: "walnut" },
    { pos: [x, height, cz], size: [WALL_T + 0.09, 0.14, width + 0.16], mat: "walnut" },
    { pos: [x, height - 0.08, cz], size: [WALL_T + 0.12, 0.028, width], mat: "brass" },
  ];
}

function ceilingCove(cx: number, cz: number, y: number, w: number, d: number): BoxPart[] {
  return [
    { pos: [cx, y, cz - d / 2], size: [w, 0.045, 0.09], mat: "cove", castShadow: false },
    { pos: [cx, y, cz + d / 2], size: [w, 0.045, 0.09], mat: "cove", castShadow: false },
    { pos: [cx - w / 2, y, cz], size: [0.09, 0.045, d], mat: "cove", castShadow: false },
    { pos: [cx + w / 2, y, cz], size: [0.09, 0.045, d], mat: "cove", castShadow: false },
    // Dark recessed shadow-gap trim framing the tray ceiling
    { pos: [cx, y + 0.04, cz - d / 2 - 0.18], size: [w + 0.44, 0.12, 0.3], mat: "ceiling", castShadow: false },
    { pos: [cx, y + 0.04, cz + d / 2 + 0.18], size: [w + 0.44, 0.12, 0.3], mat: "ceiling", castShadow: false },
  ];
}

/** Build a smooth pleated sheer curtain PlaneGeometry with real sinusoidal fabric folds */
function createCurtainGeo(width: number, height: number, pleats = 7): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(width, height, 28, 1);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const wave = Math.sin((x / width + 0.5) * pleats * Math.PI * 2) * 0.075;
    pos.setZ(i, wave);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Real rounded architectural arch frame using ExtrudeGeometry */
function ArchFrame({
  position,
  rotY = 0,
  innerW,
  innerH,
  depth,
  material,
}: {
  position: [number, number, number];
  rotY?: number;
  innerW: number;
  innerH: number;
  depth: number;
  material: THREE.Material;
}) {
  const geo = useMemo(() => {
    const r = innerW / 2;
    const rectH = Math.max(0.2, innerH - r);
    const pad = 0.24;
    const shape = new THREE.Shape();
    shape.moveTo(-r - pad, 0);
    shape.lineTo(-r - pad, innerH + 0.14);
    shape.lineTo(r + pad, innerH + 0.14);
    shape.lineTo(r + pad, 0);
    shape.lineTo(r, 0);
    shape.lineTo(r, rectH);
    shape.absarc(0, rectH, r, 0, Math.PI, false);
    shape.lineTo(-r, 0);
    shape.closePath();

    const g = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 2,
      curveSegments: 24,
    });
    g.translate(0, 0, -depth / 2);
    return g;
  }, [innerW, innerH, depth]);

  useEffect(() => () => geo.dispose(), [geo]);

  return (
    <mesh
      position={position}
      rotation={[0, rotY, 0]}
      geometry={geo}
      material={material}
      castShadow
      receiveShadow
    />
  );
}

/** Soft rounded upholstered sofa cushion using RoundedBoxGeometry (zero harsh box edges) */
function SoftCushion({
  pos,
  size,
  radius = 0.08,
  mat,
  rotY = 0,
  rotZ = 0,
}: {
  pos: [number, number, number];
  size: [number, number, number];
  radius?: number;
  mat: THREE.Material;
  rotY?: number;
  rotZ?: number;
}) {
  const [sx, sy, sz] = size;
  const geo = useMemo(
    () => new RoundedBoxGeometry(sx, sy, sz, 3, radius),
    [sx, sy, sz, radius]
  );
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh
      position={pos}
      rotation={[0, rotY, rotZ]}
      geometry={geo}
      material={mat}
      castShadow
      receiveShadow
    />
  );
}

/** Sculpted dining chair with beveled cream-linen cushion, curved backrest & bronze/brass legs */
function LuxuryDiningChair({
  position,
  rotY,
  materials,
}: {
  position: [number, number, number];
  rotY: number;
  materials: Record<MatKey, THREE.Material>;
}) {
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <SoftCushion pos={[0, 0.46, 0]} size={[0.48, 0.09, 0.46]} radius={0.03} mat={materials.linen} />
      <SoftCushion pos={[0, 0.72, -0.2]} size={[0.46, 0.42, 0.08]} radius={0.035} mat={materials.linenWarm} />
      {[
        [-0.18, -0.17],
        [0.18, -0.17],
        [-0.18, 0.17],
        [0.18, 0.17],
      ].map(([lx, lz], i) => (
        <group key={i} position={[lx, 0, lz]}>
          <mesh position={[0, 0.22, 0]} material={materials.bronze} castShadow>
            <cylinderGeometry args={[0.018, 0.014, 0.44, 10]} />
          </mesh>
          <mesh position={[0, 0.04, 0]} material={materials.brass}>
            <cylinderGeometry args={[0.016, 0.014, 0.08, 10]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Sculpted date palm with multi-ring trunk & gracefully arching fronds */
function SculptedDatePalm({
  position,
  height,
  materials,
}: {
  position: [number, number, number];
  height: number;
  materials: Record<MatKey, THREE.Material>;
}) {
  const frondGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(2.3, 0.42, 10, 1);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + 1.15; // 0..2.3 along frond
      const t = x / 2.3;
      const archY = Math.sin(t * Math.PI * 0.78) * 0.7 - t * t * 0.95;
      const taper = 1 - Math.abs(t - 0.35) * 0.9;
      pos.setX(i, x);
      pos.setY(i, archY);
      pos.setZ(i, pos.getZ(i) * Math.max(0.2, taper));
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => () => frondGeo.dispose(), [frondGeo]);

  return (
    <group position={position}>
      <SoftCushion pos={[0, 0.2, 0]} size={[1.15, 0.4, 1.15]} radius={0.05} mat={materials.limestoneDark} />
      <mesh position={[0, height / 2, 0]} material={materials.palmBark} castShadow receiveShadow>
        <cylinderGeometry args={[0.14, 0.26, height, 12]} />
      </mesh>
      <group position={[0, height - 0.08, 0]}>
        {Array.from({ length: 14 }).map((_, i) => (
          <group
            key={i}
            rotation={[
              (i % 3 === 0 ? -0.25 : 0.08),
              (i / 14) * Math.PI * 2,
              0,
            ]}
          >
            <mesh geometry={frondGeo} material={materials.palmFrond} castShadow />
          </group>
        ))}
      </group>
    </group>
  );
}

/** Recessed ceiling downlight grid trim ring + warm LED dot */
function Downlight({
  pos,
  materials,
}: {
  pos: [number, number, number];
  materials: Record<MatKey, THREE.Material>;
}) {
  return (
    <group position={pos}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.bronze}>
        <torusGeometry args={[0.065, 0.012, 8, 18]} />
      </mesh>
      <mesh position={[0, -0.008, 0]} material={materials.cove}>
        <circleGeometry args={[0.055, 16]} />
      </mesh>
    </group>
  );
}

interface ProceduralVillaProps {
  lightingMode: LightingMode;
}

function syncDynamicMaterials(
  mats: Record<MatKey, THREE.Material>,
  isDay: boolean
) {
  const waterMat = mats.water as THREE.MeshPhysicalMaterial;
  waterMat.color.set(isDay ? "#2192a1" : "#116878");
  waterMat.emissive.set(isDay ? "#0c3a44" : "#24b7bd");
  waterMat.emissiveIntensity = isDay ? 0.14 : 0.58;
  waterMat.needsUpdate = true;

  const coveMat = mats.cove as THREE.MeshStandardMaterial;
  coveMat.emissiveIntensity = isDay ? 1.1 : 2.35;
  coveMat.needsUpdate = true;

  const beamMat = mats.sunbeam as THREE.MeshBasicMaterial;
  beamMat.opacity = isDay ? 0.095 : 0.03;
  beamMat.needsUpdate = true;
}

/**
 * PURE 3D BLENDER-STYLE ARCHVIZ QATARI LUXURY VILLA
 * ZERO flat images — all PBR albedo, bump, roughness, and mashrabiya alpha masks
 * are procedurally generated on GPU CanvasTextures in proceduralTextures.ts.
 * Features RoundedBoxGeometry cushions, LatheGeometry dallah/vases, ExtrudeGeometry arches,
 * pleated curtains, cascading chandeliers, volumetric sunbeams & baked ContactShadows.
 */
export function ProceduralVilla({ lightingMode }: ProceduralVillaProps) {
  const isDay = lightingMode === "day";
  const poolRef = useRef<THREE.Mesh>(null);

  const { textures, materials, curtainGeo, dallahGeo, vaseGeo, mabkharaGeo } = useMemo(() => {
    const tex: ProceduralTextureBundle = buildProceduralTextures();

    const mats: Record<MatKey, THREE.Material> = {
      limestone: new THREE.MeshStandardMaterial({
        map: tex.limestoneMap,
        bumpMap: tex.limestoneBump,
        bumpScale: 0.018,
        color: "#f4ecdf",
        roughness: 0.86,
        metalness: 0.0,
      }),
      limestoneDark: new THREE.MeshStandardMaterial({
        map: tex.limestoneMap,
        bumpMap: tex.limestoneBump,
        bumpScale: 0.025,
        color: "#cdbda7",
        roughness: 0.88,
        metalness: 0.02,
      }),
      ceiling: new THREE.MeshStandardMaterial({
        color: "#f2ece2",
        roughness: 0.94,
        metalness: 0.0,
      }),
      marble: new THREE.MeshStandardMaterial({
        map: tex.marbleMap,
        roughnessMap: tex.marbleRoughness,
        color: "#faf7f2",
        roughness: 0.22,
        metalness: 0.04,
        envMapIntensity: 1.45,
      }),
      marbleDark: new THREE.MeshStandardMaterial({
        map: tex.marbleMap,
        roughnessMap: tex.marbleRoughness,
        color: "#c8b9a3",
        roughness: 0.26,
        metalness: 0.08,
        envMapIntensity: 1.25,
      }),
      walnut: new THREE.MeshStandardMaterial({
        map: tex.walnutMap,
        bumpMap: tex.walnutBump,
        bumpScale: 0.014,
        color: "#ac8a6e",
        roughness: 0.44,
        metalness: 0.04,
      }),
      brass: new THREE.MeshStandardMaterial({
        color: "#d4ae64",
        roughness: 0.22,
        metalness: 0.94,
        envMapIntensity: 1.65,
      }),
      linen: new THREE.MeshStandardMaterial({
        color: "#eee7da",
        bumpMap: tex.linenBump,
        bumpScale: 0.01,
        roughness: 0.94,
        metalness: 0.0,
      }),
      linenWarm: new THREE.MeshStandardMaterial({
        color: "#dfd4c0",
        bumpMap: tex.linenBump,
        bumpScale: 0.012,
        roughness: 0.95,
        metalness: 0.0,
      }),
      linenOlive: new THREE.MeshStandardMaterial({
        color: "#5f6e3d",
        bumpMap: tex.linenBump,
        bumpScale: 0.012,
        roughness: 0.92,
        metalness: 0.0,
      }),
      rug: new THREE.MeshStandardMaterial({
        map: tex.areaRugMap,
        bumpMap: tex.linenBump,
        bumpScale: 0.015,
        roughness: 0.98,
        metalness: 0.0,
      }),
      prayerRug: new THREE.MeshStandardMaterial({
        map: tex.prayerRugMap,
        bumpMap: tex.linenBump,
        bumpScale: 0.012,
        roughness: 0.96,
        metalness: 0.0,
      }),
      stainless: new THREE.MeshStandardMaterial({
        color: "#ccd2d7",
        roughness: 0.24,
        metalness: 0.88,
      }),
      tvScreen: new THREE.MeshStandardMaterial({
        color: "#0e1217",
        roughness: 0.1,
        metalness: 0.42,
        envMapIntensity: 1.2,
      }),
      bronze: new THREE.MeshStandardMaterial({
        color: "#332a22",
        roughness: 0.34,
        metalness: 0.78,
      }),
      sheer: new THREE.MeshStandardMaterial({
        color: "#fbf7ef",
        roughness: 0.88,
        metalness: 0.0,
        transparent: true,
        opacity: 0.56,
        side: THREE.DoubleSide,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: "#dceef4",
        roughness: 0.05,
        metalness: 0.08,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
      }),
      water: new THREE.MeshPhysicalMaterial({
        color: "#2192a1",
        roughness: 0.06,
        metalness: 0.22,
        transparent: true,
        opacity: 0.86,
        emissive: "#0c3a44",
        emissiveIntensity: 0.18,
      }),
      basalt: new THREE.MeshStandardMaterial({
        color: "#262a2e",
        roughness: 0.55,
        metalness: 0.1,
      }),
      cove: new THREE.MeshStandardMaterial({
        color: "#fff5e0",
        emissive: "#ffcb82",
        emissiveIntensity: 1.35,
        roughness: 0.18,
        toneMapped: false,
      }),
      palmBark: new THREE.MeshStandardMaterial({
        color: "#6b4d36",
        bumpMap: tex.walnutBump,
        bumpScale: 0.03,
        roughness: 0.94,
      }),
      palmFrond: new THREE.MeshStandardMaterial({
        color: "#3b5a31",
        roughness: 0.78,
        side: THREE.DoubleSide,
      }),
      mashrabiya: new THREE.MeshStandardMaterial({
        color: "#4a3220",
        alphaMap: tex.mashrabiyaAlpha,
        alphaTest: 0.42,
        side: THREE.DoubleSide,
        roughness: 0.48,
        metalness: 0.08,
      }),
      ceramic: new THREE.MeshStandardMaterial({
        color: "#e6dfd2",
        roughness: 0.35,
        metalness: 0.05,
      }),
      sunbeam: new THREE.MeshBasicMaterial({
        color: "#ffe7bc",
        transparent: true,
        opacity: 0.085,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    };

    const curtainG = createCurtainGeo(0.95, 3.28, 6);

    // Sculpted Arabic Coffee Dallah profile (LatheGeometry)
    const dallahPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.068, 0.0),
      new THREE.Vector2(0.072, 0.02),
      new THREE.Vector2(0.05, 0.06),
      new THREE.Vector2(0.082, 0.14),
      new THREE.Vector2(0.042, 0.21),
      new THREE.Vector2(0.058, 0.27),
      new THREE.Vector2(0.032, 0.31),
      new THREE.Vector2(0.012, 0.35),
      new THREE.Vector2(0.0, 0.365),
    ];
    const dallahG = new THREE.LatheGeometry(dallahPts, 24);

    // Sculpted architectural travertine vase
    const vasePts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.11, 0.0),
      new THREE.Vector2(0.16, 0.12),
      new THREE.Vector2(0.15, 0.25),
      new THREE.Vector2(0.09, 0.35),
      new THREE.Vector2(0.075, 0.42),
      new THREE.Vector2(0.092, 0.45),
    ];
    const vaseG = new THREE.LatheGeometry(vasePts, 24);

    // Sculpted Mabkhara incense burner
    const mabPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.065, 0.0),
      new THREE.Vector2(0.042, 0.05),
      new THREE.Vector2(0.03, 0.11),
      new THREE.Vector2(0.072, 0.16),
      new THREE.Vector2(0.062, 0.21),
      new THREE.Vector2(0.0, 0.21),
    ];
    const mabG = new THREE.LatheGeometry(mabPts, 12);

    return {
      textures: tex,
      materials: mats,
      curtainGeo: curtainG,
      dallahGeo: dallahG,
      vaseGeo: vaseG,
      mabkharaGeo: mabG,
    };
  }, []);

  useEffect(() => {
    syncDynamicMaterials(materials, isDay);
  }, [isDay, materials]);

  useEffect(() => {
    // Re-flag texture uploads in case React 19 Strict Mode simulates unmount/remount in dev
    Object.values(textures).forEach((val) => {
      if (val && typeof val === "object" && "needsUpdate" in val) {
        (val as THREE.Texture).needsUpdate = true;
      }
    });
    return () => {
      textures.dispose();
      Object.values(materials).forEach((m) => m.dispose());
      curtainGeo.dispose();
      dallahGeo.dispose();
      vaseGeo.dispose();
      mabkharaGeo.dispose();
    };
  }, [textures, materials, curtainGeo, dallahGeo, vaseGeo, mabkharaGeo]);

  // Subtle alive water shimmer in the courtyard pool
  useFrame(({ clock }) => {
    if (!poolRef.current) return;
    const t = clock.getElapsedTime();
    poolRef.current.position.y = 0.02 + Math.sin(t * 1.4) * 0.008;
  });

  // Exact Doha Qibla bearing yaw (+0.2958 rad ≈ +16.95° WSW)
  const qiblaYaw = Math.PI * 1.5 - DOHA_QIBLA_RAD;

  const boxes = useMemo<BoxPart[]>(() => {
    const p: BoxPart[] = [];

    // 1/2. ENTRANCE FOYER (x: -3..3, z: 4..10, h: 6.4 double-height)
    p.push({ pos: [0, -0.05, 7.0], size: [6.0, 0.1, 6.0], mat: "marble", castShadow: false });
    p.push({ pos: [0, 6.4, 7.0], size: [6.0, 0.16, 6.0], mat: "ceiling", castShadow: false });
    p.push(...ceilingCove(0, 7.0, 6.26, 4.8, 4.8));
    p.push(...buildWallX(-3.0, 3.0, 10.0, 6.4, { x1: -1.1, x2: 1.1, h: 3.6 }));
    p.push(...portalFrameX(0, 10.0, 2.2, 3.6));
    p.push({ pos: [-0.55, 1.8, 10.12], size: [1.08, 3.55, 0.08], mat: "walnut" });
    p.push({ pos: [0.55, 1.8, 10.12], size: [1.08, 3.55, 0.08], mat: "walnut" });
    p.push({ pos: [-0.14, 1.45, 10.04], size: [0.035, 1.45, 0.045], mat: "brass" });
    p.push({ pos: [0.14, 1.45, 10.04], size: [0.035, 1.45, 0.045], mat: "brass" });
    p.push(...buildWallZ(4.0, 10.0, -3.0, 6.4));
    // Vertical walnut fluted louver feature behind console
    for (let i = 0; i < 10; i++) {
      p.push({ pos: [-2.82, 2.2, 4.2 + i * 0.2], size: [0.06, 4.4, 0.065], mat: "walnut" });
    }
    // Skirting baseboards
    p.push({ pos: [-2.86, 0.06, 7.0], size: [0.04, 0.12, 5.9], mat: "bronze", castShadow: false });
    p.push({ pos: [2.86, 0.06, 4.9], size: [0.04, 0.12, 1.8], mat: "bronze", castShadow: false });
    // North portal -> 2.6 m wide + openwork Mashrabiya screen baffle
    p.push(...buildWallX(-3.0, 3.0, 4.0, 6.4, { x1: -1.0, x2: 1.6, h: 3.4 }));
    p.push(...portalFrameX(0.3, 4.0, 2.6, 3.4));
    p.push({ pos: [-2.0, 1.72, 3.85], size: [1.85, 3.32, 0.05], mat: "mashrabiya" });
    p.push({ pos: [-2.0, 3.38, 3.85], size: [1.92, 0.09, 0.11], mat: "brass" });
    p.push({ pos: [-2.0, 0.06, 3.85], size: [1.92, 0.12, 0.11], mat: "walnut" });
    // East wall -> Majlis arch
    p.push(...buildWallZ(4.0, 10.0, 3.0, 6.4, { z1: 5.8, z2: 8.0, h: 3.2 }));
    // Sculpted limestone console & basalt reflecting water basin
    p.push({ pos: [-2.5, 0.44, 5.2], size: [0.54, 0.88, 1.9], mat: "limestoneDark" });
    p.push({ pos: [-2.5, 0.9, 5.2], size: [0.58, 0.055, 1.96], mat: "marble" });
    p.push({ pos: [-2.5, 0.86, 5.2], size: [0.56, 0.025, 1.94], mat: "brass" });
    p.push({ pos: [-2.22, 0.16, 7.4], size: [1.24, 0.32, 2.24], mat: "limestoneDark" });
    p.push({ pos: [-2.22, 0.18, 7.4], size: [1.04, 0.22, 2.04], mat: "basalt" });
    p.push({ pos: [-2.22, 0.29, 7.4], size: [1.02, 0.04, 2.02], mat: "water", castShadow: false });
    p.push({ pos: [-2.78, 0.56, 7.4], size: [0.24, 0.04, 0.06], mat: "brass" });

    // 3. GUEST MAJLIS
    p.push({ pos: [6.75, -0.05, 5.5], size: [7.5, 0.1, 8.0], mat: "marble", castShadow: false });
    p.push({ pos: [7.2, 0.015, 5.5], size: [4.6, 0.025, 5.4], mat: "rug", castShadow: false });
    p.push({ pos: [6.75, 4.4, 5.5], size: [7.5, 0.15, 8.0], mat: "ceiling", castShadow: false });
    p.push(...ceilingCove(6.75, 5.5, 4.26, 6.2, 6.6));
    p.push(...buildWallX(3.0, 10.5, 9.5, 4.4));
    p.push(...buildWallX(3.0, 10.5, 1.5, 4.4));
    p.push(...buildWallZ(1.5, 9.5, 10.5, 4.4, { z1: 3.3, z2: 7.7, h: 3.5 }));
    p.push({ pos: [10.42, 1.85, 5.5], size: [0.05, 3.4, 4.35], mat: "mashrabiya" });
    p.push(...buildWallZ(1.5, 4.0, 3.0, 4.4, { z1: 1.9, z2: 3.5, h: 3.0 }));
    p.push(...portalFrameZ(3.0, 2.7, 1.6, 3.0));
    // Walnut plinths under Majlis U-seating
    p.push({ pos: [9.35, 0.1, 5.5], size: [0.96, 0.2, 5.5], mat: "walnut" });
    p.push({ pos: [7.6, 0.1, 2.55], size: [3.2, 0.2, 0.96], mat: "walnut" });
    p.push({ pos: [7.6, 0.1, 8.45], size: [3.2, 0.2, 0.96], mat: "walnut" });
    // Central bookmatched marble coffee table + brass shadow reveal
    p.push({ pos: [7.1, 0.16, 5.5], size: [1.32, 0.3, 2.1], mat: "walnut" });
    p.push({ pos: [7.1, 0.34, 5.5], size: [1.56, 0.08, 2.38], mat: "marble" });
    p.push({ pos: [7.1, 0.29, 5.5], size: [1.58, 0.025, 2.4], mat: "brass" });

    // 4. FAMILY DINING
    p.push({ pos: [0.0, -0.05, 1.25], size: [6.0, 0.1, 5.5], mat: "marble", castShadow: false });
    p.push({ pos: [0.0, 3.8, 1.25], size: [6.0, 0.15, 5.5], mat: "ceiling", castShadow: false });
    p.push(...ceilingCove(0, 1.25, 3.68, 4.8, 4.3));
    p.push(...buildWallZ(-1.5, 4.0, -3.0, 3.8));
    p.push(...buildWallZ(-1.5, 1.5, 3.0, 3.8));
    p.push(...buildWallX(-3.0, 3.0, -1.5, 3.8, { x1: -2.2, x2: 2.2, h: 3.4 }));
    p.push(...portalFrameX(0, -1.5, 4.4, 3.4));
    p.push({ pos: [-0.2, 0.725, 1.0], size: [1.14, 0.025, 3.2], mat: "brass" });
    // Linear brass bar pendant
    p.push({ pos: [-0.2, 2.38, 1.0], size: [0.08, 0.06, 2.28], mat: "brass" });
    p.push({ pos: [-0.2, 3.08, 0.25], size: [0.015, 1.4, 0.015], mat: "brass" });
    p.push({ pos: [-0.2, 3.08, 1.75], size: [0.015, 1.4, 0.015], mat: "brass" });

    // 5. FAMILY LIVING
    p.push({ pos: [0.75, -0.05, -4.5], size: [7.5, 0.1, 6.0], mat: "marble", castShadow: false });
    p.push({ pos: [1.8, 0.015, -4.3], size: [3.8, 0.025, 3.8], mat: "rug", castShadow: false });
    p.push({ pos: [0.75, 4.2, -4.5], size: [7.5, 0.15, 6.0], mat: "ceiling", castShadow: false });
    p.push(...ceilingCove(0.75, -4.5, 4.08, 6.2, 4.8));
    p.push(...buildWallX(3.0, 4.5, -1.5, 4.2));
    p.push(...buildWallZ(-7.5, -1.5, 4.5, 4.2));
    // Fluted walnut & veined marble media wall with recessed brass glow halo
    p.push({ pos: [4.26, 1.55, -4.5], size: [0.22, 3.1, 2.36], mat: "marbleDark" });
    p.push({ pos: [4.13, 1.55, -4.5], size: [0.03, 3.12, 2.42], mat: "cove", castShadow: false });
    p.push({ pos: [4.1, 1.48, -4.5], size: [0.06, 1.18, 2.06], mat: "tvScreen" });
    p.push({ pos: [4.15, 0.28, -4.5], size: [0.42, 0.34, 3.45], mat: "walnut" });
    p.push({ pos: [4.15, 0.46, -4.5], size: [0.44, 0.03, 3.48], mat: "marble" });
    for (let i = 0; i < 6; i++) {
      p.push({ pos: [4.28, 1.55, -5.85 - i * 0.14], size: [0.08, 3.1, 0.06], mat: "walnut" });
      p.push({ pos: [4.28, 1.55, -3.15 + i * 0.14], size: [0.08, 3.1, 0.06], mat: "walnut" });
    }
    p.push(...buildWallX(-3.0, 4.5, -7.5, 4.2, { x1: -2.0, x2: 3.6, h: 3.2 }));
    p.push({ pos: [0.8, 1.6, -7.5], size: [5.6, 3.2, 0.06], mat: "glass", castShadow: false });
    p.push({ pos: [0.8, 3.2, -7.5], size: [5.6, 0.1, 0.12], mat: "bronze" });
    p.push({ pos: [0.8, 1.6, -7.47], size: [0.07, 3.2, 0.1], mat: "bronze" }); // sleek slider mullion
    p.push(...buildWallZ(-7.5, -1.5, -3.0, 4.2, { z1: -5.4, z2: -3.2, h: 3.0 }));
    p.push(...portalFrameZ(-3.0, -4.3, 2.2, 3.0));
    p.push({ pos: [1.4, 0.18, -4.4], size: [1.1, 0.34, 1.6], mat: "walnut" });

    // 6a. SHOW KITCHEN
    p.push({ pos: [-6.1, -0.05, -4.3], size: [6.2, 0.1, 5.0], mat: "marble", castShadow: false });
    p.push({ pos: [-6.1, 3.6, -4.3], size: [6.2, 0.15, 5.0], mat: "ceiling", castShadow: false });
    p.push(...ceilingCove(-6.1, -4.3, 3.48, 5.0, 3.8));
    p.push(...buildWallX(-9.2, -3.0, -1.8, 3.6));
    p.push(...buildWallX(-9.2, -3.0, -6.8, 3.6, { x1: -4.9, x2: -3.3, h: 2.6 }));
    p.push(...portalFrameX(-4.1, -6.8, 1.6, 2.6));
    p.push(...buildWallZ(-6.8, -1.8, -9.2, 3.6, { z1: -5.2, z2: -3.8, h: 2.6 }));
    p.push(...portalFrameZ(-9.2, -4.5, 1.4, 2.6));
    p.push({ pos: [-6.2, 1.38, -2.2], size: [5.4, 2.75, 0.62], mat: "walnut" });
    p.push({ pos: [-6.2, 1.42, -2.52], size: [0.85, 0.72, 0.04], mat: "tvScreen" });
    p.push({ pos: [-6.2, 2.75, -2.52], size: [5.42, 0.04, 0.04], mat: "brass" });
    p.push({ pos: [-6.4, 0.44, -3.25], size: [2.75, 0.88, 0.96], mat: "walnut" });
    p.push({ pos: [-7.82, 0.46, -3.25], size: [0.06, 0.92, 1.04], mat: "marble" });
    p.push({ pos: [-4.98, 0.46, -3.25], size: [0.06, 0.92, 1.04], mat: "marble" });
    p.push({ pos: [-6.4, 1.06, -3.25], size: [0.04, 0.28, 0.04], mat: "brass" });
    p.push({ pos: [-6.4, 1.2, -3.17], size: [0.04, 0.04, 0.18], mat: "brass" });

    // 6b. SERVICE KITCHEN
    p.push({ pos: [-11.1, -0.05, -4.3], size: [3.8, 0.1, 5.0], mat: "limestoneDark", castShadow: false });
    p.push({ pos: [-11.1, 3.4, -4.3], size: [3.8, 0.15, 5.0], mat: "ceiling", castShadow: false });
    p.push(...buildWallX(-13.0, -9.2, -1.8, 3.4));
    p.push(...buildWallX(-13.0, -9.2, -6.8, 3.4));
    p.push(...buildWallZ(-6.8, -1.8, -13.0, 3.4));
    p.push({ pos: [-12.5, 0.45, -4.3], size: [0.7, 0.9, 4.2], mat: "stainless" });

    // VESTIBULE
    p.push({ pos: [-4.1, -0.05, -7.3], size: [2.2, 0.1, 1.0], mat: "marble", castShadow: false });
    p.push({ pos: [-4.1, 3.4, -7.3], size: [2.2, 0.15, 1.0], mat: "walnut", castShadow: false });
    p.push(...buildWallZ(-7.8, -6.8, -5.2, 3.4));

    // 7. PRAYER ROOM — DOHA QIBLA 253.05° WSW
    p.push({ pos: [-6.1, -0.05, -9.9], size: [6.2, 0.1, 4.2], mat: "limestone", castShadow: false });
    p.push({ pos: [-6.1, 3.8, -9.9], size: [6.2, 0.15, 4.2], mat: "ceiling", castShadow: false });
    p.push(...ceilingCove(-6.1, -9.9, 3.68, 5.0, 3.2));
    p.push(...buildWallX(-9.2, -3.0, -7.8, 3.8, { x1: -4.9, x2: -3.3, h: 2.8 }));
    p.push(...buildWallX(-9.2, -3.0, -12.0, 3.8, { x1: -4.9, x2: -3.3, h: 2.8 }));
    p.push(...portalFrameX(-4.1, -7.8, 1.6, 2.8));
    p.push(...portalFrameX(-4.1, -12.0, 1.6, 2.8));
    p.push(...buildWallZ(-12.0, -7.8, -9.2, 3.8));
    p.push(...buildWallZ(-12.0, -7.8, -3.0, 3.8));
    p.push({ pos: [-8.38, 1.55, -8.98], size: [0.34, 3.1, 1.98], mat: "limestoneDark", rotY: qiblaYaw });
    p.push({ pos: [-8.22, 1.52, -9.03], size: [0.05, 2.7, 1.48], mat: "cove", rotY: qiblaYaw, castShadow: false });
    p.push({ pos: [-8.18, 1.52, -9.04], size: [0.06, 2.52, 1.28], mat: "walnut", rotY: qiblaYaw });
    p.push({ pos: [-6.85, 0.02, -9.46], size: [1.35, 0.022, 0.78], mat: "prayerRug", rotY: qiblaYaw, castShadow: false });
    p.push({ pos: [-7.18, 0.02, -10.52], size: [1.35, 0.022, 0.78], mat: "prayerRug", rotY: qiblaYaw, castShadow: false });

    // CORRIDOR
    p.push({ pos: [-4.1, -0.05, -12.5], size: [2.2, 0.1, 1.0], mat: "marble", castShadow: false });
    p.push({ pos: [-4.1, 3.4, -12.5], size: [2.2, 0.15, 1.0], mat: "walnut", castShadow: false });
    p.push(...buildWallZ(-13.0, -12.0, -5.2, 3.4));
    p.push({ pos: [-3.0, 1.7, -12.5], size: [0.05, 3.2, 1.0], mat: "glass", castShadow: false });

    // 8. MASTER SUITE + WALK-IN WARDROBE
    p.push({ pos: [-6.5, -0.05, -16.0], size: [7.0, 0.1, 6.0], mat: "marble", castShadow: false });
    p.push({ pos: [-7.8, 0.015, -16.3], size: [3.6, 0.025, 3.8], mat: "rug", castShadow: false });
    p.push({ pos: [-6.5, 3.8, -16.0], size: [7.0, 0.15, 6.0], mat: "ceiling", castShadow: false });
    p.push(...ceilingCove(-6.5, -16.0, 3.68, 5.8, 4.8));
    p.push(...buildWallX(-10.0, -3.0, -13.0, 3.8, { x1: -4.9, x2: -3.3, h: 2.8 }));
    p.push(...portalFrameX(-4.1, -13.0, 1.6, 2.8));
    p.push(...buildWallX(-10.0, -3.0, -19.0, 3.8));
    p.push(...buildWallZ(-19.0, -13.0, -10.0, 3.8));
    p.push(...buildWallZ(-19.0, -13.0, -3.0, 3.8, { z1: -17.5, z2: -14.3, h: 3.0 }));
    p.push({ pos: [-3.0, 1.5, -15.9], size: [0.05, 3.0, 3.2], mat: "glass", castShadow: false });
    p.push({ pos: [-9.68, 1.28, -16.3], size: [0.22, 2.55, 3.8], mat: "walnut" });
    p.push({ pos: [-8.55, 0.2, -16.3], size: [2.28, 0.3, 2.08], mat: "walnut" });
    p.push({ pos: [-7.5, 1.32, -18.55], size: [4.2, 2.64, 0.68], mat: "walnut" });
    p.push({ pos: [-7.5, 1.32, -18.2], size: [3.95, 2.42, 0.04], mat: "glass", castShadow: false });
    p.push({ pos: [-7.5, 2.52, -18.22], size: [3.8, 0.04, 0.04], mat: "cove", castShadow: false });

    // 9. COURTYARD & POOL
    p.push({ pos: [2.75, -0.06, -13.75], size: [11.5, 0.12, 12.5], mat: "limestoneDark", castShadow: false });
    p.push(...buildWallX(-3.0, 8.5, -20.0, 3.2));
    p.push(...buildWallZ(-20.0, -7.5, 8.5, 3.2));
    p.push(...buildWallX(4.5, 8.5, -7.5, 3.2));
    p.push({ pos: [2.8, 1.85, -19.82], size: [4.2, 1.8, 0.05], mat: "mashrabiya" });
    p.push({ pos: [2.8, 1.85, -19.9], size: [4.2, 1.8, 0.03], mat: "cove", castShadow: false });
    p.push({ pos: [2.0, -0.08, -12.3], size: [5.0, 0.16, 3.5], mat: "basalt", castShadow: false });
    p.push({ pos: [2.0, 0.06, -10.45], size: [5.4, 0.12, 0.28], mat: "marble" });
    p.push({ pos: [2.0, 0.06, -14.15], size: [5.4, 0.12, 0.28], mat: "marble" });
    p.push({ pos: [-0.62, 0.06, -12.3], size: [0.28, 0.12, 3.98], mat: "marble" });
    p.push({ pos: [4.62, 0.06, -12.3], size: [0.28, 0.12, 3.98], mat: "marble" });

    return p;
  }, [qiblaYaw]);

  return (
    <group name="rv-villa-archviz">
      {/* Grounded Blender Cycles-like soft Ambient Occlusion contact shadows baked once */}
      <ContactShadows
        position={[0, 0.004, -5]}
        opacity={0.34}
        scale={42}
        blur={2.4}
        far={5}
        resolution={512}
        frames={1}
        color="#2a221a"
      />

      {/* Core architectural masonry, marble floors, walls, walnut trims & coves */}
      {boxes.map((b, i) => (
        <mesh
          key={i}
          position={b.pos}
          rotation={[0, b.rotY ?? 0, 0]}
          material={materials[b.mat]}
          castShadow={b.castShadow ?? (b.mat !== "glass" && b.mat !== "water" && b.mat !== "cove")}
          receiveShadow={b.mat !== "glass" && b.mat !== "cove"}
        >
          <boxGeometry args={b.size} />
        </mesh>
      ))}

      {/* Animated subtle shimmering courtyard swimming pool surface */}
      <mesh ref={poolRef} position={[2.0, 0.02, -12.3]} material={materials.water}>
        <boxGeometry args={[4.95, 0.06, 3.45]} />
      </mesh>

      {/* REAL Extruded Rounded Architectural Arches (Majlis portal & Qibla 253° mihrab) */}
      <ArchFrame
        position={[3.0, 0, 6.9]}
        rotY={Math.PI / 2}
        innerW={2.05}
        innerH={3.15}
        depth={0.36}
        material={materials.walnut}
      />
      <ArchFrame
        position={[-8.16, 0, -9.04]}
        rotY={qiblaYaw + Math.PI / 2}
        innerW={1.32}
        innerH={2.6}
        depth={0.18}
        material={materials.brass}
      />

      {/* Plush RoundedBoxGeometry Majlis U-shaped linen seating & pillows */}
      <SoftCushion pos={[9.35, 0.34, 5.5]} size={[0.92, 0.28, 5.42]} radius={0.075} mat={materials.linen} />
      <SoftCushion pos={[9.72, 0.72, 5.5]} size={[0.24, 0.5, 5.42]} radius={0.09} mat={materials.linenWarm} />
      <SoftCushion pos={[7.6, 0.34, 2.55]} size={[3.12, 0.28, 0.92]} radius={0.075} mat={materials.linen} />
      <SoftCushion pos={[7.6, 0.72, 2.18]} size={[3.12, 0.5, 0.24]} radius={0.09} mat={materials.linenWarm} />
      <SoftCushion pos={[7.6, 0.34, 8.45]} size={[3.12, 0.28, 0.92]} radius={0.075} mat={materials.linen} />
      <SoftCushion pos={[7.6, 0.72, 8.82]} size={[3.12, 0.5, 0.24]} radius={0.09} mat={materials.linenWarm} />
      <SoftCushion pos={[9.48, 0.62, 4.0]} size={[0.18, 0.34, 0.44]} radius={0.07} mat={materials.linenOlive} />
      <SoftCushion pos={[9.48, 0.62, 7.0]} size={[0.18, 0.34, 0.44]} radius={0.07} mat={materials.linenOlive} />
      <SoftCushion pos={[8.3, 0.62, 2.4]} size={[0.42, 0.32, 0.18]} radius={0.07} mat={materials.linenOlive} />
      <SoftCushion pos={[8.3, 0.62, 8.6]} size={[0.42, 0.32, 0.18]} radius={0.07} mat={materials.linenOlive} />

      {/* Plush RoundedBoxGeometry Family Living L-sofa, marble tabletop & pillows */}
      <SoftCushion pos={[2.0, 0.28, -2.5]} size={[2.62, 0.34, 0.96]} radius={0.08} mat={materials.linen} />
      <SoftCushion pos={[2.0, 0.65, -2.14]} size={[2.62, 0.44, 0.24]} radius={0.085} mat={materials.linenWarm} />
      <SoftCushion pos={[2.95, 0.28, -4.5]} size={[0.96, 0.34, 3.02]} radius={0.08} mat={materials.linen} />
      <SoftCushion pos={[3.31, 0.65, -4.5]} size={[0.24, 0.44, 3.02]} radius={0.085} mat={materials.linenWarm} />
      <SoftCushion pos={[2.1, 0.55, -2.35]} size={[0.42, 0.3, 0.18]} radius={0.07} mat={materials.linenOlive} />
      <SoftCushion pos={[1.4, 0.39, -4.4]} size={[1.18, 0.065, 1.7]} radius={0.02} mat={materials.marble} />

      {/* Plush RoundedBoxGeometry Dining marble slab & Kitchen waterfall marble top */}
      <SoftCushion pos={[-0.2, 0.76, 1.0]} size={[1.2, 0.065, 3.26]} radius={0.022} mat={materials.marble} />
      <SoftCushion pos={[-6.4, 0.91, -3.25]} size={[2.92, 0.07, 1.06]} radius={0.02} mat={materials.marble} />

      {/* Plush RoundedBoxGeometry Master Suite mattress, headboard, duvet & olive runner */}
      <SoftCushion pos={[-9.58, 1.12, -16.3]} size={[0.18, 1.5, 3.05]} radius={0.06} mat={materials.linenWarm} />
      <SoftCushion pos={[-8.55, 0.52, -16.3]} size={[2.18, 0.28, 2.0]} radius={0.075} mat={materials.linen} />
      <SoftCushion pos={[-7.86, 0.67, -16.3]} size={[0.88, 0.06, 2.06]} radius={0.025} mat={materials.linenOlive} />
      <SoftCushion pos={[-9.22, 0.74, -16.8]} size={[0.46, 0.22, 0.74]} radius={0.08} mat={materials.linenWarm} />
      <SoftCushion pos={[-9.22, 0.74, -15.8]} size={[0.46, 0.22, 0.74]} radius={0.08} mat={materials.linenWarm} />
      <SoftCushion pos={[-9.32, 0.26, -17.7]} size={[0.56, 0.52, 0.56]} radius={0.03} mat={materials.walnut} />
      <SoftCushion pos={[-9.32, 0.26, -14.9]} size={[0.56, 0.52, 0.56]} radius={0.03} mat={materials.walnut} />

      {/* Sculpted LatteGeometry Entrance Vase & Hospitality Service */}
      <mesh position={[-2.5, 0.92, 5.2]} geometry={vaseGeo} material={materials.ceramic} castShadow />
      <group position={[7.1, 0.38, 5.5]}>
        <mesh position={[0, 0.015, 0]} material={materials.brass} castShadow>
          <cylinderGeometry args={[0.35, 0.37, 0.024, 32]} />
        </mesh>
        <mesh position={[-0.12, 0.025, 0.05]} geometry={dallahGeo} material={materials.brass} castShadow />
        <mesh position={[0.14, 0.025, -0.07]} geometry={mabkharaGeo} material={materials.brass} castShadow />
      </group>

      {/* Entrance double-height cascading ring chandelier */}
      <group position={[0, 4.9, 7.0]}>
        <mesh position={[0, 0.85, 0]} material={materials.brass}>
          <cylinderGeometry args={[0.016, 0.016, 1.7, 10]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.brass}>
          <torusGeometry args={[0.85, 0.03, 14, 48]} />
        </mesh>
        <mesh position={[0, -0.55, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.cove}>
          <torusGeometry args={[0.58, 0.025, 12, 40]} />
        </mesh>
        <mesh position={[0, -1.02, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.brass}>
          <torusGeometry args={[0.34, 0.022, 12, 32]} />
        </mesh>
      </group>

      {/* Majlis 2-tier statement brass & glow chandelier */}
      <group position={[7.1, 3.35, 5.5]}>
        <mesh position={[0, 0.55, 0]} material={materials.brass}>
          <cylinderGeometry args={[0.02, 0.02, 1.1, 10]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.brass}>
          <torusGeometry args={[0.78, 0.034, 14, 48]} />
        </mesh>
        <mesh position={[0, -0.32, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.cove}>
          <torusGeometry args={[0.52, 0.026, 12, 40]} />
        </mesh>
      </group>

      {/* Dining 5-globe linear brass pendant + fluted walnut pedestal legs + 10 luxury chairs */}
      {[-0.85, -0.42, 0, 0.42, 0.85].map((dz, i) => (
        <mesh key={i} position={[-0.2, 2.28, 1.0 + dz]} material={materials.cove}>
          <sphereGeometry args={[0.075, 16, 16]} />
        </mesh>
      ))}
      <mesh position={[-0.2, 0.37, 0.0]} material={materials.walnut} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.31, 0.72, 24]} />
      </mesh>
      <mesh position={[-0.2, 0.37, 2.0]} material={materials.walnut} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.31, 0.72, 24]} />
      </mesh>
      {[0, 1, 2, 3, 4].map((idx) => {
        const zPos = -0.35 + idx * 0.68;
        return (
          <group key={idx}>
            <LuxuryDiningChair position={[-0.98, 0, zPos]} rotY={Math.PI / 2} materials={materials} />
            <LuxuryDiningChair position={[0.58, 0, zPos]} rotY={-Math.PI / 2} materials={materials} />
          </group>
        );
      })}

      {/* Master bedside hanging brass globe pendants */}
      <mesh position={[-9.32, 1.4, -17.7]} material={materials.cove}>
        <sphereGeometry args={[0.095, 16, 16]} />
      </mesh>
      <mesh position={[-9.32, 1.4, -14.9]} material={materials.cove}>
        <sphereGeometry args={[0.095, 16, 16]} />
      </mesh>

      {/* Draped pleated sinusoidal sheer curtains */}
      <mesh position={[10.12, 1.9, 3.6]} rotation={[0, Math.PI / 2, 0]} geometry={curtainGeo} material={materials.sheer} />
      <mesh position={[10.12, 1.9, 7.4]} rotation={[0, Math.PI / 2, 0]} geometry={curtainGeo} material={materials.sheer} />
      <mesh position={[-1.65, 1.65, -7.28]} geometry={curtainGeo} material={materials.sheer} />
      <mesh position={[3.25, 1.65, -7.28]} geometry={curtainGeo} material={materials.sheer} />
      <mesh position={[-3.22, 1.58, -17.15]} rotation={[0, Math.PI / 2, 0]} geometry={curtainGeo} material={materials.sheer} />
      <mesh position={[-3.22, 1.58, -14.65]} rotation={[0, Math.PI / 2, 0]} geometry={curtainGeo} material={materials.sheer} />

      {/* Subtle volumetric sunbeam shafts inside double-height Entrance Foyer */}
      <mesh position={[-0.4, 3.2, 5.2]} rotation={[0.35, -0.2, 0.28]} material={materials.sunbeam}>
        <planeGeometry args={[2.4, 6.2]} />
      </mesh>
      <mesh position={[0.9, 3.1, 6.2]} rotation={[0.35, 0.15, 0.22]} material={materials.sunbeam}>
        <planeGeometry args={[1.8, 5.8]} />
      </mesh>

      {/* Recessed Architectural Ceiling Downlight Grids */}
      {[
        [-1.6, 6.28, 5.6], [1.6, 6.28, 5.6], [-1.6, 6.28, 8.4], [1.6, 6.28, 8.4],
        [5.2, 4.28, 3.8], [8.8, 4.28, 3.8], [5.2, 4.28, 7.2], [8.8, 4.28, 7.2],
        [-1.6, 3.68, 0.0], [1.6, 3.68, 0.0], [-1.6, 3.68, 2.4], [1.6, 3.68, 2.4],
        [-1.4, 4.08, -3.2], [2.4, 4.08, -3.2], [-1.4, 4.08, -6.0], [2.4, 4.08, -6.0],
        [-5.0, 3.48, -3.2], [-7.6, 3.48, -3.2], [-5.0, 3.48, -5.6], [-7.6, 3.48, -5.6],
        [-5.0, 3.68, -9.0], [-7.4, 3.68, -9.0], [-5.0, 3.68, -10.8], [-7.4, 3.68, -10.8],
        [-4.8, 3.68, -14.6], [-8.2, 3.68, -14.6], [-4.8, 3.68, -17.4], [-8.2, 3.68, -17.4],
      ].map((pos, i) => (
        <Downlight key={i} pos={pos as [number, number, number]} materials={materials} />
      ))}

      {/* Sculpted curved-frond courtyard date palms */}
      <SculptedDatePalm position={[6.8, 0, -10.0]} height={4.6} materials={materials} />
      <SculptedDatePalm position={[6.9, 0, -18.2]} height={4.2} materials={materials} />
    </group>
  );
}
