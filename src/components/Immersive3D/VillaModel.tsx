"use client";

import {
  Component,
  Suspense,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { VILLA_MODEL_URL } from "./config";

interface ModelErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

class ModelErrorBoundary extends Component<
  ModelErrorBoundaryProps,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export interface DiscoveredCameraPath {
  positions: THREE.Vector3[];
  targets: THREE.Vector3[];
}

function LoadedGlbScene({
  url,
  onPathDiscovered,
}: {
  url: string;
  onPathDiscovered?: (path: DiscoveredCameraPath) => void;
}) {
  const { scene } = useGLTF(url);

  useEffect(() => {
    if (!onPathDiscovered) return;
    const camNodes: Array<{ idx: number; vec: THREE.Vector3 }> = [];
    const targetNodes: Array<{ idx: number; vec: THREE.Vector3 }> = [];

    scene.updateMatrixWorld(true);
    scene.traverse((obj) => {
      const camMatch = /^CAM_(\d+)$/i.exec(obj.name);
      if (camMatch) {
        const pos = new THREE.Vector3();
        obj.getWorldPosition(pos);
        camNodes.push({ idx: Number(camMatch[1]), vec: pos });
      }
      const tgtMatch = /^TARGET_(\d+)$/i.exec(obj.name);
      if (tgtMatch) {
        const pos = new THREE.Vector3();
        obj.getWorldPosition(pos);
        targetNodes.push({ idx: Number(tgtMatch[1]), vec: pos });
      }
    });

    if (camNodes.length >= 2 && targetNodes.length >= 2) {
      camNodes.sort((a, b) => a.idx - b.idx);
      targetNodes.sort((a, b) => a.idx - b.idx);
      onPathDiscovered({
        positions: camNodes.map((n) => n.vec),
        targets: targetNodes.map((n) => n.vec),
      });
    }
  }, [scene, onPathDiscovered]);

  return <primitive object={scene} />;
}

interface VillaModelProps {
  fallback: ReactNode;
  onPathDiscovered?: (path: DiscoveredCameraPath) => void;
}

/**
 * Probes /models/interior.glb via HEAD.
 * If a Cycles-baked Draco/Meshopt/KTX2 GLB is supplied later (with optional CAM_01/TARGET_01 empties),
 * it loads automatically; otherwise it renders the procedural PBR villa cleanly without 404 console noise.
 */
export function VillaModel({ fallback, onPathDiscovered }: VillaModelProps) {
  const [glbAvailable, setGlbAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(VILLA_MODEL_URL, { method: "HEAD" })
      .then((res) => {
        if (!cancelled && res.ok) {
          setGlbAvailable(true);
        }
      })
      .catch(() => {
        // Silent fallback to procedural PBR villa
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!glbAvailable) {
    return <>{fallback}</>;
  }

  return (
    <ModelErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <LoadedGlbScene url={VILLA_MODEL_URL} onPathDiscovered={onPathDiscovered} />
      </Suspense>
    </ModelErrorBoundary>
  );
}
