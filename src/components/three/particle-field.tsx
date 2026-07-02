"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COLORS } from "@/constants/theme";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { createSeededRandom, mapRange } from "@/utils/math";
import type { DeviceTier } from "@/types";

const COUNT_BY_TIER: Record<DeviceTier, number> = {
  low: 90,
  medium: 260,
  high: 520,
};

const PARTICLE_SEED = 1337;

/** Draws a soft radial-gradient dot to a canvas and returns it as a texture — avoids shipping a PNG sprite. */
function useSoftDotTexture() {
  return useMemo(() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    gradient.addColorStop(0, "rgba(255,255,255,0.9)");
    gradient.addColorStop(0.4, "rgba(255,255,255,0.35)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, []);
}

interface ParticleFieldProps {
  tier: DeviceTier;
}

export function ParticleField({ tier }: ParticleFieldProps) {
  const progressRef = useScrollProgress();
  const pointsRef = useRef<THREE.Points>(null);
  const sprite = useSoftDotTexture();
  const count = COUNT_BY_TIER[tier];

  const { positions, speeds } = useMemo(() => {
    // Seeded, not Math.random(): deterministic output keeps this memo pure
    // and gives the same dust field on every load.
    const random = createSeededRandom(PARTICLE_SEED);
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (random() - 0.5) * 12;
      positions[i * 3 + 1] = random() * 4 - 0.5;
      positions[i * 3 + 2] = (random() - 0.5) * 10;
      speeds[i] = 0.05 + random() * 0.15;
    }
    return { positions, speeds };
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const p = progressRef.current;
    const attr = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;

    const intensity = mapRange(p, 0, 0.5, 1, 3.2);

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      attr.array[ix + 1] =
        (attr.array[ix + 1] as number) + speeds[i]! * delta * intensity;
      if ((attr.array[ix + 1] as number) > 3.5) {
        attr.array[ix + 1] = -0.5;
      }
      // gentle horizontal drift accelerates with scroll, evoking wind-rush
      attr.array[ix] = (attr.array[ix] as number) - delta * intensity * 0.4;
      if ((attr.array[ix] as number) < -7) {
        attr.array[ix] = 7;
      }
    }
    attr.needsUpdate = true;

    if (pointsRef.current.material) {
      const material = pointsRef.current.material as THREE.PointsMaterial;
      material.opacity = mapRange(p, 0, 0.2, 0.35, 0.75);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        size={0.045}
        color={COLORS.bone}
        transparent
        opacity={0.4}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
