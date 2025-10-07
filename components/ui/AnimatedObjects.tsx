import React from "react";

const AnimatedObjects = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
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

      <div
        className="absolute top-20 left-[10%] h-2 w-2
             rounded-full bg-blue-400/40 animate-float-slow"
      />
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
  );
};

export default AnimatedObjects;
