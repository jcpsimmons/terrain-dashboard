"use client";

const navItems = ["[SCOPE]", "REGION", "TIME", "CONNECTIONS", "SURFACE VIEW"];

interface Props {
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export default function LeftSidebar({ activeNav, setActiveNav }: Props) {
  return (
    <div className="w-48 flex-shrink-0 p-4 flex flex-col gap-4 z-20">
      {/* Logo */}
      <div
        className="w-10 h-10 border border-[#333] flex items-center justify-center"
        style={{ background: "#111" }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M4 16L10 4L16 16H4Z" stroke="#4ade80" strokeWidth="1.5" fill="none" />
          <path d="M10 4L16 16" stroke="#4ade80" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Nav items */}
      <nav className="flex flex-col gap-2 mt-4">
        {navItems.map((item) => {
          const key = item.replace(/[\[\]]/g, "");
          const isActive = activeNav === key;
          return (
            <button
              key={item}
              onClick={() => setActiveNav(key)}
              className="text-left text-[11px] tracking-[0.15em] uppercase transition-colors"
              style={{
                color: isActive ? "#ccc" : "#444",
                fontFamily: "inherit",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "2px 0",
              }}
            >
              {item}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
