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
import HeroSection from "@/components/sections/HeroSection";
import MissionsSection from "@/components/sections/MissionsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "Angel Lakra | Frontend Developer & AI Explorer",
  description:
    "Interactive portfolio showcasing React/Next.js expertise and AI/LLM projects. Explore interactive missions demonstrating prompt engineering and MCP servers.",
};

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Missions Section */}
      <MissionsSection />

      {/* Communications Section (Contact) */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
