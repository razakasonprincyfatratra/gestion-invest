"use client";
import { useEffect, useRef } from "react";
import { ArrowRight, Globe, Smartphone, Brain } from "lucide-react";
import { STATS, COMPANY } from "@/lib/constants";

const badges = [
  { Icon: Globe, text: "Développement Web & Mobile" },
  { Icon: Brain, text: "Intelligence Artificielle" },
  { Icon: Smartphone, text: "Solutions FinTech" },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      heroRef.current.style.setProperty("--mx", `${x}%`);
      heroRef.current.style.setProperty("--my", `${y}%`);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{
        background: `radial-gradient(ellipse at var(--mx, 60%) var(--my, 40%), #1B4F8A 0%, #0B1E3D 50%, #060f20 100%)`,
      }}
    >
      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gold accent orbs */}
      <div
        className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #C8962E, transparent 70%)", animation: "float 8s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-1/3 left-1/5 w-56 h-56 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #1B4F8A, transparent 70%)", animation: "float 10s ease-in-out infinite reverse" }}
      />

      {/* Contenu centré pleine largeur */}
      <div className="max-w-5xl mx-auto relative z-10 w-full px-6 md:px-12 lg:px-24 py-12 md:py-0">
        <div className="flex flex-col items-center text-center text-white min-h-[calc(100vh-80px)] justify-center gap-0">

          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8 text-xs font-semibold uppercase tracking-widest"
            style={{ background: "rgba(200,150,46,0.15)", border: "1px solid rgba(200,150,46,0.4)", color: "#E8B84B" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8962E] animate-pulse" />
            Madagascar · Solutions Numériques
          </div>

          {/* Titre */}
          <h1
            className="font-display font-bold leading-tight mb-6 animate-fade-up"
            style={{ fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)", animationDelay: "0.1s" }}
          >
            Transformez votre vision{" "}
            <span className="text-gradient-gold italic">digitale</span>
            <br />
            en réalité concrète
          </h1>

          {/* Description */}
          <p
            className="text-white/70 leading-relaxed mb-10 animate-fade-up mx-auto"
            style={{ fontSize: "clamp(0.95rem, 2vw, 1.15rem)", animationDelay: "0.2s", maxWidth: "600px" }}
          >
            {COMPANY.description}
          </p>

          {/* Boutons CTA */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <button onClick={() => scrollTo("#contact")} className="btn-gold text-sm">
              Démarrer un projet <ArrowRight size={16} />
            </button>
            <button
              onClick={() => scrollTo("#realisations")}
              className="btn-outline border-white/40 text-white hover:bg-white/10 hover:border-white text-sm"
            >
              Voir nos réalisations
            </button>
          </div>

          {/* Badges services */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            {badges.map(({ Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm text-white/80"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}
              >
                <Icon size={14} style={{ color: "#C8962E" }} />
                {text}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full rounded-2xl p-6 animate-fade-up"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              animationDelay: "0.5s",
            }}
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-bold text-2xl md:text-3xl mb-1" style={{ color: "#C8962E" }}>
                  {stat.value}
                </div>
                <div className="text-white/60 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs">
        <span>Défiler</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-white/40" style={{ animation: "float 1.5s ease-in-out infinite" }} />
        </div>
      </div>
    </section>
  );
}