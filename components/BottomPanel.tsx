"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
} from "recharts";

const hourlyData = Array.from({ length: 24 }, (_, i) => ({
  hour: i,
  label: i % 6 === 0 ? `${i === 0 ? 12 : i > 12 ? i - 12 : i} ${i < 12 ? "AM" : "PM"}` : "",
  value: Math.random() * 80 + 20,
  type: Math.random() > 0.5 ? "green" : "orange",
}));

export default function BottomPanel() {
  const [terrainShift, setTerrainShift] = useState("terrain-shift");
  const [activity, setActivity] = useState("12hr");

  return (
    <div className="h-40 flex-shrink-0 px-4 pb-1 flex gap-4 z-20">
      {/* Left: dropdowns + chart */}
      <div className="flex-1 flex flex-col gap-2">
        {/* Dropdowns */}
        <div className="flex gap-2 items-center">
          <select
            value={terrainShift}
            onChange={(e) => setTerrainShift(e.target.value)}
          >
            <option value="terrain-shift">Terrain shift</option>
            <option value="elevation">Elevation</option>
            <option value="density">Density</option>
          </select>
          <select
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
          >
            <option value="12hr">12hr activity</option>
            <option value="24hr">24hr activity</option>
            <option value="7d">7d activity</option>
          </select>
        </div>

        {/* Label */}
        <div className="text-[10px] uppercase tracking-wider" style={{ color: "#666" }}>
          Surface Activity Breakdown
        </div>

        {/* Chart */}
        <div className="flex-1">
          <ResponsiveContainer width="60%" height="100%">
            <BarChart data={hourlyData} barSize={6}>
              <XAxis
                dataKey="label"
                tick={{ fontSize: 8, fill: "#555" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Bar dataKey="value" radius={[1, 1, 0, 0]}>
                {hourlyData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.type === "green" ? "#4ade80" : "#f97316"}
                    opacity={0.7}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Unstable connection badge */}
      <div className="flex items-center self-end mb-4">
        <div
          className="flex items-center gap-2 px-3 py-1.5 text-[10px] uppercase tracking-wider"
          style={{
            background: "#1a1a1a",
            border: "1px solid #333",
            borderRadius: 4,
            color: "#999",
          }}
        >
          Unstable connection
          <span style={{ color: "#f97316" }}>⚠</span>
        </div>
      </div>
    </div>
  );
}
