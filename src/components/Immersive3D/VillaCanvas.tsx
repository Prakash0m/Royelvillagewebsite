"use client";

import {
  Component,
  Suspense,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import type { Locale } from "@/types";
import type { VillaHotspot, VillaStageId } from "./config";
import { CameraRig } from "./CameraRig";
import { HotspotMarkers } from "./HotspotMarkers";
import { LightingRig, type LightingMode } from "./LightingRig";
import { ProceduralVilla } from "./ProceduralVilla";
import { VillaDecor } from "./VillaDecor";
import { VillaModel, type DiscoveredCameraPath } from "./VillaModel";

class CanvasErrorBoundary extends Component<
  { children: ReactNode; onError: (message?: string) => void },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("[RoyalVillage 3D Error]", error, info);
    this.props.onError(error?.message || "3D rendering error");
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

interface VillaCanvasProps {
  locale: Locale;
  activeStageId: VillaStageId;
  lightingMode: LightingMode;
  selectedHotspotId: string | null;
  onSelectHotspot: (spot: VillaHotspot) => void;
  progressRef: MutableRefObject<number>;
  exploreMode: boolean;
  lookOffsetRef: MutableRefObject<{ yaw: number; pitch: number }>;
  mouseParallaxRef: MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  active: boolean;
  onWebGLUnavailable: (message?: string) => void;
}

/**
 * Pure 3D R3F Canvas — Blender-like ACES filmic look, ZERO flat images,
 * always visible immediately on Frame 1, pauses continuous loop off screen.
 */
export function VillaCanvas({
  locale,
  activeStageId,
  lightingMode,
  selectedHotspotId,
  onSelectHotspot,
  progressRef,
  exploreMode,
  lookOffsetRef,
  mouseParallaxRef,
  reducedMotion,
  active,
  onWebGLUnavailable,
}: VillaCanvasProps) {
  const [contextLost, setContextLost] = useState(false);
  const [customPath, setCustomPath] = useState<DiscoveredCameraPath | null>(null);

  if (contextLost) return null;

  return (
    <CanvasErrorBoundary onError={onWebGLUnavailable}>
      <Canvas
        className="h-full w-full"
        style={{ width: "100%", height: "100%", display: "block" }}
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "demand"}
        shadows
        camera={{ position: [0.3, 2.0, 9.1], fov: 54, near: 0.15, far: 140 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: lightingMode === "day" ? 1.15 : 1.18,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            "webglcontextlost",
            (e) => {
              e.preventDefault();
              setContextLost(true);
              onWebGLUnavailable("WebGL context lost");
            },
            { once: true }
          );
        }}
      >
        <LightingRig mode={lightingMode} />

        <Suspense fallback={null}>
          <VillaModel
            onPathDiscovered={setCustomPath}
            fallback={
              <>
                <ProceduralVilla lightingMode={lightingMode} />
                <VillaDecor lightingMode={lightingMode} />
              </>
            }
          />
        </Suspense>

        <HotspotMarkers
          locale={locale}
          activeStageId={activeStageId}
          selectedId={selectedHotspotId}
          exploreMode={exploreMode}
          onSelect={onSelectHotspot}
        />

        <CameraRig
          progressRef={progressRef}
          exploreMode={exploreMode}
          lookOffsetRef={lookOffsetRef}
          mouseParallaxRef={mouseParallaxRef}
          reducedMotion={reducedMotion}
          customPath={customPath}
        />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
