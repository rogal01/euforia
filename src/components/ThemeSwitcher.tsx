"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function ThemeSwitcher({ className = "" }: { className?: string }) {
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
    { id: "root", label: "01. Klasyczna", path: subpath },
    { id: "v1", label: "02. Ciepłe Złoto", path: `/v1${subpath === "/" ? "" : subpath}` },
    { id: "v2", label: "03. Kinowy Luksus", path: `/v2${subpath === "/" ? "" : subpath}` },
  ] as const;

  return (
    <div className={`py-6 border-t border-current/10 text-xs font-sans tracking-widest ${className}`}>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="opacity-50 uppercase text-[10px] tracking-[0.3em]">
          Prezentacja wariantów projektu
        </span>
        <div className="flex items-center gap-6">
          {versions.map((v) => {
            const isActive = currentVersion === v.id;
            return (
              <button
                key={v.id}
                onClick={() => {
                  if (!isActive) router.push(v.path);
                }}
                className={`transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "font-medium text-gold border-b border-gold pb-0.5 opacity-100"
                    : "opacity-40 hover:opacity-100"
                }`}
              >
                {v.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
