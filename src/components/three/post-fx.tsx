"use client";

import {
  Bloom,
  ChromaticAberration,
  DepthOfField,
  EffectComposer,
  Vignette,
  Noise,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { Vector2 } from "three";
import type { DeviceTier } from "@/types";

interface PostFXProps {
  tier: DeviceTier;
}

const aberrationOffset = new Vector2(0.0006, 0.0006);

export function PostFX({ tier }: PostFXProps) {
  if (tier === "low") {
    // Cheapest possible pass — still gives the image a filmic edge without
    // the cost of depth-of-field or per-pixel chromatic aberration.
    return (
      <EffectComposer multisampling={0}>
        <Bloom
          luminanceThreshold={0.25}
          luminanceSmoothing={0.9}
          intensity={0.45}
          mipmapBlur
        />
        <Vignette eskil={false} offset={0.3} darkness={0.55} />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer multisampling={tier === "high" ? 4 : 0}>
      <Bloom
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        intensity={0.6}
        mipmapBlur
      />
      {tier === "high" ? (
        <DepthOfField
          focusDistance={0.015}
          focalLength={0.04}
          bokehScale={3}
        />
      ) : (
        <></>
      )}
      <ChromaticAberration
        offset={aberrationOffset}
        blendFunction={BlendFunction.NORMAL}
        radialModulation={false}
        modulationOffset={0}
      />
      <Vignette eskil={false} offset={0.28} darkness={0.62} />
      <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.035} />
    </EffectComposer>
  );
}
