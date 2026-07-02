import type { CameraKeyframe } from "@/types";

/**
 * The cinematic scroll timeline.
 *
 * Each entry is a fully-resolved camera state at a given scroll
 * `progress`. `CameraRig` interpolates smoothly between whichever two
 * keyframes bracket the current scroll position — see
 * `src/animations/camera-path.ts`.
 *
 * Percentages match the timeline from the design brief 1:1.
 */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  {
    progress: 0,
    index: "01",
    chapter: "Repouso",
    position: [3.4, 1.5, 5.8],
    lookAt: [0, 0.5, 0],
    fov: 32,
  },
  {
    progress: 0.1,
    index: "02",
    chapter: "Ignição",
    position: [-3.6, 1.7, 4.6],
    lookAt: [0, 0.55, -0.3],
    fov: 32,
  },
  {
    progress: 0.2,
    index: "03",
    chapter: "Roda",
    position: [1.55, 0.42, -1.7],
    lookAt: [0.78, 0.3, -1.05],
    fov: 22,
  },
  {
    progress: 0.35,
    index: "04",
    chapter: "Dianteira",
    position: [-1.7, 0.58, -2.7],
    lookAt: [0, 0.42, -1.75],
    fov: 24,
  },
  {
    progress: 0.5,
    index: "05",
    chapter: "Aceleração",
    position: [-4.8, 1.05, 0.9],
    lookAt: [0.4, 0.5, 0.4],
    fov: 48,
  },
  {
    progress: 0.65,
    index: "06",
    chapter: "Perseguição",
    position: [5.3, 1.3, 0.2],
    lookAt: [0, 0.5, 0.6],
    fov: 38,
  },
  {
    progress: 0.8,
    index: "07",
    chapter: "Curva Aérea",
    position: [0.5, 4.8, 0.2],
    lookAt: [0, 0, 0.2],
    fov: 52,
  },
  {
    progress: 1,
    index: "08",
    chapter: "Repouso Final",
    position: [0, 1.15, -6.6],
    lookAt: [0, 0.58, -0.4],
    fov: 30,
  },
];

/** Scroll distance of the pinned hero sequence, in viewport heights. */
export const HERO_SCROLL_LENGTH_VH = 650;
