"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { CAMERA_WAYPOINTS } from "./config";
import type { DiscoveredCameraPath } from "./VillaModel";

interface CameraRigProps {
  /** Normalized 0..1 scroll progress updated smoothly by GSAP ScrollTrigger */
  progressRef: MutableRefObject<number>;
  /** When true, pointer drag rotates camera freely around its current position */
  exploreMode: boolean;
  /** Shared look-offset ref written by pointer handlers outside R3F canvas */
  lookOffsetRef: MutableRefObject<{ yaw: number; pitch: number }>;
  /** Subtle mouse parallax ref (±5° yaw / ±3° pitch on desktop non-touch) */
  mouseParallaxRef: MutableRefObject<{ x: number; y: number }>;
  /** Reduced motion disables parallax and snaps immediately to target stage */
  reducedMotion: boolean;
  /** Optional CAM_01/TARGET_01 overrides discovered inside /models/interior.glb */
  customPath?: DiscoveredCameraPath | null;
}

/**
 * Dual centripetal Catmull-Rom camera rig driven strictly by GSAP ScrollTrigger progress.
 * Never uses drei ScrollControls. Adjusts FOV cleanly for ultrawide & portrait phones.
 */
export function CameraRig({
  progressRef,
  exploreMode,
  lookOffsetRef,
  mouseParallaxRef,
  reducedMotion,
  customPath = null,
}: CameraRigProps) {
  const { camera, size } = useThree();
  const smoothedProgressRef = useRef(0);
  const targetFovRef = useRef(54);
  const currentPosRef = useRef(new THREE.Vector3(...CAMERA_WAYPOINTS[0].position));
  const currentTargetRef = useRef(new THREE.Vector3(...CAMERA_WAYPOINTS[0].target));
  const currentParallaxRef = useRef({ x: 0, y: 0 });
  const currentLookOffsetRef = useRef({ yaw: 0, pitch: 0 });

  // Reusable scratch objects (zero per-frame allocations)
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const forwardDir = useMemo(() => new THREE.Vector3(), []);
  const rotEuler = useMemo(() => new THREE.Euler(0, 0, 0, "YXZ"), []);

  const { posCurve, targetCurve } = useMemo(() => {
    const posPoints =
      customPath && customPath.positions.length >= 2
        ? customPath.positions
        : CAMERA_WAYPOINTS.map((w) => new THREE.Vector3(...w.position));
    const targetPoints =
      customPath && customPath.targets.length >= 2
        ? customPath.targets
        : CAMERA_WAYPOINTS.map((w) => new THREE.Vector3(...w.target));
    return {
      posCurve: new THREE.CatmullRomCurve3(posPoints, false, "centripetal", 0.5),
      targetCurve: new THREE.CatmullRomCurve3(targetPoints, false, "centripetal", 0.5),
    };
  }, [customPath]);

  // Map raw scroll progress 0..1 smoothly through waypoint timestamps (or uniform when GLB overrides)
  const sampleCurveAtProgress = useMemo(() => {
    const usingCustom = Boolean(customPath && customPath.positions.length >= 2);
    const count = CAMERA_WAYPOINTS.length - 1;
    return (rawProgress: number, outPos: THREE.Vector3, outTarget: THREE.Vector3) => {
      const p = THREE.MathUtils.clamp(rawProgress, 0, 1);
      if (usingCustom) {
        posCurve.getPoint(p, outPos);
        targetCurve.getPoint(p, outTarget);
        return;
      }
      let seg = 0;
      for (let i = 0; i < count; i++) {
        if (p >= CAMERA_WAYPOINTS[i].t && p <= CAMERA_WAYPOINTS[i + 1].t) {
          seg = i;
          break;
        }
        if (i === count - 1) seg = count - 1;
      }
      const w0 = CAMERA_WAYPOINTS[seg];
      const w1 = CAMERA_WAYPOINTS[seg + 1];
      const span = Math.max(0.0001, w1.t - w0.t);
      const localAlpha = THREE.MathUtils.clamp((p - w0.t) / span, 0, 1);
      const eased = localAlpha * localAlpha * (3 - 2 * localAlpha);
      const u = THREE.MathUtils.clamp((seg + eased) / count, 0, 1);
      posCurve.getPoint(u, outPos);
      targetCurve.getPoint(u, outTarget);
    };
  }, [posCurve, targetCurve, customPath]);

  // Track ideal field of view by viewport aspect ratio (ultrawide → portrait phone)
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    let nextFov = 54;
    if (aspect < 0.75) {
      nextFov = 72; // portrait phone keeps walls & doors comfortably framed
    } else if (aspect < 1.05) {
      nextFov = 64; // tablet portrait / square
    } else if (aspect > 2.2) {
      nextFov = 48; // ultrawide 3440×1440 prevents stretching
    } else if (aspect > 1.85) {
      nextFov = 51;
    }
    targetFovRef.current = nextFov;
  }, [size.width, size.height]);

  // Snap to initial waypoint cleanly on mount
  useEffect(() => {
    smoothedProgressRef.current = progressRef.current;
    sampleCurveAtProgress(progressRef.current, currentPosRef.current, currentTargetRef.current);
    camera.position.copy(currentPosRef.current);
    camera.lookAt(currentTargetRef.current);
  }, [camera, progressRef, sampleCurveAtProgress]);

  useFrame((state, rawDelta) => {
    const activeCam = state.camera;
    if (
      activeCam instanceof THREE.PerspectiveCamera &&
      Math.abs(activeCam.fov - targetFovRef.current) > 0.1
    ) {
      activeCam.fov = targetFovRef.current;
      activeCam.updateProjectionMatrix();
    }
    const delta = Math.min(rawDelta, 0.05);
    const lambda = reducedMotion ? 100 : 7.5;

    // Frame-rate independent damping of scroll progress
    smoothedProgressRef.current = THREE.MathUtils.damp(
      smoothedProgressRef.current,
      progressRef.current,
      lambda,
      delta
    );

    sampleCurveAtProgress(smoothedProgressRef.current, desiredPos, desiredTarget);

    currentPosRef.current.lerp(desiredPos, 1 - Math.exp(-lambda * delta));
    currentTargetRef.current.lerp(desiredTarget, 1 - Math.exp(-lambda * delta));

    camera.position.copy(currentPosRef.current);

    // Subtle mouse parallax (±5° yaw, ±3° pitch) + Explore Mode look-around offset
    const targetParallaxX = reducedMotion || exploreMode ? 0 : mouseParallaxRef.current.x;
    const targetParallaxY = reducedMotion || exploreMode ? 0 : mouseParallaxRef.current.y;
    const targetYaw = exploreMode ? lookOffsetRef.current.yaw : 0;
    const targetPitch = exploreMode ? lookOffsetRef.current.pitch : 0;

    currentParallaxRef.current.x = THREE.MathUtils.damp(
      currentParallaxRef.current.x,
      targetParallaxX,
      5.5,
      delta
    );
    currentParallaxRef.current.y = THREE.MathUtils.damp(
      currentParallaxRef.current.y,
      targetParallaxY,
      5.5,
      delta
    );
    currentLookOffsetRef.current.yaw = THREE.MathUtils.damp(
      currentLookOffsetRef.current.yaw,
      targetYaw,
      6.0,
      delta
    );
    currentLookOffsetRef.current.pitch = THREE.MathUtils.damp(
      currentLookOffsetRef.current.pitch,
      targetPitch,
      6.0,
      delta
    );

    forwardDir.copy(currentTargetRef.current).sub(currentPosRef.current).normalize();
    const maxParallaxYaw = (5 * Math.PI) / 180;
    const maxParallaxPitch = (3 * Math.PI) / 180;

    rotEuler.set(
      currentParallaxRef.current.y * maxParallaxPitch + currentLookOffsetRef.current.pitch,
      currentParallaxRef.current.x * maxParallaxYaw + currentLookOffsetRef.current.yaw,
      0,
      "YXZ"
    );
    forwardDir.applyEuler(rotEuler);
    camera.lookAt(
      currentPosRef.current.x + forwardDir.x * 10,
      currentPosRef.current.y + forwardDir.y * 10,
      currentPosRef.current.z + forwardDir.z * 10
    );
  });

  return null;
}
