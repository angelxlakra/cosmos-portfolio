"use client";

import { useEffect, useState } from "react";

export function Starfield() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Deep Space Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-cosmos-darker via-cosmos-dark to-cosmos-950" />

        {/* Small Stars - Faster Movement */}
        <div className="stars-small absolute inset-0 animate-float-slow" />

        {/* Medium Stars - Moderate Movement */}
        <div className="stars-medium absolute inset-0 animate-float" />

        {/* Large Stars - Slowest Movement */}
        <div className="stars-large absolute inset-0 animate-float-slower" />

        {/* Subtle radial glow from center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-space-900/20 via-transparent to-transparent" />
    </div>
  )
}
