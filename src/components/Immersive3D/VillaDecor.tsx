"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { DOHA_QIBLA_RAD } from "./config";
import type { LightingMode } from "./LightingRig";
import { buildProceduralArt } from "./proceduralArt";

interface VillaDecorProps {
  lightingMode: LightingMode;
}

/** Framed museum-grade artwork canvas with walnut/brass surround and optional warm picture light */
function FramedArt({
  position,
  rotY = 0,
  width,
  height,
  texture,
  brassMat,
  walnutMat,
  glowMat,
  withPictureLight = false,
}: {
  position: [number, number, number];
  rotY?: number;
  width: number;
  height: number;
  texture: THREE.Texture;
  brassMat: THREE.Material;
  walnutMat: THREE.Material;
  glowMat: THREE.Material;
  withPictureLight?: boolean;
}) {
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Outer walnut shadowbox frame */}
      <mesh material={walnutMat} castShadow receiveShadow>
        <boxGeometry args={[width + 0.14, height + 0.14, 0.055]} />
      </mesh>
      {/* Thin brushed-brass inner fillet */}
      <mesh position={[0, 0, 0.015]} material={brassMat}>
        <boxGeometry args={[width + 0.05, height + 0.05, 0.04]} />
      </mesh>
      {/* Canvas art plane */}
      <mesh position={[0, 0, 0.036]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial map={texture} roughness={0.68} metalness={0.04} />
      </mesh>
      {/* Optional classic brass gallery picture light */}
      {withPictureLight ? (
        <group position={[0, height / 2 + 0.16, 0.11]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={brassMat}>
            <cylinderGeometry args={[0.022, 0.022, Math.min(0.95, width * 0.62), 12]} />
          </mesh>
          <mesh position={[0, -0.02, 0.0]} material={glowMat}>
            <boxGeometry args={[Math.min(0.88, width * 0.56), 0.015, 0.02]} />
          </mesh>
        </group>
      ) : null}
    </group>
  );
}

/** Sculpted indoor Mediterranean olive tree in fluted limestone planter */
function OliveTreePlanter({
  position,
  scale = 1,
  potMat,
  barkMat,
  leafMat,
  leafMatAlt,
}: {
  position: [number, number, number];
  scale?: number;
  potMat: THREE.Material;
  barkMat: THREE.Material;
  leafMat: THREE.Material;
  leafMatAlt: THREE.Material;
}) {
  const clusters = useMemo(
    () => [
      [0, 1.55, 0, 0.34],
      [-0.22, 1.42, 0.14, 0.25],
      [0.24, 1.48, -0.1, 0.27],
      [0.08, 1.72, 0.16, 0.22],
      [-0.14, 1.66, -0.18, 0.24],
      [0.18, 1.32, 0.2, 0.2],
      [-0.24, 1.34, -0.16, 0.21],
    ],
    []
  );

  return (
    <group position={position} scale={scale}>
      {/* Planter pot */}
      <mesh position={[0, 0.28, 0]} material={potMat} castShadow receiveShadow>
        <cylinderGeometry args={[0.28, 0.22, 0.56, 18]} />
      </mesh>
      {/* Soil disc */}
      <mesh position={[0, 0.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.25, 16]} />
        <meshStandardMaterial color="#3b2f24" roughness={0.98} />
      </mesh>
      {/* Slender forked trunk */}
      <mesh position={[0, 0.96, 0]} rotation={[0.04, 0, -0.05]} material={barkMat} castShadow>
        <cylinderGeometry args={[0.032, 0.055, 0.88, 8]} />
      </mesh>
      <mesh position={[-0.1, 1.24, 0.06]} rotation={[0.16, 0, 0.34]} material={barkMat}>
        <cylinderGeometry args={[0.018, 0.028, 0.44, 6]} />
      </mesh>
      <mesh position={[0.11, 1.26, -0.05]} rotation={[-0.12, 0, -0.32]} material={barkMat}>
        <cylinderGeometry args={[0.018, 0.028, 0.44, 6]} />
      </mesh>
      {/* Layered soft olive foliage clusters */}
      {clusters.map(([x, y, z, r], i) => (
        <mesh
          key={i}
          position={[x, y, z]}
          material={i % 2 === 0 ? leafMat : leafMatAlt}
          castShadow
        >
          <dodecahedronGeometry args={[r, 1]} />
        </mesh>
      ))}
    </group>
  );
}

