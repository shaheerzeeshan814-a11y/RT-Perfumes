"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function BottleModel() {
  const bottle = useRef<THREE.Group>(null);
  const pointer = useRef(new THREE.Vector2());

  useFrame((state, delta) => {
    if (!bottle.current) return;
    pointer.current.set(
      (state.pointer.x * 0.16) - bottle.current.rotation.y,
      (state.pointer.y * 0.08) - bottle.current.rotation.x,
    );
    bottle.current.rotation.y += pointer.current.x * delta * 0.8;
    bottle.current.rotation.x += pointer.current.y * delta * 0.5;
  });

  const glass = new THREE.MeshPhysicalMaterial({
    color: "#b9a28c",
    metalness: 0.18,
    roughness: 0.12,
    transmission: 0.48,
    thickness: 1.1,
    ior: 1.48,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0.92,
  });
  const gold = new THREE.MeshPhysicalMaterial({
    color: "#b58b65",
    metalness: 0.88,
    roughness: 0.2,
    clearcoat: 0.75,
  });
  const label = new THREE.MeshStandardMaterial({
    color: "#11100f",
    metalness: 0.22,
    roughness: 0.38,
  });

  return (
    <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.16}>
      <group ref={bottle} position={[0, -0.05, 0]} scale={1.02}>
        {/* Sculpted glass body */}
        <mesh position={[0, -0.12, 0]} material={glass} castShadow receiveShadow>
          <boxGeometry args={[1.42, 2.05, 0.66, 8, 8, 8]} />
        </mesh>
        <mesh position={[0, 0.94, 0]} material={glass}>
          <cylinderGeometry args={[0.43, 0.69, 0.38, 8, 1]} />
        </mesh>
        <mesh position={[0, 1.22, 0]} material={glass}>
          <cylinderGeometry args={[0.31, 0.31, 0.24, 32]} />
        </mesh>
        {/* Heavy base */}
        <mesh position={[0, -1.16, 0]} material={gold}>
          <boxGeometry args={[1.38, 0.12, 0.62]} />
        </mesh>
        {/* Metallic collar */}
        <mesh position={[0, 1.4, 0]} material={gold}>
          <cylinderGeometry args={[0.37, 0.37, 0.16, 32]} />
        </mesh>
        {/* Oversized sculptural cap */}
        <mesh position={[0, 1.78, 0]} material={gold} castShadow>
          <cylinderGeometry args={[0.39, 0.43, 0.62, 48, 1]} />
        </mesh>
        <mesh position={[0, 2.1, 0]} material={gold}>
          <cylinderGeometry args={[0.34, 0.39, 0.07, 48]} />
        </mesh>
        {/* Front label */}
        <mesh position={[0, -0.18, 0.338]} material={label}>
          <planeGeometry args={[1.08, 0.82]} />
        </mesh>
        <mesh position={[0, -0.02, 0.345]}>
          <planeGeometry args={[0.92, 0.012]} />
          <meshBasicMaterial color="#c9a77f" />
        </mesh>
        <mesh position={[0, -0.38, 0.345]}>
          <planeGeometry args={[0.92, 0.012]} />
          <meshBasicMaterial color="#c9a77f" />
        </mesh>
        <group position={[0, -0.18, 0.35]}>
          <mesh>
            <planeGeometry args={[0.01, 0.01]} />
            <meshBasicMaterial transparent opacity={0} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export default function CinematicBottle() {
  return (
    <div className="cinematic-bottle" aria-label="Interactive three-dimensional RT Perfumes bottle">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.15, 5.8], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor("#080706", 0);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.15;
        }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[-4, 5, 4]} intensity={3.1} color="#fff0dd" />
        <pointLight position={[3, 1, 2]} intensity={32} distance={8} color="#c89b72" />
        <pointLight position={[-3, -1, -2]} intensity={22} distance={7} color="#8c5b42" />
        <spotLight position={[0, 5, 1]} intensity={55} angle={0.42} penumbra={0.8} color="#f5dfc4" />
        <BottleModel />
        <ContactShadows position={[0, -1.35, 0]} opacity={0.38} scale={5} blur={2.8} far={3} />
      </Canvas>
    </div>
  );
}
