import { Heart, Code, Rocket } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-800/50 px-6 py-8 text-center overflow-hidden">
      <div className="relative">
        {/* Main footer text with animated icons */}
        <p
          className="
            text-slate-500 flex flex-wrap items-center justify-center gap-2
            text-sm md:text-base
          "
        >
          <span>© 2025</span>
          <span
            className="
              font-display font-semibold text-slate-400
              hover:text-blue-400 transition-colors cursor-default
            "
          >
            Angel Lakra
          </span>
          <span className="text-slate-700">•</span>
          <span className="flex items-center gap-1 group">
            <Rocket
              className="
                h-4 w-4 text-blue-400
                group-hover:translate-y-[-2px] group-hover:rotate-45
                transition-transform
              "
            />
            <span>Cosmos Portfolio</span>
          </span>
          <span className="text-slate-700">•</span>
          <span className="flex items-center gap-1.5">
            <span>Built with</span>
            <Code className="h-4 w-4 text-emerald-400 animate-pulse-slow" />
            <span>Next.js</span>
            <span>&</span>
            <Heart className="h-4 w-4 text-pink-400 animate-heartbeat" />
            <span>Passion</span>
          </span>
        </p>

        {/* Animated divider line */}
        <div
          className="
            mt-4 mx-auto max-w-xs h-px
            bg-gradient-to-r from-transparent via-slate-700 to-transparent
            relative overflow-hidden
          "
        >
          <div
            className="
              absolute inset-0
              bg-gradient-to-r from-transparent via-blue-400 to-transparent
              animate-shimmer-line
            "
          />
        </div>

        {/* Version badge */}
        <div
          className="
            mt-4 inline-flex items-center gap-2
            rounded-full border border-slate-800/50 bg-slate-900/30
            px-3 py-1 text-xs text-slate-600
            backdrop-blur-sm
          "
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          <span>v1.0.0</span>
          <span className="text-slate-800">•</span>
          <span>Deployed on Vercel</span>
        </div>
      </div>
    </footer>
  );
}
{
  /* Animated background gradient */
}
<div className="absolute inset-0 -z-10">
  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 animate-gradient-x" />
</div>;

{
  /* Floating particles */
}
<div className="absolute inset-0 -z-10 overflow-hidden">
  <div className="absolute top-1/2 left-[10%] h-1 w-1 rounded-full bg-blue-400/40 animate-twinkle" />
  <div
    className="absolute top-1/2 left-[30%] h-1 w-1 rounded-full bg-purple-400/40 animate-twinkle"
    style={{ animationDelay: "0.5s" }}
  />
  <div
    className="absolute top-1/2 left-[50%] h-1 w-1 rounded-full bg-emerald-400/40 animate-twinkle"
    style={{ animationDelay: "1s" }}
  />
  <div
    className="absolute top-1/2 left-[70%] h-1 w-1 rounded-full bg-pink-400/40 animate-twinkle"
    style={{ animationDelay: "1.5s" }}
  />
  <div
    className="absolute top-1/2 left-[90%] h-1 w-1 rounded-full bg-yellow-400/40 animate-twinkle"
    style={{ animationDelay: "2s" }}
  />
</div>;
