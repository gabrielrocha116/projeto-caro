"use client";

import { MeshReflectorMaterial } from "@react-three/drei";
import { COLORS } from "@/constants/theme";

export function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[60, 60]} />
      <MeshReflectorMaterial
        blur={[400, 100]}
        resolution={1024}
        mixBlur={1}
        mixStrength={35}
        roughness={1}
        depthScale={1.1}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.2}
        color={COLORS.obsidian}
        metalness={0.6}
        mirror={0}
      />
    </mesh>
  );
}
