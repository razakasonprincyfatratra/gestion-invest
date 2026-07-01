"use client";
import { useEffect, useRef } from "react";
import { Shield, Zap, Star, Heart, MapPin, Award, Users } from "lucide-react";
import { VALEURS, COMPANY, STATS } from "@/lib/constants";

const IconMap: Record<string, React.ElementType> = { Shield, Zap, Star, Heart };

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    const els = ref.current?.querySelectorAll(".obs");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section-padding bg-white" ref={ref}>
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left content */}
          <div>
            <div className="obs opacity-0 translate-y-6 transition-all duration-700">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#C8962E]">Qui sommes-nous</span>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-[#0B1E3D] mt-2 mb-4">
                À propos de<br />
                <span className="text-gradient">Gestion Invest</span>
              </h2>
              <div className="gold-line mb-6" />
            </div>

            <div className="obs opacity-0 translate-y-6 transition-all duration-700" style={{ transitionDelay: "0.1s" }}>
              <p className="text-gray-600 leading-relaxed mb-4">
                Fondée à Antananarivo, <strong>Gestion Invest</strong> est née de la conviction que Madagascar mérite des solutions technologiques de classe mondiale, conçues par et pour des Malgaches.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Notre équipe de développeurs passionnés accompagne entreprises et particuliers dans leur transformation digitale, en livrant des solutions sur mesure alliant qualité internationale et compréhension du contexte local.
              </p>
            </div>

            {/* Key points */}
            <div className="obs opacity-0 translate-y-6 transition-all duration-700 grid grid-cols-1 sm:grid-cols-3 gap-4" style={{ transitionDelay: "0.2s" }}>
              {[
                { Icon: MapPin, label: "Ambanidia, Antananarivo", sub: "Madagascar" },
                { Icon: Award, label: "Fondée en " + COMPANY.founded, sub: "Expérience locale" },
                { Icon: Users, label: "Équipe dédiée", sub: "Experts passionnés" },
              ].map(({ Icon, label, sub }) => (
                <div key={label} className="flex items-center gap-3 p-4 rounded-xl" style={{ background: "#F4F6F9" }}>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(27,79,138,0.1)" }}>
                    <Icon size={16} style={{ color: "#1B4F8A" }} />
                  </div>
                  <div>
                    <div className="font-semibold text-[#0B1E3D] text-sm">{label}</div>
                    <div className="text-gray-500 text-xs">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — stats card */}
          <div className="obs opacity-0 translate-x-6 transition-all duration-700" style={{ transitionDelay: "0.15s" }}>
            <div className="relative rounded-2xl overflow-hidden" style={{ background: "linear-gradient(135deg, #0B1E3D, #1B4F8A)" }}>
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <div className="relative z-10 p-10">
                <p className="text-white/60 text-sm uppercase tracking-widest mb-8 font-semibold">Nos chiffres clés</p>
                <div className="grid grid-cols-2 gap-8 mb-10">
                  {STATS.map((s) => (
                    <div key={s.label}>
                      <div className="font-display font-bold text-4xl mb-1" style={{ color: "#C8962E" }}>{s.value}</div>
                      <div className="text-white/60 text-sm">{s.label}</div>
                    </div>
                  ))}
                </div>
                <blockquote className="border-l-2 border-[#C8962E] pl-4 text-white/70 text-sm italic leading-relaxed">
                  "Notre mission : rendre les technologies de demain accessibles aux entrepreneurs malgaches d'aujourd'hui."
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        {/* Valeurs */}
        <div>
          <div className="text-center mb-10 obs opacity-0 translate-y-6 transition-all duration-700">
            <h3 className="font-display font-bold text-3xl text-[#0B1E3D]">Nos valeurs</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALEURS.map((v, i) => {
              const Icon = IconMap[v.icon] || Shield;
              return (
                <div
                  key={v.title}
                  className="obs opacity-0 translate-y-6 transition-all duration-700 text-center p-6 rounded-2xl card-hover"
                  style={{ transitionDelay: `${i * 80}ms`, border: "1px solid #eee" }}
                >
                  <div className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-4" style={{ background: "rgba(200,150,46,0.1)" }}>
                    <Icon size={22} style={{ color: "#C8962E" }} />
                  </div>
                  <h4 className="font-display font-bold text-lg text-[#0B1E3D] mb-2">{v.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .obs.visible { opacity: 1 !important; transform: translate(0, 0) !important; }
      `}</style>
    </section>
  );
}
