"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import { useMemo, useState, useRef } from "react";
import * as THREE from "three";
import { createNoise2D } from "simplex-noise";

const GRID = 128;
const SIZE = 10;

function TerrainMesh() {
  const { geometry, wireGeometry } = useMemo(() => {
    const noise2D = createNoise2D();
    const geo = new THREE.PlaneGeometry(SIZE, SIZE, GRID, GRID);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getY(i);
      const n1 = noise2D(x * 0.3, z * 0.3) * 1.5;
      const n2 = noise2D(x * 0.7, z * 0.7) * 0.5;
      const n3 = noise2D(x * 1.5, z * 1.5) * 0.2;
      const h = n1 + n2 + n3;
      pos.setZ(i, h);

      // Color based on height
      const t = (h + 2) / 4; // normalize roughly 0-1
      let r, g, b;
      if (t < 0.3) {
        // dark valley - dark teal
        r = 0.05; g = 0.15; b = 0.2;
      } else if (t < 0.5) {
        // mid - green/yellow
        const f = (t - 0.3) / 0.2;
        r = 0.1 + f * 0.4; g = 0.5 + f * 0.3; b = 0.1;
      } else if (t < 0.7) {
        // peaks - yellow/green
        const f = (t - 0.5) / 0.2;
        r = 0.5 + f * 0.3; g = 0.8 - f * 0.2; b = 0.05;
      } else {
        // hot - orange/red
        const f = (t - 0.7) / 0.3;
        r = 0.8 + f * 0.2; g = 0.4 - f * 0.3; b = 0.05;
      }
      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    }
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const wire = geo.clone();
    return { geometry: geo, wireGeometry: wire };
  }, []);

  return (
    <group rotation={[-Math.PI / 3, 0, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={0.8} />
      </mesh>
      <mesh geometry={wireGeometry}>
        <meshBasicMaterial color="#ffffff" wireframe opacity={0.08} transparent />
      </mesh>
    </group>
  );
}

interface MarkerProps {
  position: [number, number, number];
  type: "stable" | "threat" | "critical";
  label: string;
}

function Marker({ position, type, label }: MarkerProps) {
  const [hovered, setHovered] = useState(false);
  const color = type === "stable" ? "#4ade80" : type === "threat" ? "#f97316" : "#ef4444";
  const icon = type === "stable" ? "✓" : "!";

  return (
    <group position={position}>
      {/* Vertical line */}
      <mesh>
        <cylinderGeometry args={[0.005, 0.005, 0.5, 8]} />
        <meshBasicMaterial color="#666" />
      </mesh>
      {/* Marker circle */}
      <group position={[0, 0.35, 0]}>
        <Html center>
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: `${color}22`,
              border: `2px solid ${color}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color,
              fontSize: 14,
              fontWeight: "bold",
              cursor: "pointer",
              position: "relative",
            }}
          >
            {icon}
            {hovered && (
              <div
                style={{
                  position: "absolute",
                  bottom: 34,
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "#1a1a1a",
                  border: "1px solid #333",
                  padding: "4px 8px",
                  borderRadius: 4,
                  whiteSpace: "nowrap",
                  fontSize: 10,
                  color: "#ccc",
                  fontFamily: "monospace",
                }}
              >
                {label}
              </div>
            )}
          </div>
        </Html>
      </group>
    </group>
  );
}

const markers: MarkerProps[] = [
  { position: [-1.5, 1.2, 0.5], type: "stable", label: "Zone A2 - Stable" },
  { position: [0.5, 1.5, 0.3], type: "stable", label: "Zone C2 - Clear" },
  { position: [2, 1.0, 0.4], type: "threat", label: "Zone D2 - Elevated" },
  { position: [1.0, 0.3, -0.5], type: "critical", label: "Zone D3 - Critical" },
  { position: [-2.0, 0.5, -1.0], type: "stable", label: "Zone B3 - Stable" },
  { position: [3.0, 0.8, -0.8], type: "stable", label: "Zone E3 - Clear" },
];

export default function TerrainViewport() {
  return (
    <div className="w-full h-full" style={{ background: "transparent" }}>
      <Canvas
        camera={{ position: [0, 6, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 10, 5]} intensity={0.8} />
        <directionalLight position={[-3, 5, -3]} intensity={0.3} color="#4ade80" />

        <TerrainMesh />

        {markers.map((m, i) => (
          <Marker key={i} {...m} />
        ))}

        <OrbitControls
          enablePan
          enableZoom
          enableRotate
          minDistance={3}
          maxDistance={20}
          target={[0, 0, 0]}
        />
      </Canvas>

      {/* Search bar */}
      <div
        className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 z-20"
        style={{ background: "#111", border: "1px solid #333", borderRadius: 4 }}
      >
        <span style={{ color: "#555", fontSize: 12 }}>⌕</span>
        <input
          type="text"
          placeholder="search"
          className="bg-transparent outline-none text-[11px] w-24"
          style={{ color: "#888", fontFamily: "inherit" }}
        />
      </div>
    </div>
  );
}
