import type { Vector3Tuple } from "three";

/**
 * A single beat in the scroll-driven cinematic timeline.
 * `progress` is the normalized scroll position (0–1) at which this
 * camera/lighting state should be fully resolved.
 */
export interface CameraKeyframe {
  /** Normalized scroll progress, 0–1, must be ascending across the array. */
  progress: number;
  /** World-space camera position. */
  position: Vector3Tuple;
  /** World-space point the camera looks at. */
  lookAt: Vector3Tuple;
  /** Vertical field of view, in degrees. */
  fov: number;
  /** Human-readable chapter label surfaced in the telemetry rail. */
  chapter: string;
  /** Two-digit chapter index surfaced in the telemetry rail. */
  index: string;
}

export type DeviceTier = "low" | "medium" | "high";

export interface PerformanceStat {
  id: string;
  label: string;
  value: string;
  unit: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  /** HSL hue used to derive the card's gradient treatment. */
  hue: number;
}

export interface NavLink {
  label: string;
  href: string;
}
