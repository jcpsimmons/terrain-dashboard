"use client";

const cols = ["A", "B", "C", "D", "E", "F"];
const rows = [1, 2, 3, 4, 5];

export default function GridOverlay() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      {/* Column labels top */}
      <div className="absolute top-0 left-0 right-0 flex h-6">
        {cols.map((c, i) => (
          <div
            key={c}
            className="flex-1 flex items-center justify-center text-[10px] tracking-widest"
            style={{ color: "#333" }}
          >
            {c}
          </div>
        ))}
      </div>
      {/* Column labels bottom */}
      <div className="absolute bottom-0 left-0 right-0 flex h-6">
        {cols.map((c) => (
          <div
            key={c}
            className="flex-1 flex items-center justify-center text-[10px] tracking-widest"
            style={{ color: "#333" }}
          >
            {c}
          </div>
        ))}
      </div>
      {/* Row labels left */}
      <div className="absolute top-0 bottom-0 left-0 w-6 flex flex-col">
        {rows.map((r) => (
          <div
            key={r}
            className="flex-1 flex items-center justify-center text-[10px]"
            style={{ color: "#333" }}
          >
            {r}
          </div>
        ))}
      </div>
      {/* Row labels right */}
      <div className="absolute top-0 bottom-0 right-0 w-6 flex flex-col">
        {rows.map((r) => (
          <div
            key={r}
            className="flex-1 flex items-center justify-center text-[10px]"
            style={{ color: "#333" }}
          >
            {r}
          </div>
        ))}
      </div>
      {/* Grid lines */}
      {cols.map((_, i) => (
        <div
          key={`vc-${i}`}
          className="absolute top-0 bottom-0"
          style={{
            left: `${((i + 1) / cols.length) * 100}%`,
            width: "1px",
            background: "#1a1a1a",
            borderLeft: "1px dashed #222",
          }}
        />
      ))}
      {rows.map((_, i) => (
        <div
          key={`hr-${i}`}
          className="absolute left-0 right-0"
          style={{
            top: `${((i + 1) / rows.length) * 100}%`,
            height: "1px",
            background: "#1a1a1a",
            borderTop: "1px dashed #222",
          }}
        />
      ))}
    </div>
  );
}
