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
      {/* Solid dark background - no gradient */}
      <div className="absolute inset-0 bg-cosmos-darker" />

      {/* Optional: Subtle radial gradient for depth (dark to slightly less dark) */}
      <div className="absolute inset-0 bg-gradient-radial from-cosmos-dark/50 via-cosmos-darker to-cosmos-darker" />

      {/* Small Stars - Faster Movement */}
      <div className="stars-small absolute inset-0 animate-float-slow" />

      {/* Medium Stars - Moderate Movement */}
      <div className="stars-medium absolute inset-0 animate-float" />

      {/* Large Stars - Slowest Movement */}
      <div className="stars-large absolute inset-0 animate-float-slower" />
    </div>
  );
}
