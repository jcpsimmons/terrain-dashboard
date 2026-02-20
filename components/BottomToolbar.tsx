"use client";

const icons = [
  { label: "waveform", svg: "M2 8h2l2-4 2 8 2-6 2 4h2" },
  { label: "compass", svg: "M12 2a10 10 0 100 20 10 10 0 000-20zm0 4l2 6-6 2 2-6z" },
  { label: "crosshair", svg: "M12 2v4m0 12v4M2 12h4m12 0h4M12 8a4 4 0 100 8 4 4 0 000-8z" },
  { label: "info", svg: "M12 2a10 10 0 100 20 10 10 0 000-20zm0 9v5m0-8h0" },
  { label: "lock", svg: "M6 10V7a6 6 0 1112 0v3M4 10h16v10H4z" },
];

export default function BottomToolbar() {
  return (
    <div className="flex items-center justify-center gap-4 py-2 z-20">
      {icons.map((icon) => (
        <button
          key={icon.label}
          title={icon.label}
          className="w-8 h-8 flex items-center justify-center rounded transition-colors hover:bg-[#1a1a1a]"
          style={{ background: "transparent", border: "none", cursor: "pointer" }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#555"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={icon.svg} />
          </svg>
        </button>
      ))}
    </div>
  );
}
