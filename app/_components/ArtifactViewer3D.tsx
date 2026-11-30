"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Product } from "@/lib/catalog";

interface ArtifactViewer3DProps {
  meshType: Product["meshType"];
  colorHex: string;
  accentHex?: string;
}

function ProceduralArtifact({
  meshType,
  colorHex,
  accentHex = "#3b82f6",
  wireframe,
  dragRotation,
}: {
  meshType: Product["meshType"];
  colorHex: string;
  accentHex?: string;
  wireframe: boolean;
  dragRotation: React.MutableRefObject<{ x: number; y: number; dragging: boolean }>;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (!dragRotation.current.dragging) {
      dragRotation.current.y += delta * 0.35;
    }
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      dragRotation.current.y,
      0.12
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      dragRotation.current.x,
      0.12
    );
  });

  const mainMatProps = {
    color: colorHex,
    roughness: 0.45,
    metalness: 0.35,
    wireframe,
  };

  const accentMatProps = {
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.6,
    wireframe,
  };

  return (
    <group ref={groupRef}>
      {meshType === "monolith" && (
        <group>
          <mesh position={[0, -0.85, 0]}>
            <cylinderGeometry args={[0.95, 1.05, 0.22, 8]} />
            <meshStandardMaterial {...mainMatProps} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.72, 1.55, 0.72]} />
            <meshStandardMaterial {...mainMatProps} />
          </mesh>
          {[-0.45, -0.15, 0.15, 0.45].map((y, idx) => (
            <mesh key={idx} position={[0, y, 0]}>
              <boxGeometry args={[0.84, 0.08, 0.84]} />
              <meshStandardMaterial {...accentMatProps} />
            </mesh>
          ))}
          <mesh position={[0, 0.92, 0]}>
            <cylinderGeometry args={[0.45, 0.55, 0.32, 6]} />
            <meshStandardMaterial {...mainMatProps} />
          </mesh>
        </group>
      )}

      {meshType === "grille" && (
        <group rotation={[0.2, 0, 0]}>
          <mesh>
            <boxGeometry args={[2.1, 2.1, 0.18]} />
            <meshStandardMaterial {...mainMatProps} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <torusGeometry args={[0.78, 0.09, 16, 48]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <mesh
              key={i}
              position={[0, 0, 0.06]}
              rotation={[0, 0, (i * Math.PI) / 3]}
            >
              <boxGeometry args={[1.55, 0.07, 0.12]} />
              <meshStandardMaterial {...mainMatProps} />
            </mesh>
          ))}
          <mesh position={[0, 0, 0.09]}>
            <cylinderGeometry args={[0.26, 0.26, 0.16, 6]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
        </group>
      )}

      {meshType === "visor" && (
        <group>
          <mesh position={[0, 0.1, 0]}>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshStandardMaterial {...mainMatProps} flatShading />
          </mesh>
          <mesh position={[0, 0.22, 0.72]} rotation={[0.1, 0, 0]}>
            <boxGeometry args={[1.45, 0.28, 0.45]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
          <mesh position={[0, -0.55, 0.62]} rotation={[0.25, 0, 0]}>
            <boxGeometry args={[0.85, 0.55, 0.5]} />
            <meshStandardMaterial {...mainMatProps} />
          </mesh>
        </group>
      )}

      {meshType === "intake" && (
        <group rotation={[0.15, 0, 0]}>
          <mesh>
            <boxGeometry args={[2.3, 1.05, 0.55]} />
            <meshStandardMaterial {...mainMatProps} />
          </mesh>
          <mesh position={[-0.55, 0, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.34, 0.07, 16, 32]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
          <mesh position={[0.55, 0, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.34, 0.07, 16, 32]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
        </group>
      )}

      {meshType === "planter" && (
        <group>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.92, 0.78, 1.65, 12]} />
            <meshStandardMaterial {...mainMatProps} flatShading />
          </mesh>
          <mesh position={[0, 0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.86, 0.06, 12, 24]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
          <mesh position={[0, -0.88, 0]}>
            <cylinderGeometry args={[0.65, 0.68, 0.16, 12]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
        </group>
      )}

      {meshType === "chassis" && (
        <group>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.24, 2.0, 1.35]} />
            <meshStandardMaterial {...mainMatProps} />
          </mesh>
          <mesh position={[0.55, -0.75, 0]}>
            <boxGeometry args={[1.1, 0.16, 1.25]} />
            <meshStandardMaterial {...mainMatProps} />
          </mesh>
          <mesh position={[-0.45, 0.25, 0]}>
            <boxGeometry args={[0.75, 1.15, 0.95]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
        </group>
      )}

      {meshType === "engine" && (
        <group>
          {/* Engine Block */}
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[1.65, 0.85, 0.95]} />
            <meshStandardMaterial {...mainMatProps} />
          </mesh>
          {/* Valve Cover */}
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[1.55, 0.25, 0.72]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
          {/* Inline-6 Intake Runners */}
          {[-0.55, -0.33, -0.11, 0.11, 0.33, 0.55].map((x, idx) => (
            <mesh key={idx} position={[x, 0.32, 0.52]} rotation={[0.45, 0, 0]}>
              <cylinderGeometry args={[0.07, 0.07, 0.55, 12]} />
              <meshStandardMaterial {...mainMatProps} />
            </mesh>
          ))}
          {/* Turbo Snail */}
          <mesh position={[0.35, 0.12, -0.68]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.28, 0.12, 16, 32]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
        </group>
      )}

      {meshType === "tactical" && (
        <group>
          {/* Main Receiver Shroud */}
          <mesh position={[0, 0.1, 0]}>
            <boxGeometry args={[2.35, 0.52, 0.44]} />
            <meshStandardMaterial {...mainMatProps} />
          </mesh>
          {/* Top Picatinny Rail */}
          <mesh position={[0, 0.41, 0]}>
            <boxGeometry args={[2.1, 0.1, 0.22]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
          {/* Ergonomic Grip / Stock Support */}
          <mesh position={[-0.78, -0.45, 0]} rotation={[0, 0, 0.22]}>
            <boxGeometry args={[0.38, 0.75, 0.32]} />
            <meshStandardMaterial {...mainMatProps} />
          </mesh>
          {/* M-LOK Side Accents */}
          {[-0.4, 0.1, 0.6].map((x, idx) => (
            <mesh key={idx} position={[x, 0.1, 0.24]}>
              <boxGeometry args={[0.32, 0.12, 0.04]} />
              <meshStandardMaterial {...accentMatProps} />
            </mesh>
          ))}
        </group>
      )}

      {meshType === "bust" && (
        <group>
          {/* Plinth Pedestal */}
          <mesh position={[0, -0.95, 0]}>
            <cylinderGeometry args={[0.68, 0.82, 0.38, 8]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
          {/* Sculpted Shoulders */}
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.52, 0.85, 0.82, 10]} />
            <meshStandardMaterial {...mainMatProps} flatShading />
          </mesh>
          {/* Head / Helm Sculpt */}
          <mesh position={[0, 0.45, 0.05]}>
            <dodecahedronGeometry args={[0.58, 1]} />
            <meshStandardMaterial {...mainMatProps} flatShading />
          </mesh>
          {/* Halo / Cyber Collar */}
          <mesh position={[0, 0.12, -0.18]} rotation={[0.45, 0, 0]}>
            <torusGeometry args={[0.65, 0.05, 12, 32]} />
            <meshStandardMaterial {...accentMatProps} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export default function ArtifactViewer3D({
  meshType,
  colorHex,
  accentHex,
}: ArtifactViewer3DProps) {
  const [wireframe, setWireframe] = useState(false);
  const dragRotation = useRef({ x: 0.2, y: 0.5, dragging: false });
  const lastPointer = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent) => {
    dragRotation.current.dragging = true;
    lastPointer.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRotation.current.dragging) return;
    const dx = e.clientX - lastPointer.current.x;
    const dy = e.clientY - lastPointer.current.y;
    dragRotation.current.y += dx * 0.01;
    dragRotation.current.x = Math.max(
      -0.9,
      Math.min(0.9, dragRotation.current.x + dy * 0.01)
    );
    lastPointer.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    dragRotation.current.dragging = false;
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className="relative w-full h-full min-h-[340px] bg-[#050505] border border-white/10 overflow-hidden cursor-grab active:cursor-grabbing select-none"
    >
      {/* Subtle Blueprint Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <Canvas camera={{ position: [0, 0.4, 4.2], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
        <directionalLight position={[-4, -3, -4]} intensity={0.8} color={accentHex || "#60a5fa"} />
        <ProceduralArtifact
          meshType={meshType}
          colorHex={colorHex}
          accentHex={accentHex}
          wireframe={wireframe}
          dragRotation={dragRotation}
        />
      </Canvas>

      {/* Overlay HUD */}
      <div className="absolute top-4 left-4 flex items-center gap-2 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">
          Interactive 3D Mesh — Drag to Orbit
        </span>
      </div>

      <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setWireframe((w) => !w);
          }}
          className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] border transition-colors cursor-pointer ${wireframe
            ? "bg-white text-black border-white"
            : "bg-black/70 text-white/70 border-white/15 hover:border-white/40 hover:text-white"
            }`}
        >
          {wireframe ? "Solid_Mesh" : "Wireframe"}
        </button>
      </div>
    </div>
  );
}
