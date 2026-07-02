"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "three";
import {
  createResolvedCameraState,
  resolveCameraState,
} from "@/animations/camera-path";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { damp } from "@/utils/math";

/**
 * Drives the active camera from scroll progress every frame.
 *
 * Reads `camera` from the `useFrame` callback's own `state` argument
 * rather than from `useThree()` at the top of the component on purpose:
 * it's the same underlying Three.js object either way, but pulling it
 * from the frame loop keeps the mutation entirely inside the imperative
 * R3F render loop — mutating Three.js objects in `useFrame` (position,
 * rotation, fov, ...) is the documented, canonical, high-performance R3F
 * pattern; routing 60fps camera updates through React state instead would
 * re-render the component tree every frame for no benefit.
 */
export function CameraRig() {
  const progressRef = useScrollProgress();
  const resolved = useRef(createResolvedCameraState());
  const currentLookAt = useRef(createResolvedCameraState().lookAt.clone());

  useFrame((state, delta) => {
    const { camera } = state;
    resolveCameraState(progressRef.current, resolved.current);

    camera.position.x = damp(
      camera.position.x,
      resolved.current.position.x,
      5,
      delta,
    );
    camera.position.y = damp(
      camera.position.y,
      resolved.current.position.y,
      5,
      delta,
    );
    camera.position.z = damp(
      camera.position.z,
      resolved.current.position.z,
      5,
      delta,
    );

    currentLookAt.current.x = damp(
      currentLookAt.current.x,
      resolved.current.lookAt.x,
      5,
      delta,
    );
    currentLookAt.current.y = damp(
      currentLookAt.current.y,
      resolved.current.lookAt.y,
      5,
      delta,
    );
    currentLookAt.current.z = damp(
      currentLookAt.current.z,
      resolved.current.lookAt.z,
      5,
      delta,
    );

    camera.lookAt(currentLookAt.current);

    if (camera instanceof PerspectiveCamera) {
      camera.fov = damp(camera.fov, resolved.current.fov, 4, delta);
      camera.updateProjectionMatrix();
    }
  });

  return null;
}
