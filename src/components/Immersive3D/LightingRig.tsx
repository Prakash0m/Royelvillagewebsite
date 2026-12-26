"use client";

import { Suspense, useMemo, useEffect } from "react";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

export type LightingMode = "day" | "evening";

interface LightingRigProps {
  mode: LightingMode;
}

function SkyDome({ mode }: { mode: LightingMode }) {
  const isDay = mode === "day";

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(isDay ? "#6f9fc7" : "#0b1a2e") },
        midColor: { value: new THREE.Color(isDay ? "#c9dce8" : "#1f334f") },
        horizonColor: { value: new THREE.Color(isDay ? "#f4ead9" : "#d98952") },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = clamp(normalize(vWorldPos).y, 0.0, 1.0);
          vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.24, h));
          col = mix(col, topColor, smoothstep(0.24, 0.82, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, [isDay]);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  return (
    <mesh name="rv-sky-dome" scale={75}>
      <sphereGeometry args={[1, 24, 16]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

/**
 * Physical Day / Evening lighting rig with offline-safe procedural Lightformer IBL.
 * Wrapped cleanly inside Suspense so Environment never blocks frame 1.
 */
export function LightingRig({ mode }: LightingRigProps) {
  const isDay = mode === "day";

  return (
    <group name="rv-lighting-rig">
      <color attach="background" args={[isDay ? "#dbe5ec" : "#0d1c30"]} />
      <fog attach="fog" args={[isDay ? "#e9e3d8" : "#16263c", 28, 68]} />

      <SkyDome mode={mode} />

      <Suspense fallback={null}>
        <Environment resolution={128} frames={1} environmentIntensity={isDay ? 0.65 : 0.45}>
          <Lightformer
            form="rect"
            intensity={isDay ? 2.1 : 0.7}
            color={isDay ? "#fff7e8" : "#3a5680"}
            position={[0, 14, -10]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[26, 26, 1]}
          />
          <Lightformer
            form="ring"
            intensity={isDay ? 1.4 : 2.0}
            color="#ffdca8"
            position={[6, 5, 5]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={8}
          />
          <Lightformer
            form="rect"
            intensity={isDay ? 1.7 : 0.85}
            color={isDay ? "#fff2db" : "#f0a065"}
            position={[14, 4, -14]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[18, 8, 1]}
          />
          <Lightformer
            form="rect"
            intensity={isDay ? 0.5 : 0.25}
            color="#a89882"
            position={[0, -6, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[40, 40, 1]}
          />
        </Environment>
      </Suspense>

      <hemisphereLight
        args={[isDay ? "#f4f8fc" : "#496993", isDay ? "#cbb293" : "#423225", isDay ? 1.05 : 0.55]}
      />
      <ambientLight intensity={isDay ? 0.52 : 0.28} color={isDay ? "#fffaf2" : "#a9c3e6"} />

      <directionalLight
        position={isDay ? [14, 21, 12] : [16, 8, -14]}
        intensity={isDay ? 2.1 : 0.65}
        color={isDay ? "#fff3dc" : "#f5a56c"}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={24}
        shadow-camera-bottom={-24}
        shadow-camera-near={2}
        shadow-camera-far={60}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      <pointLight position={[0, 5.4, 7.0]} intensity={isDay ? 14 : 26} distance={15} decay={2} color="#ffe4bc" />
      <pointLight position={[7.1, 3.15, 5.5]} intensity={isDay ? 16 : 32} distance={15} decay={2} color="#ffdba8" />
      <pointLight position={[-0.2, 2.25, 1.0]} intensity={isDay ? 12 : 24} distance={12} decay={2} color="#ffe1b6" />
      <pointLight position={[1.0, 3.6, -4.5]} intensity={isDay ? 11 : 26} distance={14} decay={2} color="#ffdfb2" />
      <pointLight position={[-6.4, 2.9, -4.0]} intensity={isDay ? 12 : 22} distance={11} decay={2} color="#fff0d8" />
      <pointLight position={[-7.6, 2.2, -9.2]} intensity={isDay ? 10 : 18} distance={10} decay={2} color="#ffd9a0" />
      <pointLight position={[-7.2, 2.7, -16.2]} intensity={isDay ? 10 : 22} distance={12} decay={2} color="#ffdfba" />
      <pointLight position={[2.0, 0.9, -12.3]} intensity={isDay ? 4 : 24} distance={14} decay={2} color="#3dd3cf" />
      <pointLight position={[5.8, 1.4, -17.5]} intensity={isDay ? 2 : 16} distance={12} decay={2} color="#ffbd78" />
    </group>
  );
}
