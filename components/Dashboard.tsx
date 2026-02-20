"use client";

import { useState } from "react";
import TerrainViewport from "./TerrainViewport";
import LeftSidebar from "./LeftSidebar";
import RightPanel from "./RightPanel";
import BottomPanel from "./BottomPanel";
import GridOverlay from "./GridOverlay";
import BottomToolbar from "./BottomToolbar";

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState("SCOPE");

  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#0a0a0a" }}>
      {/* Grid coordinate overlay */}
      <GridOverlay />

      {/* Main layout */}
      <div className="relative z-10 w-full h-full flex flex-col">
        {/* Top area: sidebar + viewport + right panel */}
        <div className="flex flex-1 min-h-0">
          {/* Left sidebar */}
          <LeftSidebar activeNav={activeNav} setActiveNav={setActiveNav} />

          {/* Center 3D viewport */}
          <div className="flex-1 relative">
            <TerrainViewport />
          </div>

          {/* Right panel */}
          <RightPanel />
        </div>

        {/* Bottom panel */}
        <BottomPanel />

        {/* Bottom toolbar */}
        <BottomToolbar />
      </div>
    </div>
  );
}
