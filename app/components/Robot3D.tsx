"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Float } from "@react-three/drei";
import * as THREE from "three";

function CuteCyberRobot() {
  const robotRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    // Robot menoleh halus mengikuti posisi kursor mouse
    if (robotRef.current) {
      const targetY = state.pointer.x * 0.55;
      const targetX = -state.pointer.y * 0.35;
      robotRef.current.rotation.y = THREE.MathUtils.lerp(
        robotRef.current.rotation.y,
        targetY,
        0.08
      );
      robotRef.current.rotation.x = THREE.MathUtils.lerp(
        robotRef.current.rotation.x,
        targetX,
        0.08
      );
    }

    // Tangan kanan melambai pelan
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z =
        0.45 + Math.sin(state.clock.elapsedTime * 3) * 0.25;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.2} floatIntensity={0.6}>
      <group ref={robotRef} position={[0, -0.2, 0]} scale={1.15}>
        {/* KEPALA ROBOT */}
        <group position={[0, 0.95, 0]}>
          <RoundedBox args={[1.45, 1.05, 1.15]} radius={0.35} smoothness={4}>
            <meshStandardMaterial color="#0f172a" roughness={0.25} metalness={0.7} />
          </RoundedBox>

          {/* Layar Wajah Hitam */}
          <RoundedBox args={[1.18, 0.78, 0.08]} radius={0.22} position={[0, 0, 0.55]}>
            <meshStandardMaterial color="#020617" roughness={0.1} metalness={0.9} />
          </RoundedBox>

          {/* Mata Kiri Bercahaya */}
          <mesh position={[-0.28, 0.08, 0.6]}>
            <torusGeometry args={[0.12, 0.032, 16, 32, Math.PI]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>

          {/* Mata Kanan Bercahaya */}
          <mesh position={[0.28, 0.08, 0.6]}>
            <torusGeometry args={[0.12, 0.032, 16, 32, Math.PI]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>

          {/* Mulut Senyum Bercahaya */}
          <mesh position={[0, -0.1, 0.6]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.11, 0.025, 16, 32, Math.PI]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>

          {/* Earphone Kiri & Kanan */}
          <mesh position={[-0.78, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.14, 24]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0.78, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.14, 24]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>

        {/* BADAN ROBOT */}
        <group position={[0, -0.15, 0]}>
          <RoundedBox args={[0.95, 0.95, 0.75]} radius={0.32} smoothness={4}>
            <meshStandardMaterial color="#0f172a" roughness={0.25} metalness={0.7} />
          </RoundedBox>

          {/* Cincin Inti Energi di Dada */}
          <mesh position={[0, 0.05, 0.39]}>
            <torusGeometry args={[0.17, 0.035, 16, 32]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
        </group>

        {/* TANGAN KIRI */}
        <group position={[-0.72, -0.05, 0]} rotation={[0, 0, -0.25]}>
          <RoundedBox args={[0.24, 0.68, 0.24]} radius={0.12}>
            <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.7} />
          </RoundedBox>
        </group>

        {/* TANGAN KANAN (MELAMBAI) */}
        <group ref={rightArmRef} position={[0.75, 0.1, 0]}>
          <RoundedBox args={[0.24, 0.68, 0.24]} radius={0.12} position={[0, 0.15, 0]}>
            <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.7} />
          </RoundedBox>
        </group>
      </group>
    </Float>
  );
}

export default function Robot3D({ className = "h-[360px] w-full" }: { className?: string }) {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 4.3], fov: 42 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#38bdf8" />
        <directionalLight position={[-4, -2, 3]} intensity={1.2} color="#f97316" />
        <CuteCyberRobot />
      </Canvas>
    </div>
  );
}