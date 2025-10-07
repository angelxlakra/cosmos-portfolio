import {
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Signal,
} from "lucide-react";

export default function ContactSection() {
  return (
    <section className="relative z-10 overflow-hidden px-6 py-20">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        {/* Concentric circles animation */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-96 w-96 rounded-full border border-blue-500/10 animate-ping-slow" />
          <div
            className="absolute inset-0 h-96 w-96 rounded-full border border-purple-500/10 animate-ping-slow"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute inset-0 h-96 w-96 rounded-full border border-emerald-500/10 animate-ping-slow"
            style={{ animationDelay: "2s" }}
          />
        </div>

        {/* Gradient orbs */}
        <div className="absolute top-10 left-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl animate-pulse-slow" />
        <div
          className="absolute bottom-10 right-20 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl animate-pulse-slow"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="mx-auto max-w-4xl">
        <div
          className="
            group relative overflow-hidden
            rounded-2xl border border-blue-500/30
            bg-gradient-to-br from-slate-900/80 via-blue-950/50 to-slate-900/80
            p-12 text-center backdrop-blur-sm
          "
        >
          {/* Animated corner accents */}
          {[
            {
              pos: "top-0 left-0",
              border: "border-l-2 border-t-2",
              color: "border-blue-500/30",
              hoverColor: "group-hover:border-blue-400/60",
              radius: "rounded-tl-2xl",
            },
            {
              pos: "top-0 right-0",
              border: "border-r-2 border-t-2",
              color: "border-purple-500/30",
              hoverColor: "group-hover:border-purple-400/60",
              radius: "rounded-tr-2xl",
            },
            {
              pos: "bottom-0 left-0",
              border: "border-l-2 border-b-2",
              color: "border-emerald-500/30",
              hoverColor: "group-hover:border-emerald-400/60",
              radius: "rounded-bl-2xl",
            },
            {
              pos: "bottom-0 right-0",
              border: "border-r-2 border-b-2",
              color: "border-pink-500/30",
              hoverColor: "group-hover:border-pink-400/60",
              radius: "rounded-br-2xl",
            },
          ].map((corner, i) => (
            <div
              key={i}
              className={`
                absolute ${corner.pos} h-32 w-32
                ${corner.border} ${corner.color} ${corner.radius}
                transition-all duration-500 ${corner.hoverColor}
              `}
            />
          ))}

          {/* Signal wave animation */}
          <div className="absolute top-8 right-8 opacity-40">
            <Signal className="h-6 w-6 text-emerald-400 animate-pulse" />
            <span className="absolute inset-0 h-6 w-6">
              <span className="absolute inset-0 rounded-full border-2 border-emerald-400 animate-ping opacity-75" />
            </span>
          </div>

          {/* Floating particles around heading */}
          <div className="absolute top-16 left-[20%] h-2 w-2 rounded-full bg-blue-400/60 animate-float" />
          <div
            className="absolute top-20 right-[25%] h-2 w-2 rounded-full bg-purple-400/60 animate-float"
            style={{ animationDelay: "1s" }}
          />

          {/* Heading with animated underline */}
          <div className="relative mb-4 inline-block">
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
              Establish Communications
            </h2>
            <div
              className="
                absolute -bottom-2 left-0 right-0 h-1
                bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
                opacity-50 blur-sm animate-pulse-slow
              "
            />
          </div>

          <p className="relative z-10 mb-8 text-lg text-slate-300">
            Looking for a frontend developer who bridges{" "}
            <span className="font-semibold text-blue-300">polish</span> and{" "}
            <span className="font-semibold text-purple-300">
              AI capabilities
            </span>
            ? Let&apos;s collaborate on your next mission.
          </p>

          {/* Contact Methods */}
          <div className="mb-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:angel@chainlabs.in"
              className="
                group/btn relative inline-flex items-center gap-2 overflow-hidden
                rounded-lg bg-gradient-to-r from-yellow-500 to-yellow-600
                px-8 py-4
                font-display font-bold text-slate-900
                shadow-lg shadow-yellow-500/50
                transition-all hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/60
              "
            >
              {/* Shine effect */}
              <span
                className="
                  absolute inset-0
                  bg-gradient-to-r from-transparent via-white/30 to-transparent
                  -translate-x-full group-hover/btn:translate-x-full
                  transition-transform duration-1000
                "
              />
              <Mail className="relative z-10 h-5 w-5 transition-transform group-hover/btn:scale-110" />
              <span className="relative z-10">Send Transmission</span>
              <ArrowRight className="relative z-10 h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
            </a>

            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group/btn relative inline-flex items-center gap-2 overflow-hidden
                rounded-lg border-2 border-blue-500/50 bg-blue-500/10
                px-8 py-4
                font-display font-semibold text-blue-300
                backdrop-blur-sm
                transition-all
                hover:border-blue-400 hover:bg-blue-500/20
                hover:shadow-lg hover:shadow-blue-500/30
              "
            >
              <span className="absolute inset-0 rounded-lg border-2 border-blue-400 opacity-0 group-hover/btn:animate-ping" />
              <Github className="relative z-10 h-5 w-5 transition-transform group-hover/btn:rotate-12" />
              <span className="relative z-10">View Flight Logs</span>
              <ExternalLink className="relative z-10 h-4 w-4 opacity-60" />
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 pt-6 border-t border-slate-700/50">
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group/social relative flex items-center gap-2
                text-sm text-slate-400
                transition-colors hover:text-blue-300
              "
            >
              <Linkedin className="h-5 w-5 transition-transform group-hover/social:scale-110 group-hover/social:-translate-y-1" />
              <span className="hidden sm:inline">LinkedIn</span>
              <span className="absolute inset-0 rounded-lg bg-blue-500/10 opacity-0 group-hover/social:opacity-100 blur transition-opacity" />
            </a>

            <span className="text-slate-700">•</span>

            <a
              href="https://twitter.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group/social relative flex items-center gap-2
                text-sm text-slate-400
                transition-colors hover:text-blue-300
              "
            >
              <svg
                className="h-5 w-5 transition-transform group-hover/social:scale-110 group-hover/social:-translate-y-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span className="hidden sm:inline">Twitter</span>
              <span className="absolute inset-0 rounded-lg bg-blue-500/10 opacity-0 group-hover/social:opacity-100 blur transition-opacity" />
            </a>
          </div>

          {/* Scan line effect */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
            <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-blue-400/50 to-transparent animate-scan-horizontal" />
          </div>
        </div>
      </div>
    </section>
  );
}
