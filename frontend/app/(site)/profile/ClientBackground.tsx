"use client";

import { useEffect, useState } from "react";

export default function ClientBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Background Elements — absolute so they stay clipped inside <main> and never cover the footer */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 opacity-70"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(29, 78, 216, 0.05), transparent 80%)`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Floating Ambient Orbs */}
      <div className="pointer-events-none absolute top-16 left-[15%] w-[360px] h-[360px] bg-brandBlue/10 rounded-full mix-blend-multiply filter blur-[100px] animate-pulse" />
      <div
        className="pointer-events-none absolute bottom-12 right-[15%] w-[360px] h-[360px] bg-brandPurple/10 rounded-full mix-blend-multiply filter blur-[100px] animate-pulse"
        style={{ animationDelay: "2s" }}
      />
    </div>
  );
}
