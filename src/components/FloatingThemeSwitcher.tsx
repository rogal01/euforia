"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function FloatingThemeSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let active = true;
    requestAnimationFrame(() => {
      if (active) setMounted(true);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!mounted) return null;

  let currentVersion: "root" | "v1" | "v2" = "root";
  let subpath = pathname || "/";

  if (pathname?.startsWith("/v2")) {
    currentVersion = "v2";
    subpath = pathname.substring(3) || "/";
  } else if (pathname?.startsWith("/v1")) {
    currentVersion = "v1";
    subpath = pathname.substring(3) || "/";
  }

  if (!subpath.startsWith("/")) {
    subpath = "/" + subpath;
  }

  const versions = [
    { id: "root", label: "Klasyczna", path: subpath },
    { id: "v1", label: "Ciepłe Złoto", path: `/v1${subpath === "/" ? "" : subpath}` },
    { id: "v2", label: "Kinowy Luksus", path: `/v2${subpath === "/" ? "" : subpath}` },
  ] as const;

  return (
    <div className="fixed bottom-8 right-8 z-[99] bg-[#0c0a08]/85 text-[#f5f0e8] border border-[#d4af6a]/20 backdrop-blur-xl shadow-2xl px-5 py-3.5 flex items-center gap-6 font-mono text-[10px] tracking-[0.25em] animate-fade-in uppercase">
      <span className="text-[#d4af6a] font-medium opacity-50 select-none">
        Wariant
      </span>
      <div className="flex items-center gap-5">
        {versions.map((v, idx) => {
          const isActive = currentVersion === v.id;
          const romanNumerals = ["I", "II", "III"];
          return (
            <button
              key={v.id}
              onClick={() => {
                if (!isActive) router.push(v.path);
              }}
              title={v.label}
              className={`transition-all duration-300 cursor-pointer relative pb-1 px-1.5 ${
                isActive
                  ? "text-[#d4af6a] font-semibold scale-110"
                  : "text-[#f5f0e8]/45 hover:text-[#f5f0e8]"
              }`}
            >
              {romanNumerals[idx]}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d4af6a] rounded-sm" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
