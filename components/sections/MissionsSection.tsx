import Link from "next/link";
import {
  ArrowRight,
  Rocket,
  Sparkles,
  Lock,
  Zap,
  CircuitBoard,
  Radio,
} from "lucide-react";

export default function MissionsSection() {
  return (
    <section id="missions" className="relative z-10 overflow-hidden px-6 py-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        {/* Floating orbs */}
        <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl animate-float" />
        <div
          className="absolute top-40 right-20 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-20 left-1/3 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        />

        {/* Animated grid lines */}
        <div
          className="
            absolute inset-0
            bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)]
            bg-[size:100px_100px]
            [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]
          "
        />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Section Header with Animated Accent */}
        <div className="relative mb-16 text-center">
          {/* Animated underline decoration */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-2">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-pulse" />
            <div
              className="h-1 w-12 bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse"
              style={{ animationDelay: "0.5s" }}
            />
            <div
              className="h-1 w-12 bg-gradient-to-r from-transparent via-pink-500 to-transparent animate-pulse"
              style={{ animationDelay: "1s" }}
            />
          </div>

          <h2
            className="
              relative mb-4 inline-block
              font-display text-4xl font-bold text-white
              md:text-5xl
            "
          >
            Select Your Mission
            {/* Glowing effect */}
            <span
              className="
                absolute -inset-1
                bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600
                opacity-20 blur-2xl animate-pulse-slow
              "
            />
          </h2>

          <p className="relative mx-auto max-w-2xl text-lg text-slate-400">
            Interactive demonstrations of{" "}
            <span className="font-semibold text-blue-300">AI/LLM concepts</span>{" "}
            and technical implementations. Each mission is fully functional—
            <span className="font-semibold text-emerald-300">no mockups</span>,
            just real code.
          </p>
        </div>

        {/* Mission Cards Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* ===== Mission 1: First Contact ===== */}
          <Link
            href="/missions/first-contact"
            className="
              group relative overflow-hidden
              rounded-2xl border border-blue-500/30
              bg-gradient-to-br from-blue-950/50 to-slate-950/50
              p-8 backdrop-blur-sm
              transition-all
              hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-[1.02]
            "
          >
            {/* Animated corner accents */}
            <div
              className="
                absolute top-0 right-0 h-24 w-24 rounded-bl-full
                bg-gradient-to-br from-blue-500/20 to-transparent
                opacity-0 group-hover:opacity-100 transition-opacity duration-500
              "
            />
            <div
              className="
                absolute bottom-0 left-0 h-24 w-24 rounded-tr-full
                bg-gradient-to-tr from-blue-500/20 to-transparent
                opacity-0 group-hover:opacity-100 transition-opacity duration-500
              "
            />

            {/* Floating icon animation */}
            <div
              className="
                absolute -top-2 -right-2
                opacity-0 group-hover:opacity-100 group-hover:animate-float
                transition-opacity duration-300
              "
            >
              <Zap className="h-8 w-8 text-blue-400" />
            </div>

            <div
              className="
                mb-4 inline-flex items-center gap-2
                rounded-full bg-blue-500/20 border border-blue-400/30
                px-3 py-1 text-sm font-semibold text-yellow-400
                shadow-lg shadow-blue-500/20
              "
            >
              <Rocket className="h-4 w-4 animate-pulse" />
              Mission 1
            </div>

            <h3
              className="
                mb-3 font-display text-2xl font-bold text-white
                transition-all duration-300
                group-hover:text-blue-300 group-hover:translate-x-1
              "
            >
              First Contact
            </h3>

            <p className="mb-6 text-slate-400 group-hover:text-slate-300 transition-colors">
              Interactive LLM playground exploring prompt engineering, parameter
              tuning, and real-time streaming. See token-by-token generation in
              action.
            </p>

            <div className="mb-6 flex flex-wrap gap-2">
              {["OpenAI API", "Streaming", "React"].map((tech) => (
                <span
                  key={tech}
                  className="
                    rounded-full bg-blue-500/10 border border-blue-400/30
                    px-3 py-1 text-xs font-medium text-blue-300
                    group-hover:bg-blue-500/20 transition-colors
                  "
                >
                  {tech}
                </span>
              ))}
            </div>

            <div
              className="
                flex items-center gap-2
                font-display font-semibold text-blue-400
                transition-all
                group-hover:text-blue-300 group-hover:gap-3
              "
            >
              Launch Mission
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
            </div>

            {/* Hover glow effect */}
            <div
              className="
                absolute -right-12 -top-12 h-32 w-32 rounded-full
                bg-blue-500/30 opacity-0 blur-3xl
                transition-all duration-500 group-hover:opacity-100
              "
            />
          </Link>

          {/* ===== Mission 2: MCP Academy ===== */}
          <Link
            href="/missions/mcp-academy"
            className="
              group relative overflow-hidden
              rounded-2xl border border-emerald-500/30
              bg-gradient-to-br from-emerald-950/50 to-slate-950/50
              p-8 backdrop-blur-sm
              transition-all
              hover:border-emerald-400 hover:shadow-2xl hover:shadow-emerald-500/30 hover:scale-[1.02]
            "
          >
            {/* Animated corner accents */}
            <div
              className="
                absolute top-0 right-0 h-24 w-24 rounded-bl-full
                bg-gradient-to-br from-emerald-500/20 to-transparent
                opacity-0 group-hover:opacity-100 transition-opacity duration-500
              "
            />
            <div
              className="
                absolute bottom-0 left-0 h-24 w-24 rounded-tr-full
                bg-gradient-to-tr from-emerald-500/20 to-transparent
                opacity-0 group-hover:opacity-100 transition-opacity duration-500
              "
            />

            {/* Floating icon animation */}
            <div
              className="
                absolute -top-2 -right-2
                opacity-0 group-hover:opacity-100 group-hover:animate-float
                transition-opacity duration-300
              "
              style={{ animationDelay: "0.3s" }}
            >
              <CircuitBoard className="h-8 w-8 text-emerald-400" />
            </div>

            <div
              className="
                mb-4 inline-flex items-center gap-2
                rounded-full bg-emerald-500/20 border border-emerald-400/30
                px-3 py-1 text-sm font-semibold text-emerald-300
                shadow-lg shadow-emerald-500/20
              "
            >
              <Sparkles
                className="h-4 w-4 animate-pulse"
                style={{ animationDelay: "0.5s" }}
              />
              Mission 2
            </div>

            <h3
              className="
                mb-3 font-display text-2xl font-bold text-white
                transition-all duration-300
                group-hover:text-emerald-300 group-hover:translate-x-1
              "
            >
              MCP Academy
            </h3>

            <p className="mb-6 text-slate-400 group-hover:text-slate-300 transition-colors">
              Visual, interactive guide to Model Context Protocol servers. Watch
              live API calls, explore MCP architecture, and understand how it
              all connects.
            </p>

            <div className="mb-6 flex flex-wrap gap-2">
              {["Python MCP", "Space APIs", "Visualization"].map((tech) => (
                <span
                  key={tech}
                  className="
                    rounded-full bg-emerald-500/10 border border-emerald-400/30
                    px-3 py-1 text-xs font-medium text-emerald-300
                    group-hover:bg-emerald-500/20 transition-colors
                  "
                >
                  {tech}
                </span>
              ))}
            </div>

            <div
              className="
                flex items-center gap-2
                font-display font-semibold text-emerald-400
                transition-all
                group-hover:text-emerald-300 group-hover:gap-3
              "
            >
              Launch Mission
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
            </div>

            {/* Hover glow effect */}
            <div
              className="
                absolute -right-12 -top-12 h-32 w-32 rounded-full
                bg-emerald-500/30 opacity-0 blur-3xl
                transition-all duration-500 group-hover:opacity-100
              "
            />
          </Link>

          {/* ===== Mission 3: Classified ===== */}
          <div
            className="
              group relative overflow-hidden
              rounded-2xl border border-slate-800/50
              bg-gradient-to-br from-slate-950/50 to-slate-900/30
              p-8 backdrop-blur-sm
            "
          >
            {/* Static noise effect */}
            <div
              className="
                absolute inset-0 opacity-5
                bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]
                animate-pulse-slow
              "
            />

            {/* Glitch effect on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <div
                className="absolute inset-0 bg-red-500/5 animate-pulse"
                style={{ animationDuration: "0.3s" }}
              />
            </div>

            <div
              className="
                mb-4 inline-flex items-center gap-2
                rounded-full bg-slate-900/50 border border-slate-700/30
                px-3 py-1 text-sm font-semibold text-slate-600
              "
            >
              <Lock className="h-4 w-4" />
              Mission 3
            </div>

            <h3 className="mb-3 flex items-center gap-2 font-display text-2xl font-bold text-slate-700">
              [CLASSIFIED]
              <Radio className="h-5 w-5 opacity-30 animate-pulse" />
            </h3>

            <p className="mb-6 text-slate-700">
              Transmission locked. Clearance level insufficient. Future
              exploration module awaiting deployment authorization...
            </p>

            <div className="mb-6 flex flex-wrap gap-2">
              {["████████", "████"].map((text, i) => (
                <span
                  key={i}
                  className="
                    rounded-full bg-slate-900/30 border border-slate-800/30
                    px-3 py-1 text-xs font-medium text-slate-700
                  "
                >
                  {text}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 font-display font-semibold text-slate-700">
              Access Denied
              <Lock className="h-4 w-4" />
            </div>

            {/* Scanning line effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div
                className="
                  h-0.5 w-full
                  bg-gradient-to-r from-transparent via-red-500/30 to-transparent
                  animate-scan
                "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
