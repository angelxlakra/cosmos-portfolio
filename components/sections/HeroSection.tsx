import Link from "next/link";
import { ArrowRight, Sparkles, Zap, Satellite, Orbit } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      className="
        relative z-10 overflow-hidden
        flex min-h-screen flex-col items-center justify-center
        px-6 text-center
      "
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Orbiting circles */}
        <div
          className="
            absolute top-1/4 left-1/4
            h-96 w-96 rounded-full
            border border-blue-500/10
            animate-spin-slow
          "
          style={{ animationDuration: "30s" }}
        />
        <div
          className="
            absolute top-1/3 right-1/4
            h-72 w-72 rounded-full
            border border-purple-500/10
            animate-spin-slow
          "
          style={{ animationDuration: "40s", animationDirection: "reverse" }}
        />

        {/* Floating particles */}
        <div className="absolute top-20 left-[10%] h-2 w-2 rounded-full bg-blue-400/40 animate-float-slow" />
        <div
          className="absolute top-40 right-[15%] h-3 w-3 rounded-full bg-purple-400/40 animate-float-slow"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-[60%] left-[20%] h-2 w-2 rounded-full bg-emerald-400/40 animate-float-slow"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-[70%] right-[25%] h-3 w-3 rounded-full bg-pink-400/40 animate-float-slow"
          style={{ animationDelay: "3s" }}
        />

        {/* Gradient orbs */}
        <div
          className="
            absolute top-10 right-10
            h-64 w-64 rounded-full
            bg-gradient-to-br from-blue-500/20 to-purple-500/20
            blur-3xl animate-pulse-slow
          "
        />
        <div
          className="
            absolute bottom-20 left-10
            h-80 w-80 rounded-full
            bg-gradient-to-tr from-emerald-500/20 to-blue-500/20
            blur-3xl animate-pulse-slow
          "
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl">
        {/* Floating icons around the content */}
        <div className="absolute -top-20 -left-20 animate-float opacity-20">
          <Satellite className="h-16 w-16 text-blue-400" />
        </div>
        <div
          className="absolute -top-10 -right-20 animate-float opacity-20"
          style={{ animationDelay: "1.5s" }}
        >
          <Orbit className="h-12 w-12 text-purple-400" />
        </div>
        <div
          className="absolute -bottom-10 left-10 animate-float opacity-20"
          style={{ animationDelay: "3s" }}
        >
          <Zap className="h-14 w-14 text-emerald-400" />
        </div>

        {/* Status Badge */}
        <div
          className="
            mb-8 inline-flex items-center gap-2
            rounded-full border border-emerald-500/30 bg-emerald-950/30
            px-4 py-2 text-sm
            backdrop-blur-sm shadow-lg shadow-emerald-500/20
            animate-fade-in
          "
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-medium text-emerald-300">System Online</span>
          <span className="text-emerald-500/60">•</span>
          <span className="text-slate-400">Ready for Launch</span>
        </div>

        {/* Main Heading */}
        <h1
          className="
            mb-6 font-display text-5xl font-bold tracking-tight text-white
            md:text-7xl
            animate-slide-up
          "
        >
          Welcome to{" "}
          <span
            className="
              relative inline-block
              bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400
              bg-clip-text text-transparent
            "
          >
            Mission Control
            {/* Animated underline */}
            <span
              className="
                absolute -bottom-2 left-0 right-0 h-1
                bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
                opacity-50 blur-sm
              "
            />
            {/* Shimmer effect */}
            <span
              className="
                absolute inset-0
                bg-gradient-to-r from-transparent via-white/20 to-transparent
                animate-shimmer-slow blur-lg
              "
              style={{ animationDuration: "10s" }}
            />
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="mb-4 text-xl md:text-2xl animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="font-display font-bold text-white">Angel Lakra</span>
          <span className="text-yellow-400 animate-pulse-slow"> • </span>
          <span className="text-blue-300">
            Frontend Developer & AI Explorer
          </span>
        </p>

        {/* Description */}
        <p
          className="
            mx-auto mb-12 max-w-2xl
            text-lg leading-relaxed text-slate-400
            animate-slide-up
          "
          style={{ animationDelay: "0.4s" }}
        >
          Specializing in{" "}
          <span className="relative font-semibold text-blue-300 group">
            React/Next.js frontends
            <span
              className="
                absolute inset-x-0 -bottom-1 h-px
                bg-gradient-to-r from-transparent via-blue-400 to-transparent
                opacity-0 group-hover:opacity-100 transition-opacity
              "
            />
          </span>{" "}
          and diving deep into{" "}
          <span className="relative font-semibold text-purple-300 group">
            AI/LLMs
            <span
              className="
                absolute inset-x-0 -bottom-1 h-px
                bg-gradient-to-r from-transparent via-purple-400 to-transparent
                opacity-0 group-hover:opacity-100 transition-opacity
              "
            />
          </span>
          . This portfolio is your mission briefing—interactive demos that
          showcase both technical polish and emerging expertise in prompt
          engineering and MCP servers.
        </p>

        {/* CTA Buttons */}
        <div
          className="
            flex flex-col items-center justify-center gap-4
            sm:flex-row
            animate-slide-up
          "
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="#missions"
            className="
              group relative inline-flex items-center gap-2 overflow-hidden
              rounded-lg bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600
              px-8 py-4
              font-display font-bold text-white
              shadow-lg shadow-blue-500/50
              transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/60
            "
          >
            {/* Animated shine effect */}
            <span
              className="
                absolute inset-0
                bg-gradient-to-r from-transparent via-white/20 to-transparent
                -translate-x-full group-hover:translate-x-full
                transition-transform duration-1000
              "
            />
            <span className="relative flex items-center gap-2">
              Explore Missions
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:scale-110" />
            </span>
          </a>

          <Link
            href="/about"
            className="
              group relative inline-flex items-center gap-2 overflow-hidden
              rounded-lg border-2 border-yellow-400/50 bg-yellow-400/10
              px-8 py-4
              font-display font-semibold text-yellow-400
              backdrop-blur-sm
              transition-all
              hover:border-yellow-400 hover:bg-yellow-400/20
              hover:shadow-lg hover:shadow-yellow-400/30
            "
          >
            {/* Pulse ring effect */}
            <span className="absolute inset-0 rounded-lg border-2 border-yellow-400 opacity-0 group-hover:animate-ping" />
            <span className="relative flex items-center gap-2">
              Mission Briefing
              <Sparkles className="h-5 w-5 transition-transform group-hover:rotate-12 group-hover:scale-110" />
            </span>
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div
          className="
            relative h-12 w-8 rounded-full
            border-2 border-yellow-400/50
            shadow-lg shadow-yellow-400/30
          "
        >
          <div className="mx-auto mt-2 h-2 w-2 animate-scroll-dot rounded-full bg-yellow-400" />
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-yellow-400/20 blur-md animate-pulse-slow" />
        </div>
      </div>
    </section>
  );
}
