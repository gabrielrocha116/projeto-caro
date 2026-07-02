"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { COLORS } from "@/constants/theme";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { mapRange, damp } from "@/utils/math";

/**
 * This is an original, abstracted sports-car silhouette — proportions and
 * mood only. It intentionally does not reproduce any real manufacturer's
 * body lines, wheel design, or badge. Swap in a licensed `.glb` via
 * `useGLTF("/assets/models/car.glb")` here when one is available; every
 * downstream consumer (camera framing, lighting cues) only cares about the
 * car occupying roughly this bounding box: x ±0.85, y 0–0.95, z ±1.75.
 */

interface WheelProps {
  position: [number, number, number];
}

function Wheel({ position }: WheelProps) {
  const progressRef = useScrollProgress();
  const wheelRef = useRef<THREE.Group>(null);

  const spokeAngles = useMemo(
    () => Array.from({ length: 5 }, (_, i) => (i * Math.PI * 2) / 5),
    [],
  );

  useFrame((_, delta) => {
    if (!wheelRef.current) return;
    const p = progressRef.current;
    const speed = mapRange(p, 0.42, 0.6, 2, 26);
    wheelRef.current.rotation.x -= speed * delta;
  });

  return (
    <group position={position}>
      <group ref={wheelRef} rotation={[0, 0, Math.PI / 2]}>
        {/* tire */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.34, 0.34, 0.22, 24]} />
          <meshStandardMaterial color="#0c0c0d" roughness={0.85} />
        </mesh>
        {/* rim */}
        <mesh position={[0, 0, 0.005]}>
          <cylinderGeometry args={[0.2, 0.2, 0.23, 24]} />
          <meshStandardMaterial
            color={COLORS.carbon}
            metalness={0.9}
            roughness={0.25}
          />
        </mesh>
        {/* spokes */}
        {spokeAngles.map((angle, i) => (
          <mesh key={i} rotation={[0, 0, angle]} position={[0, 0, 0.015]}>
            <boxGeometry args={[0.05, 0.34, 0.05]} />
            <meshStandardMaterial
              color={COLORS.bone}
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
        ))}
        {/* brake disc */}
        <mesh position={[0, 0, -0.09]}>
          <cylinderGeometry args={[0.24, 0.24, 0.02, 24]} />
          <meshStandardMaterial
            color="#8a8d92"
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>
        {/* caliper accent — restrained gold, per brief */}
        <mesh position={[0.16, 0.1, -0.09]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.12, 0.09, 0.03]} />
          <meshStandardMaterial
            color={COLORS.gold}
            metalness={0.4}
            roughness={0.35}
          />
        </mesh>
      </group>
    </group>
  );
}

export function CarModel() {
  const progressRef = useScrollProgress();
  const headlightMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const taillightMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const groupRef = useRef<THREE.Group>(null);

  const paintMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: COLORS.corsa,
        metalness: 0.55,
        roughness: 0.32,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        reflectivity: 0.6,
      }),
    [],
  );

  const darkTrimMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0e0e10",
        metalness: 0.4,
        roughness: 0.5,
      }),
    [],
  );

  useFrame((state, delta) => {
    const p = progressRef.current;

    if (headlightMatRef.current) {
      const target = mapRange(p, 0.28, 0.4, 0.4, 6);
      headlightMatRef.current.emissiveIntensity = damp(
        headlightMatRef.current.emissiveIntensity,
        target,
        4,
        delta,
      );
    }
    if (taillightMatRef.current) {
      const target = mapRange(p, 0.42, 0.55, 1, 5);
      taillightMatRef.current.emissiveIntensity = damp(
        taillightMatRef.current.emissiveIntensity,
        target,
        4,
        delta,
      );
    }
    if (groupRef.current) {
      // Idle breathing — keeps the car from ever looking frozen/dead.
      groupRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.6) * 0.008;
    }
  });

  return (
    <group ref={groupRef}>
      {/* lower body */}
      <RoundedBox
        args={[1.55, 0.42, 3.15]}
        radius={0.16}
        smoothness={4}
        position={[0, 0.34, 0]}
        material={paintMaterial}
        castShadow
        receiveShadow
      />

      {/* cabin greenhouse */}
      <RoundedBox
        args={[1.05, 0.4, 1.35]}
        radius={0.18}
        smoothness={4}
        position={[0, 0.72, -0.2]}
        material={darkTrimMaterial}
        castShadow
      />

      {/* nose taper */}
      <RoundedBox
        args={[1.28, 0.24, 0.7]}
        radius={0.12}
        smoothness={4}
        position={[0, 0.2, -1.55]}
        rotation={[-0.12, 0, 0]}
        material={paintMaterial}
        castShadow
      />

      {/* rear deck / ducktail */}
      <RoundedBox
        args={[1.35, 0.05, 0.55]}
        radius={0.02}
        smoothness={2}
        position={[0, 0.95, 1.4]}
        material={darkTrimMaterial}
        castShadow
      />

      {/* headlights */}
      {[-0.5, 0.5].map((x) => (
        <mesh key={x} position={[x, 0.4, -1.76]}>
          <boxGeometry args={[0.34, 0.09, 0.04]} />
          <meshStandardMaterial
            ref={headlightMatRef}
            color={COLORS.bone}
            emissive={COLORS.bone}
            emissiveIntensity={0.4}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* taillights */}
      <mesh position={[0, 0.55, 1.68]}>
        <boxGeometry args={[1.3, 0.08, 0.03]} />
        <meshStandardMaterial
          ref={taillightMatRef}
          color={COLORS.corsa}
          emissive={COLORS.corsa}
          emissiveIntensity={1}
          toneMapped={false}
        />
      </mesh>

      {/* wheels */}
      <Wheel position={[0.78, 0.34, -1.05]} />
      <Wheel position={[-0.78, 0.34, -1.05]} />
      <Wheel position={[0.78, 0.34, 1.05]} />
      <Wheel position={[-0.78, 0.34, 1.05]} />
    </group>
  );
}
