"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { DirectionalLight, SpotLight } from "three";
import { COLORS } from "@/constants/theme";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { mapRange } from "@/utils/math";
import { damp } from "@/utils/math";

/**
 * "Blue hour" key/rim/fill rig. The rim light warms up from blue-hour
 * indigo towards the gold accent as the sequence progresses, echoing the
 * dusk-to-ignition mood described in the brief.
 */
export function Lighting() {
  const progressRef = useScrollProgress();
  const keyRef = useRef<DirectionalLight>(null);
  const rimRef = useRef<SpotLight>(null);
  const engineGlowRef = useRef<DirectionalLight>(null);

  useFrame((_, delta) => {
    const p = progressRef.current;

    // Key light dims slightly as we move into the aerial/finale beats.
    if (keyRef.current) {
      const targetIntensity = mapRange(p, 0, 0.8, 1.4, 0.9);
      keyRef.current.intensity = damp(
        keyRef.current.intensity,
        targetIntensity,
        4,
        delta,
      );
    }

    // "Motor começa iluminar" — engine bay glow ramps up from 10% onward.
    if (engineGlowRef.current) {
      const targetIntensity = mapRange(p, 0.08, 0.22, 0, 1.1);
      engineGlowRef.current.intensity = damp(
        engineGlowRef.current.intensity,
        targetIntensity,
        4,
        delta,
      );
    }

    // Rim light punches up during the acceleration / chase beats.
    if (rimRef.current) {
      const targetIntensity = mapRange(p, 0.45, 0.65, 1.2, 2.4);
      rimRef.current.intensity = damp(
        rimRef.current.intensity,
        targetIntensity,
        4,
        delta,
      );
    }
  });

  return (
    <group>
      <ambientLight intensity={0.12} color={COLORS.hour} />

      {/* Key light — cool blue hour tone from camera-left */}
      <directionalLight
        ref={keyRef}
        position={[-6, 5, 4]}
        intensity={1.4}
        color={COLORS.hourLight}
      />

      {/* Rim light — carves the silhouette, warms toward gold at speed */}
      <spotLight
        ref={rimRef}
        position={[4, 3, -5]}
        angle={0.5}
        penumbra={0.6}
        intensity={1.2}
        color={COLORS.gold}
        distance={20}
      />

      {/* Fill — soft, low, keeps shadows from crushing to pure black */}
      <directionalLight
        position={[2, -1, 3]}
        intensity={0.25}
        color={COLORS.bone}
      />

      {/* Engine bay glow, hidden inside the body, ramps in on cue */}
      <directionalLight
        ref={engineGlowRef}
        position={[0, 0.4, -0.6]}
        intensity={0}
        color={COLORS.corsa}
      />
    </group>
  );
}
