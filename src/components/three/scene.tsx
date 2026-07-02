"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  AdaptiveDpr,
  AdaptiveEvents,
  Environment,
  PerspectiveCamera,
  Preload,
} from "@react-three/drei";
import { CameraRig } from "@/components/three/camera-rig";
import { CarModel } from "@/components/three/car-model";
import { Ground } from "@/components/three/ground";
import { Lighting } from "@/components/three/lighting";
import { ParticleField } from "@/components/three/particle-field";
import { PostFX } from "@/components/three/post-fx";
import { COLORS } from "@/constants/theme";
import { CAMERA_KEYFRAMES } from "@/constants/scroll-milestones";
import { useDeviceTier } from "@/hooks/use-device-tier";

const DPR_BY_TIER = {
  low: [0.75, 1] as [number, number],
  medium: [1, 1.5] as [number, number],
  high: [1, 2] as [number, number],
};

export function Scene() {
  const tier = useDeviceTier();
  const initial = CAMERA_KEYFRAMES[0]!;

  return (
    <Canvas
      dpr={DPR_BY_TIER[tier]}
      shadows={tier !== "low"}
      gl={{ antialias: tier === "high", powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <color attach="background" args={[COLORS.obsidian]} />
      <fog attach="fog" args={[COLORS.obsidian, 8, 26]} />

      <PerspectiveCamera
        makeDefault
        position={initial.position}
        fov={initial.fov}
        near={0.1}
        far={60}
      />

      <Suspense fallback={null}>
        <Environment preset="night" environmentIntensity={0.35} />
        <Lighting />
        <CarModel />
        <Ground />
        <ParticleField tier={tier} />
        <Preload all />
      </Suspense>

      <CameraRig />
      <PostFX tier={tier} />

      <AdaptiveDpr pixelated={false} />
      <AdaptiveEvents />
    </Canvas>
  );
}
