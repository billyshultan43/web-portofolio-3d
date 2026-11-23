"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Float } from "@react-three/drei";
import * as THREE from "three";

function createFallbackTexture(label: string, accentColor: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 800;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 600, 800);
  grad.addColorStop(0, "#0f172a");
  grad.addColorStop(1, "#020617");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, 800);

  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(300, 310, 90, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 36px Arial";
  ctx.textAlign = "center";
  ctx.fillText(label, 300, 485);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function useCoverPhotoTexture(
  basePath: string,
  fallbackLabel: string,
  accentColor: string,
  verticalFocus = 0.12,
  roundedClip = false
) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fallbackTex = createFallbackTexture(fallbackLabel, accentColor);
    setTexture(fallbackTex);

    const tryLoad = (src: string, nextSrc?: string) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (!isMounted) return;
        const canvas = document.createElement("canvas");
        canvas.width = 600;
        canvas.height = 800;
        const ctx = canvas.getContext("2d")!;

        if (roundedClip) {
          ctx.beginPath();
          ctx.roundRect(0, 0, canvas.width, canvas.height, 48);
          ctx.clip();
        }

        const targetRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        let sx = 0,
          sy = 0,
          sw = img.width,
          sh = img.height;

        if (imgRatio > targetRatio) {
          sw = img.height * targetRatio;
          sx = (img.width - sw) / 2;
        } else {
          sh = img.width / targetRatio;
          sy = (img.height - sh) * verticalFocus;
        }

        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

        // Vignette halus di bagian bawah foto
        const vignette = ctx.createLinearGradient(0, 580, 0, 800);
        vignette.addColorStop(0, "rgba(2, 6, 23, 0)");
        vignette.addColorStop(1, "rgba(2, 6, 23, 0.45)");
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 580, 600, 220);

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        tex.needsUpdate = true;
        setTexture(tex);
      };
      img.onerror = () => {
        if (nextSrc) tryLoad(nextSrc);
      };
      img.src = src;
    };

    tryLoad(`${basePath}.jpg`, `${basePath}.png`);

    return () => {
      isMounted = false;
    };
  }, [basePath, fallbackLabel, accentColor, verticalFocus, roundedClip]);

  return texture;
}

interface PhotoSlabProps {
  basePath: string;
  fallbackLabel: string;
  accentColor: string;
  basePosition: [number, number, number];
  baseRotation: [number, number, number];
  verticalFocus?: number;
  showFrame?: boolean;
}

