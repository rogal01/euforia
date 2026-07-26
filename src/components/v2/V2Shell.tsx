"use client";

import { useEffect } from "react";
import NavV2 from "@/components/v2/NavV2";
import FooterV2 from "@/components/v2/FooterV2";
import ScrollProgress from "@/components/v2/ScrollProgress";
import "@/styles/v2.css";

export default function V2Shell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof document === "undefined") return;
    const prevHtmlBg = document.documentElement.style.backgroundColor;
    const prevBodyBg = document.body.style.backgroundColor;
    document.documentElement.style.backgroundColor = "#0c0a08";
    document.body.style.backgroundColor = "#0c0a08";
    return () => {
      document.documentElement.style.backgroundColor = prevHtmlBg;
      document.body.style.backgroundColor = prevBodyBg;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative bg-[#0c0a08] text-[#f5f0e8] v2-body v2-mount">
      <ScrollProgress />
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="noise-overlay" />
      </div>
      <NavV2 />
      <main id="main" className="flex-1 relative z-10">{children}</main>
      <FooterV2 />
    </div>
  );
}