/** Warm glass & brass architectural lantern (indoor or terrace) */
function BrassLantern({
  position,
  scale = 1,
  brassMat,
  glowMat,
}: {
  position: [number, number, number];
  scale?: number;
  brassMat: THREE.Material;
  glowMat: THREE.Material;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.015, 0]} material={brassMat} castShadow>
        <boxGeometry args={[0.18, 0.03, 0.18]} />
      </mesh>
      <mesh position={[0, 0.16, 0]}>
        <boxGeometry args={[0.14, 0.26, 0.14]} />
        <meshPhysicalMaterial color="#fff8ea" roughness={0.1} transparent opacity={0.34} />
      </mesh>
      <mesh position={[0, 0.12, 0]} material={glowMat}>
        <cylinderGeometry args={[0.028, 0.032, 0.1, 10]} />
      </mesh>
      <mesh position={[0, 0.3, 0]} material={brassMat}>
        <boxGeometry args={[0.19, 0.03, 0.19]} />
      </mesh>
      <mesh position={[0, 0.36, 0]} material={brassMat}>
        <coneGeometry args={[0.09, 0.1, 4]} />
      </mesh>
    </group>
  );
}

/** Dining place setting: woven placemat + porcelain plate + folded olive napkin */
function PlaceSetting({
  position,
  brassMat,
  oliveMat,
}: {
  position: [number, number, number];
  brassMat: THREE.Material;
  oliveMat: THREE.Material;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.004, 0]}>
        <cylinderGeometry args={[0.165, 0.165, 0.006, 20]} />
        <meshStandardMaterial color="#c9bda8" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.012, 0]}>
        <cylinderGeometry args={[0.12, 0.105, 0.014, 20]} />
        <meshStandardMaterial color="#f6f3ed" roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.022, 0]} material={oliveMat}>
        <boxGeometry args={[0.08, 0.012, 0.13]} />
      </mesh>
      <mesh position={[0, 0.024, 0]} material={brassMat}>
        <torusGeometry args={[0.018, 0.004, 6, 12]} />
      </mesh>
    </group>
  );
}