function PhotoSlab3D({
  basePath,
  fallbackLabel,
  accentColor,
  basePosition,
  baseRotation,
  verticalFocus = 0.12,
  showFrame = true,
}: PhotoSlabProps) {
  const cardRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const photoTexture = useCoverPhotoTexture(
    basePath,
    fallbackLabel,
    accentColor,
    verticalFocus,
    !showFrame
  );

  useFrame((state) => {
    if (!cardRef.current) return;

    const mouseRotY = state.pointer.x * 0.38;
    const mouseRotX = -state.pointer.y * 0.24;

    const targetRotY = hovered ? mouseRotY * 0.65 : baseRotation[1] + mouseRotY;
    const targetRotX = hovered ? mouseRotX * 0.65 : baseRotation[0] + mouseRotX;
    const targetRotZ = hovered ? 0 : baseRotation[2];
    const targetZ = hovered ? basePosition[2] + 0.4 : basePosition[2];
    const targetScale = hovered ? 1.06 : 1;

    cardRef.current.rotation.y = THREE.MathUtils.lerp(cardRef.current.rotation.y, targetRotY, 0.09);
    cardRef.current.rotation.x = THREE.MathUtils.lerp(cardRef.current.rotation.x, targetRotX, 0.09);
    cardRef.current.rotation.z = THREE.MathUtils.lerp(cardRef.current.rotation.z, targetRotZ, 0.09);
    cardRef.current.position.z = THREE.MathUtils.lerp(cardRef.current.position.z, targetZ, 0.1);
    cardRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  return (
    <group
      ref={cardRef}
      position={basePosition}
      rotation={baseRotation}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "default";
      }}
    >
      {showFrame ? (
        <>
          {/* Mode Dengan Bingkai (Untuk Hero Section) */}
          <RoundedBox args={[1.5, 2.04, 0.16]} radius={0.12} smoothness={4}>
            <meshStandardMaterial color="#0b132b" metalness={0.85} roughness={0.22} />
          </RoundedBox>

          <RoundedBox args={[1.56, 2.1, 0.06]} radius={0.13} smoothness={4} position={[0, 0, -0.02]}>
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={hovered ? 1.1 : 0.55}
              roughness={0.2}
            />
          </RoundedBox>

          {photoTexture && (
            <mesh position={[0, 0, 0.085]}>
              <planeGeometry args={[1.34, 1.88]} />
              <meshStandardMaterial map={photoTexture} roughness={0.25} metalness={0.05} />
            </mesh>
          )}

          <mesh position={[0, 0, 0.095]}>
            <planeGeometry args={[1.36, 1.9]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transparent
              opacity={0.12}
              roughness={0.06}
              metalness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.04}
            />
          </mesh>

          <RoundedBox args={[0.44, 0.1, 0.22]} radius={0.03} position={[0, 1.02, 0.02]}>
            <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.18} />
          </RoundedBox>
          <mesh position={[0, 1.02, 0.135]}>
            <boxGeometry args={[0.24, 0.03, 0.02]} />
            <meshBasicMaterial color={accentColor} />
          </mesh>
        </>
      ) : (
        <>
          {/* Mode Tanpa Bingkai (Untuk Splash Screen) */}
          {photoTexture && (
            <mesh position={[0, 0, 0]}>
              <planeGeometry args={[1.65, 2.2]} />
              <meshStandardMaterial
                map={photoTexture}
                transparent
                roughness={0.28}
                metalness={0.05}
              />
            </mesh>
          )}
        </>
      )}
    </group>
  );
}

function DualPhotoScene({
  scale = 1,
  showFrame = true,
}: {
  scale?: number;
  showFrame?: boolean;
}) {
  const xOffset = showFrame ? 0.8 : 0.88;

  return (
    <Float speed={2.2} rotationIntensity={0.14} floatIntensity={0.4}>
      <group scale={scale}>
        {/* Foto Anggota 1 (Kiri) */}
        <PhotoSlab3D
          basePath="/foto1"
          fallbackLabel="MEMBER 01"
          accentColor="#38bdf8"
          basePosition={[-xOffset, 0.03, 0.08]}
          baseRotation={[0.03, 0.16, 0.02]}
          verticalFocus={0.08}
          showFrame={showFrame}
        />

        {/* Foto Anggota 2 (Kanan) */}
        <PhotoSlab3D
          basePath="/foto2"
          fallbackLabel="MEMBER 02"
          accentColor="#f97316"
          basePosition={[xOffset, -0.03, -0.04]}
          baseRotation={[-0.03, -0.16, -0.02]}
          verticalFocus={0.14}
          showFrame={showFrame}
        />
      </group>
    </Float>
  );
}

export default function DuoPhoto3D({
  className = "w-full h-[420px]",
  scale = 1,
  showFrame = true,
}: {
  className?: string;
  scale?: number;
  showFrame?: boolean;
}) {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, showFrame ? 4.95 : 4.2], fov: 42 }}>
        <ambientLight intensity={1.25} />
        <directionalLight position={[4, 6, 6]} intensity={2.1} color="#ffffff" />
        <directionalLight position={[-5, 3, 4]} intensity={1.3} color="#38bdf8" />
        <directionalLight position={[5, -3, 4]} intensity={1.3} color="#f97316" />
        <DualPhotoScene scale={scale} showFrame={showFrame} />
      </Canvas>
    </div>
  );
}