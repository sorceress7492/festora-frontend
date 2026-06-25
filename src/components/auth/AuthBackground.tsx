"use client";

import { useEffect, useRef } from "react";
import { NeatGradient } from "@firecms/neat";

export default function AuthBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const gradient = new NeatGradient({
      ref: canvas,

      colors: [
        { color: "#211949", enabled: true },
        { color: "#FF00EA", enabled: true },
        { color: "#00EFFF", enabled: true },
        { color: "#8B6AE6", enabled: true },
        { color: "#0F0635", enabled: true },
        { color: "#FBFF00", enabled: false },
      ],

      speed: 3.5,
      horizontalPressure: 4,
      verticalPressure: 5,
      waveFrequencyX: 3,
      waveFrequencyY: 3,
      waveAmplitude: 7,
      shadows: 2,
      highlights: 8,
      colorBrightness: 1.2,
      colorSaturation: 0,
      wireframe: false,
      colorBlending: 5,
      backgroundColor: "#01012B",
      backgroundAlpha: 1,
      grainScale: 0,
      grainSparsity: 0,
      grainIntensity: 0,
      grainSpeed: 0,
      resolution: 0.8,
      yOffset: 2765.699951171875,
      yOffsetWaveMultiplier: 9.4,
      yOffsetColorMultiplier: 7.1,
      yOffsetFlowMultiplier: 6.8,
      flowDistortionA: 1.8,
      flowDistortionB: 2.2,
      flowScale: 2,
      flowEase: 0.35,
      flowEnabled: true,
      enableProceduralTexture: false,
      transparentTextureVoid: false,
      textureVoidLikelihood: 0.29,
      textureVoidWidthMin: 120,
      textureVoidWidthMax: 420,
      textureBandDensity: 2.9,
      textureColorBlending: 0.06,
      textureSeed: 536,
      textureEase: 0.93,
      proceduralBackgroundColor: "#775454",
      textureShapeTriangles: 20,
      textureShapeCircles: 15,
      textureShapeBars: 15,
      textureShapeSquiggles: 10,
      domainWarpEnabled: true,
      domainWarpIntensity: 0.8,
      domainWarpScale: 4,
      vignetteIntensity: 0.6,
      vignetteRadius: 0.55,
      fresnelEnabled: true,
      fresnelPower: 2,
      fresnelIntensity: 1.8,
      fresnelColor: "#00EFFF",
      iridescenceEnabled: false,
      iridescenceIntensity: 0.5,
      iridescenceSpeed: 1,
      bloomIntensity: 0,
      bloomThreshold: 0.6,
      chromaticAberration: 5,
      shapeType: "torus",
      shapeRotationX: 0.21,
      shapeRotationY: -0.64,
      shapeRotationZ: 1.91,
      shapeAutoRotateSpeedX: 0,
      shapeAutoRotateSpeedY: 0,
      sphereRadius: 15,
      torusRadius: 25,
      torusTube: 9.8,
      cylinderRadius: 10,
      cylinderHeight: 40,
      planeBend: 0,
      planeTwist: 0,
      silhouetteFade: 1,
      cylinderFade: 0.08,
      ribbonFade: 0.05,
      flatShading: false,
      cameraLock: false,
      cameraX: 0,
      cameraY: 0,
      cameraZ: 0,
      cameraRotationX: -0.09800000000000006,
      cameraRotationY: -3.752,
      cameraRotationZ: 0,
      cameraZoom: 2.7,
    });

    const handleScroll = () => {
      gradient.yOffset = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="gradient"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
      }}
    />
  );
}