/** Soft ambient golden dust motes drifting inside the double-height Entrance Foyer */
function FoyerDustMotes() {
  const ref = useRef<THREE.Points>(null);

  const geo = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution inside foyer sunbeams
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      arr[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 4.4;
      arr[i * 3 + 1] = 0.8 + (s2 - Math.floor(s2)) * 4.8;
      arr[i * 3 + 2] = 4.6 + (s3 - Math.floor(s3)) * 4.2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = Math.sin(clock.getElapsedTime() * 0.35) * 0.08;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        color="#ffe8bc"
        size={0.04}
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * FULL LUXURY INTERIOR DECORATION, ARTWORK & GRAPHICS STAGING
 * Pure 3D procedural geometry + GPU CanvasTexture gallery graphics.
 * Zero external image files, zero human/animal statues, zero wine racks/bar counters.
 */
function syncDecorMood(
  mats: { glow: THREE.MeshStandardMaterial; fireEmber: THREE.MeshStandardMaterial },
  isDay: boolean
) {
  mats.glow.emissiveIntensity = isDay ? 1.35 : 2.35;
  mats.fireEmber.emissiveIntensity = isDay ? 0.4 : 2.8;
}

export function VillaDecor({ lightingMode }: VillaDecorProps) {
  const isDay = lightingMode === "day";

  const { art, mats, loungerGeo, armchairSeatGeo, armchairBackGeo } = useMemo(() => {
    const a = buildProceduralArt();
    const m = {
      brass: new THREE.MeshStandardMaterial({
        color: "#d4ae64",
        roughness: 0.22,
        metalness: 0.94,
        envMapIntensity: 1.6,
      }),
      walnut: new THREE.MeshStandardMaterial({
        color: "#523724",
        roughness: 0.45,
        metalness: 0.04,
      }),
      limestone: new THREE.MeshStandardMaterial({
        color: "#d9ccb6",
        roughness: 0.88,
      }),
      ceramic: new THREE.MeshStandardMaterial({
        color: "#ece5d8",
        roughness: 0.32,
        metalness: 0.05,
      }),
      linen: new THREE.MeshStandardMaterial({
        color: "#eee7da",
        roughness: 0.94,
      }),
      olive: new THREE.MeshStandardMaterial({
        color: "#5f6e3d",
        roughness: 0.92,
      }),
      oliveLeaf: new THREE.MeshStandardMaterial({
        color: "#566a3c",
        roughness: 0.85,
      }),
      oliveLeafAlt: new THREE.MeshStandardMaterial({
        color: "#6e8250",
        roughness: 0.85,
      }),
      bark: new THREE.MeshStandardMaterial({
        color: "#694e39",
        roughness: 0.95,
      }),
      glow: new THREE.MeshStandardMaterial({
        color: "#fff3d6",
        emissive: "#ffc978",
        emissiveIntensity: 1.9,
        toneMapped: false,
      }),
      fireEmber: new THREE.MeshStandardMaterial({
        color: "#ff9b42",
        emissive: "#ff6b1a",
        emissiveIntensity: 2.4,
        toneMapped: false,
      }),
      crystal: new THREE.MeshPhysicalMaterial({
        color: "#ffffff",
        roughness: 0.04,
        metalness: 0.15,
        transparent: true,
        opacity: 0.65,
      }),
      darkLeather: new THREE.MeshStandardMaterial({
        color: "#32261e",
        roughness: 0.52,
      }),
      porcelain: new THREE.MeshStandardMaterial({
        color: "#f7f4ef",
        roughness: 0.25,
      }),
      darkStone: new THREE.MeshStandardMaterial({
        color: "#2b2f33",
        roughness: 0.62,
      }),
      bookCreamMat: new THREE.MeshStandardMaterial({ map: a.bookCream, roughness: 0.72 }),
      bookNavyMat: new THREE.MeshStandardMaterial({ map: a.bookNavy, roughness: 0.72 }),
      quranMat: new THREE.MeshStandardMaterial({ map: a.quranCover, roughness: 0.58 }),
    };

    return {
      art: a,
      mats: m,
      loungerGeo: new RoundedBoxGeometry(0.84, 0.12, 1.95, 3, 0.04),
      armchairSeatGeo: new RoundedBoxGeometry(0.76, 0.24, 0.74, 3, 0.08),
      armchairBackGeo: new RoundedBoxGeometry(0.76, 0.44, 0.18, 3, 0.07),
    };
  }, []);

  useEffect(() => {
    syncDecorMood(mats, isDay);
  }, [isDay, mats]);

  useEffect(() => {
    Object.values(art).forEach((val) => {
      if (val && typeof val === "object" && "needsUpdate" in val) {
        (val as THREE.Texture).needsUpdate = true;
      }
    });
    return () => {
      art.dispose();
      Object.values(mats).forEach((m) => m.dispose());
      loungerGeo.dispose();
      armchairSeatGeo.dispose();
      armchairBackGeo.dispose();
    };
  }, [art, mats, loungerGeo, armchairSeatGeo, armchairBackGeo]);

  const qiblaYaw = Math.PI * 1.5 - DOHA_QIBLA_RAD;

  return (
    <group name="rv-villa-decor">
      {/* ==================== 1 & 2. ENTRANCE FOYER ==================== */}
      {/* Waterjet marble & brass 8-point star floor medallion */}
      <mesh position={[0, 0.008, 7.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.38, 48]} />
        <meshStandardMaterial
          map={art.floorMedallion}
          roughness={0.2}
          metalness={0.08}
          envMapIntensity={1.3}
        />
      </mesh>
      {/* Foyer gallery artwork above console */}
      <FramedArt
        position={[-2.82, 2.05, 5.2]}
        rotY={Math.PI / 2}
        width={1.15}
        height={1.45}
        texture={art.artMajlis}
        brassMat={mats.brass}
        walnutMat={mats.walnut}
        glowMat={mats.glow}
        withPictureLight
      />
      {/* Console styling: stacked linen art books + brass lantern */}
      <mesh position={[-2.48, 0.96, 4.7]} material={mats.bookNavyMat} castShadow>
        <boxGeometry args={[0.28, 0.045, 0.36]} />
      </mesh>
      <mesh position={[-2.48, 1.0, 4.7]} rotation={[0, 0.14, 0]} material={mats.bookCreamMat} castShadow>
        <boxGeometry args={[0.24, 0.036, 0.3]} />
      </mesh>
      <BrassLantern position={[-2.46, 0.93, 5.75]} brassMat={mats.brass} glowMat={mats.glow} />
      {/* Sculpted corner olive tree in foyer */}
      <OliveTreePlanter
        position={[-2.15, 0, 9.05]}
        scale={1.12}
        potMat={mats.limestone}
        barkMat={mats.bark}
        leafMat={mats.oliveLeaf}
        leafMatAlt={mats.oliveLeafAlt}
      />
      {/* Atmospheric golden foyer dust motes */}
      <FoyerDustMotes />

      {/* ==================== 3. GUEST MAJLIS ==================== */}
      {/* Statement North privacy wall artwork + twin brass sconces */}
      <FramedArt
        position={[7.2, 2.08, 1.66]}
        width={1.65}
        height={2.05}
        texture={art.artMajlis}
        brassMat={mats.brass}
        walnutMat={mats.walnut}
        glowMat={mats.glow}
        withPictureLight
      />
      <mesh position={[5.95, 2.08, 1.68]} material={mats.glow}>
        <cylinderGeometry args={[0.04, 0.04, 0.56, 12]} />
      </mesh>
      <mesh position={[8.45, 2.08, 1.68]} material={mats.glow}>
        <cylinderGeometry args={[0.04, 0.04, 0.56, 12]} />
      </mesh>
      {/* Complete Qatari hospitality tray: 4 finjan cups + ceramic dates bowl + art books */}
      <group position={[7.1, 0.39, 5.5]}>
        {[
          [-0.22, -0.14],
          [-0.08, -0.22],
          [0.06, -0.19],
          [0.18, 0.14],
        ].map(([cx, cz], i) => (
          <mesh key={i} position={[cx, 0.048, cz]} material={mats.porcelain} castShadow>
            <cylinderGeometry args={[0.032, 0.024, 0.052, 12]} />
          </mesh>
        ))}
        {/* Dates bowl */}
        <mesh position={[0.02, 0.055, 0.16]} material={mats.ceramic} castShadow>
          <cylinderGeometry args={[0.085, 0.055, 0.055, 16]} />
        </mesh>
        <mesh position={[0.02, 0.085, 0.16]} material={mats.darkLeather}>
          <sphereGeometry args={[0.04, 10, 8]} />
        </mesh>
      </group>
      <mesh position={[7.1, 0.4, 4.78]} material={mats.bookCreamMat} castShadow>
        <boxGeometry args={[0.36, 0.045, 0.28]} />
      </mesh>
      <mesh position={[7.1, 0.44, 4.78]} rotation={[0, -0.18, 0]} material={mats.bookNavyMat} castShadow>
        <boxGeometry args={[0.3, 0.035, 0.24]} />
      </mesh>
      {/* Majlis chandelier crystal rods ring */}
      {Array.from({ length: 16 }).map((_, i) => {
        const ang = (i / 16) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[7.1 + Math.cos(ang) * 0.78, 3.16, 5.5 + Math.sin(ang) * 0.78]}
            material={mats.crystal}
          >
            <cylinderGeometry args={[0.012, 0.008, 0.36, 8]} />
          </mesh>
        );
      })}
      {/* Twin corner olive trees framing the East mashrabiya bay */}
      <OliveTreePlanter
        position={[9.58, 0, 2.25]}
        scale={1.08}
        potMat={mats.limestone}
        barkMat={mats.bark}
        leafMat={mats.oliveLeaf}
        leafMatAlt={mats.oliveLeafAlt}
      />
      <OliveTreePlanter
        position={[9.58, 0, 8.75]}
        scale={1.08}
        potMat={mats.limestone}
        barkMat={mats.bark}
        leafMat={mats.oliveLeaf}
        leafMatAlt={mats.oliveLeafAlt}
      />

      {/* ==================== 4. FAMILY DINING ==================== */}
      {/* Full 10-seat place settings */}
      {[0, 1, 2, 3, 4].map((idx) => {
        const zPos = -0.35 + idx * 0.68;
        return (
          <group key={idx}>
            <PlaceSetting position={[-0.55, 0.794, zPos]} brassMat={mats.brass} oliveMat={mats.olive} />
            <PlaceSetting position={[0.15, 0.794, zPos]} brassMat={mats.brass} oliveMat={mats.olive} />
          </group>
        );
      })}
      {/* Table centerpiece: low ceramic bowl + glowing brass taper candles */}
      <mesh position={[-0.2, 0.835, 1.0]} material={mats.ceramic} castShadow>
        <cylinderGeometry args={[0.16, 0.11, 0.09, 20]} />
      </mesh>
      <mesh position={[-0.2, 0.895, 1.0]} material={mats.oliveLeaf}>
        <dodecahedronGeometry args={[0.11, 0]} />
      </mesh>
      {[-0.45, 0.45].map((dz, i) => (
        <group key={i} position={[-0.2, 0.794, 1.0 + dz]}>
          <mesh position={[0, 0.09, 0]} material={mats.brass}>
            <cylinderGeometry args={[0.016, 0.042, 0.18, 12]} />
          </mesh>
          <mesh position={[0, 0.22, 0]} material={mats.glow}>
            <cylinderGeometry args={[0.01, 0.012, 0.1, 8]} />
          </mesh>
        </group>
      ))}
      {/* West dining sideboard credenza + framed artwork */}
      <mesh position={[-2.62, 0.42, 1.2]} material={mats.walnut} castShadow receiveShadow>
        <boxGeometry args={[0.48, 0.84, 2.2]} />
      </mesh>
      <mesh position={[-2.62, 0.855, 1.2]} material={mats.ceramic} castShadow>
        <boxGeometry args={[0.5, 0.035, 2.24]} />
      </mesh>
      <BrassLantern position={[-2.6, 0.87, 0.45]} brassMat={mats.brass} glowMat={mats.glow} />
      <FramedArt
        position={[-2.82, 1.98, 1.2]}
        rotY={Math.PI / 2}
        width={1.75}
        height={1.1}
        texture={art.artLiving}
        brassMat={mats.brass}
        walnutMat={mats.walnut}
        glowMat={mats.glow}
        withPictureLight
      />

      {/* ==================== 5. FAMILY LIVING ==================== */}
      {/* Sculpted accent lounge armchair + round marble side table (well clear of camera aisle) */}
      <group position={[0.35, 0, -6.1]} rotation={[0, -0.45, 0]}>
        <mesh position={[0, 0.36, 0]} geometry={armchairSeatGeo} material={mats.olive} castShadow receiveShadow />
        <mesh position={[0, 0.64, -0.28]} geometry={armchairBackGeo} material={mats.olive} castShadow receiveShadow />
        <mesh position={[-0.26, 0.14, -0.26]} material={mats.walnut}>
          <cylinderGeometry args={[0.025, 0.02, 0.28, 10]} />
        </mesh>
        <mesh position={[0.26, 0.14, -0.26]} material={mats.walnut}>
          <cylinderGeometry args={[0.025, 0.02, 0.28, 10]} />
        </mesh>
        <mesh position={[-0.26, 0.14, 0.26]} material={mats.walnut}>
          <cylinderGeometry args={[0.025, 0.02, 0.28, 10]} />
        </mesh>
        <mesh position={[0.26, 0.14, 0.26]} material={mats.walnut}>
          <cylinderGeometry args={[0.025, 0.02, 0.28, 10]} />
        </mesh>
      </group>
      <mesh position={[-0.3, 0.26, -6.3]} material={mats.brass} castShadow>
        <cylinderGeometry args={[0.16, 0.2, 0.5, 16]} />
      </mesh>
      <mesh position={[-0.3, 0.525, -6.3]} material={mats.ceramic} castShadow>
        <cylinderGeometry args={[0.26, 0.26, 0.035, 24]} />
      </mesh>
      {/* Living coffee table staging */}
      <mesh position={[1.4, 0.44, -4.15]} material={mats.bookNavyMat} castShadow>
        <boxGeometry args={[0.36, 0.04, 0.28]} />
      </mesh>
      <mesh position={[1.4, 0.475, -4.15]} rotation={[0, 0.18, 0]} material={mats.bookCreamMat} castShadow>
        <boxGeometry args={[0.3, 0.034, 0.24]} />
      </mesh>
      <BrassLantern position={[1.4, 0.42, -4.85]} scale={0.92} brassMat={mats.brass} glowMat={mats.glow} />
      {/* Media wall recessed shelf decor on console */}
      <mesh position={[4.12, 0.62, -5.6]} material={mats.ceramic} castShadow>
        <cylinderGeometry args={[0.075, 0.095, 0.28, 14]} />
      </mesh>
      <mesh position={[4.12, 0.57, -3.4]} material={mats.brass} castShadow>
        <sphereGeometry args={[0.095, 16, 16]} />
      </mesh>
      {/* Tall olive planter beside courtyard sliders */}
      <OliveTreePlanter
        position={[3.8, 0, -6.7]}
        scale={1.05}
        potMat={mats.limestone}
        barkMat={mats.bark}
        leafMat={mats.oliveLeaf}
        leafMatAlt={mats.oliveLeafAlt}
      />

      {/* ==================== 6a. SHOW KITCHEN ==================== */}
      {/* 3 warm brushed-brass dome pendants over marble island */}
      {[-0.95, 0, 0.95].map((dx, i) => (
        <group key={i} position={[-6.4 + dx, 2.38, -3.25]}>
          <mesh position={[0, 0.55, 0]} material={mats.brass}>
            <cylinderGeometry args={[0.012, 0.012, 1.1, 8]} />
          </mesh>
          <mesh material={mats.brass} castShadow>
            <cylinderGeometry args={[0.06, 0.16, 0.18, 20]} />
          </mesh>
          <mesh position={[0, -0.09, 0]} material={mats.glow}>
            <sphereGeometry args={[0.055, 14, 14]} />
          </mesh>
        </group>
      ))}
      {/* Island styling: walnut serving board, fruit bowl & ceramic crock (ZERO bar/wine items!) */}
      <mesh position={[-5.75, 0.955, -3.25]} material={mats.walnut} castShadow>
        <boxGeometry args={[0.42, 0.025, 0.32]} />
      </mesh>
      <mesh position={[-7.05, 0.99, -3.25]} material={mats.ceramic} castShadow>
        <cylinderGeometry args={[0.16, 0.1, 0.09, 20]} />
      </mesh>
      <mesh position={[-7.01, 1.05, -3.23]} material={mats.oliveLeaf}>
        <sphereGeometry args={[0.042, 12, 12]} />
      </mesh>
      <mesh position={[-7.09, 1.05, -3.28]} material={mats.oliveLeafAlt}>
        <sphereGeometry args={[0.04, 12, 12]} />
      </mesh>
      <mesh position={[-6.0, 1.02, -3.1]} material={mats.ceramic} castShadow>
        <cylinderGeometry args={[0.055, 0.06, 0.16, 14]} />
      </mesh>

      {/* ==================== 7. PRAYER ROOM (253.05° DOHA QIBLA) ==================== */}
      {/* Symmetrical hanging brass mosque-style lantern above prayer rugs */}
      <group position={[-6.8, 2.7, -9.9]}>
        <mesh position={[0, 0.55, 0]} material={mats.brass}>
          <cylinderGeometry args={[0.012, 0.012, 1.1, 8]} />
        </mesh>
        <BrassLantern position={[0, -0.18, 0]} scale={1.15} brassMat={mats.brass} glowMat={mats.glow} />
      </group>
      {/* Low walnut Quran rehal stand & geometric emerald-gold volume facing 253° Qibla */}
      <group position={[-7.85, 0.02, -9.9]} rotation={[0, qiblaYaw, 0]}>
        <mesh position={[0, 0.18, 0]} rotation={[0.4, 0, 0]} material={mats.walnut} castShadow>
          <boxGeometry args={[0.32, 0.03, 0.42]} />
        </mesh>
        <mesh position={[0, 0.18, 0]} rotation={[-0.4, 0, 0]} material={mats.walnut} castShadow>
          <boxGeometry args={[0.32, 0.03, 0.42]} />
        </mesh>
        <mesh position={[0, 0.28, 0]} material={mats.quranMat} castShadow>
          <boxGeometry args={[0.24, 0.04, 0.32]} />
        </mesh>
      </group>
      {/* Pair of serene flanking floor lanterns */}
      <BrassLantern position={[-8.35, 0.02, -8.08]} scale={1.05} brassMat={mats.brass} glowMat={mats.glow} />
      <BrassLantern position={[-8.35, 0.02, -11.2]} scale={1.05} brassMat={mats.brass} glowMat={mats.glow} />

      {/* ==================== 8. MASTER SUITE + WALK-IN WARDROBE ==================== */}
      {/* Calm desert dune artwork above fluted walnut headboard */}
      <FramedArt
        position={[-9.52, 2.02, -16.3]}
        rotY={Math.PI / 2}
        width={1.75}
        height={1.05}
        texture={art.artMaster}
        brassMat={mats.brass}
        walnutMat={mats.walnut}
        glowMat={mats.glow}
        withPictureLight
      />
      {/* Upholstered linen bed-end bench */}
      <mesh position={[-7.08, 0.24, -16.3]} material={mats.linen} castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.28, 1.55]} />
      </mesh>
      <mesh position={[-7.08, 0.08, -16.9]} material={mats.brass}>
        <cylinderGeometry args={[0.025, 0.02, 0.16, 10]} />
      </mesh>
      <mesh position={[-7.08, 0.08, -15.7]} material={mats.brass}>
        <cylinderGeometry args={[0.025, 0.02, 0.16, 10]} />
      </mesh>
      {/* Nightstand styling */}
      <mesh position={[-9.32, 0.59, -17.7]} material={mats.ceramic} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 0.14, 14]} />
      </mesh>
      <mesh position={[-9.32, 0.54, -14.9]} material={mats.bookCreamMat} castShadow>
        <boxGeometry args={[0.24, 0.036, 0.2]} />
      </mesh>
      {/* Illuminated interior wardrobe hanging garment silhouettes & storage boxes */}
      {[-9.0, -8.5, -8.0, -7.5, -7.0, -6.5, -6.0].map((wx, i) => (
        <mesh
          key={i}
          position={[wx, 1.48, -18.48]}
          material={i % 2 === 0 ? mats.linen : i % 3 === 0 ? mats.olive : mats.darkLeather}
        >
          <boxGeometry args={[0.14, 0.85 + (i % 2) * 0.18, 0.42]} />
        </mesh>
      ))}
      <mesh position={[-8.6, 0.52, -18.48]} material={mats.ceramic}>
        <boxGeometry args={[0.46, 0.24, 0.42]} />
      </mesh>
      <mesh position={[-7.8, 0.52, -18.48]} material={mats.darkLeather}>
        <boxGeometry args={[0.46, 0.24, 0.42]} />
      </mesh>

      {/* ==================== 9. COURTYARD & POOL (DUSK) ==================== */}
      {/* Two resort sun loungers flanking the North pool deck */}
      {[0.4, 2.4].map((lx, i) => (
        <group key={i} position={[lx, 0, -15.35]}>
          <mesh position={[0, 0.18, 0]} material={mats.walnut} castShadow receiveShadow>
            <boxGeometry args={[0.88, 0.16, 1.98]} />
          </mesh>
          <mesh position={[0, 0.3, 0]} geometry={loungerGeo} material={mats.linen} castShadow receiveShadow />
          <mesh position={[0, 0.38, 0.65]} material={mats.olive} castShadow>
            <cylinderGeometry args={[0.07, 0.07, 0.56, 12]} />
          </mesh>
        </group>
      ))}
      {/* Sculpted fire-pit bowl & glowing embers on East terrace */}
      <group position={[6.15, 0, -13.6]}>
        <mesh position={[0, 0.24, 0]} material={mats.darkStone} castShadow receiveShadow>
          <cylinderGeometry args={[0.62, 0.46, 0.48, 24]} />
        </mesh>
        <mesh position={[0, 0.49, 0]} material={mats.fireEmber}>
          <cylinderGeometry args={[0.38, 0.38, 0.05, 18]} />
        </mesh>
      </group>
      {/* Low outdoor limestone lounge pair beside fire pit */}
      {[
        [6.15, -12.15, Math.PI],
        [6.15, -15.05, 0],
      ].map(([cx, cz, rot], i) => (
        <group key={i} position={[cx, 0, cz]} rotation={[0, rot, 0]}>
          <mesh position={[0, 0.32, 0]} geometry={armchairSeatGeo} material={mats.linen} castShadow receiveShadow />
          <mesh position={[0, 0.58, -0.28]} geometry={armchairBackGeo} material={mats.limestone} castShadow receiveShadow />
        </group>
      ))}
      {/* Warm architectural garden bollard lights framing the pool terrace */}
      {[
        [-1.3, -10.3],
        [-1.3, -14.3],
        [5.3, -10.3],
        [5.3, -14.3],
        [0.4, -19.2],
        [5.2, -19.2],
      ].map(([bx, bz], i) => (
        <group key={i} position={[bx, 0, bz]}>
          <mesh position={[0, 0.32, 0]} material={mats.darkStone} castShadow>
            <cylinderGeometry args={[0.055, 0.065, 0.64, 12]} />
          </mesh>
          <mesh position={[0, 0.58, 0]} material={mats.glow}>
            <cylinderGeometry args={[0.058, 0.058, 0.14, 12]} />
          </mesh>
        </group>
      ))}
      {/* Courtyard corner olive planters */}
      <OliveTreePlanter
        position={[-1.8, 0, -18.8]}
        scale={1.25}
        potMat={mats.limestone}
        barkMat={mats.bark}
        leafMat={mats.oliveLeaf}
        leafMatAlt={mats.oliveLeafAlt}
      />
      <OliveTreePlanter
        position={[7.5, 0, -10.8]}
        scale={1.15}
        potMat={mats.limestone}
        barkMat={mats.bark}
        leafMat={mats.oliveLeaf}
        leafMatAlt={mats.oliveLeafAlt}
      />
    </group>
  );
}
