"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function WireGlobe() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={ref}>
      {/* Longitude lines */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI;
        return (
          <mesh key={`lon-${i}`} rotation={[0, angle, 0]}>
            <torusGeometry args={[1, 0.003, 16, 64]} />
            <meshBasicMaterial color="#f59e0b" opacity={0.5} transparent />
          </mesh>
        );
      })}
      {/* Latitude lines */}
      {Array.from({ length: 7 }).map((_, i) => {
        const y = -0.75 + (i / 6) * 1.5;
        const r = Math.sqrt(1 - y * y);
        return (
          <mesh key={`lat-${i}`} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, 0.003, 16, 64]} />
            <meshBasicMaterial color="#f59e0b" opacity={0.4} transparent />
          </mesh>
        );
      })}
      {/* Continent-like dots */}
      {[
        [0.3, 0.5, 0.8], [-0.2, 0.6, 0.75], [0.7, 0.3, 0.6],
        [-0.5, 0.2, 0.85], [0.1, -0.3, 0.95], [-0.6, -0.1, 0.8],
      ].map((pos, i) => (
        <mesh key={`dot-${i}`} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#f59e0b" />
        </mesh>
      ))}
    </group>
  );
}

function CircularProgress({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = value / max;
  const r = 24;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct);
  return (
    <svg width="56" height="56" viewBox="0 0 56 56">
      <circle cx="28" cy="28" r={r} fill="none" stroke="#1a1a1a" strokeWidth="3" />
      <circle
        cx="28"
        cy="28"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 28 28)"
      />
    </svg>
  );
}

function BarIndicator({ color, count }: { color: string; count: number }) {
  return (
    <div className="flex gap-[2px]">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 3,
            height: 12,
            background: color,
            opacity: 0.6 + Math.random() * 0.4,
          }}
        />
      ))}
    </div>
  );
}

function ScatterDots() {
  const dots = [
    { x: 20, y: 15, color: "#4ade80", size: 8 },
    { x: 50, y: 30, color: "#4ade80", size: 6 },
    { x: 75, y: 10, color: "#f97316", size: 8 },
    { x: 30, y: 60, color: "#ef4444", size: 8 },
    { x: 60, y: 50, color: "#ef4444", size: 6 },
    { x: 45, y: 75, color: "#ef4444", size: 8 },
    { x: 80, y: 45, color: "#4ade80", size: 10 },
    { x: 15, y: 40, color: "#f97316", size: 6 },
  ];

  return (
    <div className="relative w-full" style={{ height: 60 }}>
      {dots.map((d, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: d.size,
            height: d.size,
            border: `1.5px solid ${d.color}`,
            background: "transparent",
          }}
        />
      ))}
      {/* Small icon markers */}
      <div className="absolute" style={{ left: "60%", top: "5%", color: "#4ade80", fontSize: 14 }}>
        ⬡
      </div>
      <div className="absolute" style={{ left: "80%", top: "8%", color: "#ef4444", fontSize: 12 }}>
        ⊗
      </div>
    </div>
  );
}

export default function RightPanel() {
  return (
    <div className="w-64 flex-shrink-0 p-4 flex flex-col gap-4 z-20">
      {/* Threat Activity */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold" style={{ color: "#eee" }}>838</span>
            <span className="text-[10px]" style={{ color: "#555" }}>/2.1k</span>
          </div>
          <div className="text-[10px] uppercase tracking-wider mt-0.5" style={{ color: "#777" }}>
            Threat Activity
          </div>
        </div>
        <CircularProgress value={838} max={2100} color="#4ade80" />
      </div>

      {/* View button */}
      <button
        className="self-start px-4 py-1.5 text-[10px] uppercase tracking-wider"
        style={{
          background: "transparent",
          border: "1px solid #444",
          color: "#999",
          cursor: "pointer",
          fontFamily: "inherit",
        }}
      >
        View →
      </button>

      {/* Globe */}
      <div className="w-full aspect-square rounded-lg overflow-hidden" style={{ background: "#0d0d0d" }}>
        <Canvas camera={{ position: [0, 0, 2.8], fov: 45 }} gl={{ alpha: true }}>
          <WireGlobe />
        </Canvas>
      </div>

      {/* Scatter dots area */}
      <ScatterDots />

      {/* Stats */}
      <div className="flex gap-4">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold" style={{ color: "#eee" }}>1,250</span>
            <span className="text-[9px]" style={{ color: "#555" }}>/3.5k</span>
          </div>
          <div className="text-[9px] uppercase tracking-wider" style={{ color: "#777" }}>
            Stable Zones
          </div>
          <div className="mt-1">
            <BarIndicator color="#4ade80" count={20} />
          </div>
        </div>
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold" style={{ color: "#eee" }}>672</span>
            <span className="text-[9px]" style={{ color: "#555" }}>/1.8k</span>
          </div>
          <div className="text-[9px] uppercase tracking-wider" style={{ color: "#777" }}>
            Critical Zones
          </div>
          <div className="mt-1">
            <BarIndicator color="#ef4444" count={20} />
          </div>
        </div>
      </div>
    </div>
  );
}
