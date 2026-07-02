import { Vector3 } from "three";
import type { CameraKeyframe } from "@/types";
import { CAMERA_KEYFRAMES } from "@/constants/scroll-milestones";
import { clamp, easeOutExpo, lerp } from "@/utils/math";

export interface ResolvedCameraState {
  position: Vector3;
  lookAt: Vector3;
  fov: number;
  /** Index of the chapter whose keyframe is closest to (but not past) progress. */
  activeKeyframe: CameraKeyframe;
}

const scratchA = new Vector3();
const scratchB = new Vector3();

/**
 * Finds the two keyframes bracketing `progress` and interpolates between
 * them. Reuses scratch vectors to avoid allocating on every call — this
 * runs inside `useFrame`, i.e. up to 60 times a second.
 */
export function resolveCameraState(
  progress: number,
  out: ResolvedCameraState,
  keyframes: CameraKeyframe[] = CAMERA_KEYFRAMES,
): ResolvedCameraState {
  const p = clamp(progress, 0, 1);

  let lower = keyframes[0]!;
  let upper = keyframes[keyframes.length - 1]!;

  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i]!;
    const b = keyframes[i + 1]!;
    if (p >= a.progress && p <= b.progress) {
      lower = a;
      upper = b;
      break;
    }
  }

  const span = upper.progress - lower.progress;
  const localT = span > 0 ? (p - lower.progress) / span : 0;
  const t = easeOutExpo(clamp(localT, 0, 1));

  scratchA.set(...lower.position);
  scratchB.set(...upper.position);
  out.position.copy(scratchA).lerp(scratchB, t);

  scratchA.set(...lower.lookAt);
  scratchB.set(...upper.lookAt);
  out.lookAt.copy(scratchA).lerp(scratchB, t);

  out.fov = lerp(lower.fov, upper.fov, t);
  out.activeKeyframe = t < 0.5 ? lower : upper;

  return out;
}

export function createResolvedCameraState(): ResolvedCameraState {
  return {
    position: new Vector3(),
    lookAt: new Vector3(),
    fov: 32,
    activeKeyframe: CAMERA_KEYFRAMES[0]!,
  };
}
