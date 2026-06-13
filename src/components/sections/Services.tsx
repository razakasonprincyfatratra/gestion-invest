"use client";
import { useEffect, useRef } from "react";
import {
  Globe,
  Smartphone,
  CreditCard,
  Brain,
  Settings,
  Lightbulb,
  Network,
  Server,
  ShieldCheck,
  PackageCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { SERVICES, SUBJECT_MESSAGES } from "@/lib/constants";

const IconMap: Record<string, React.ElementType> = {
  Globe,
  Smartphone,
  CreditCard,
  Brain,
  Settings,
  Lightbulb,
  Network,
  Server,
  ShieldCheck,
  PackageCheck,
};

function handleContactClick(subject: string) {
  const message = SUBJECT_MESSAGES[subject] ?? "";

  // Stocker dans sessionStorage pour que Contact puisse lire au montage
  sessionStorage.setItem(
    "prefillContact",
    JSON.stringify({ subject, message })
  );

  // Émettre un CustomEvent pour que Contact réagisse si déjà monté
  window.dispatchEvent(
    new CustomEvent("prefillContact", { detail: { subject, message } })
  );

  // Scroll vers la section contact
  const el = document.getElementById("contact");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.1 }
    );
    const els = ref.current?.querySelectorAll(".obs");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="section-padding bg-[#F4F6F9]" ref={ref}>
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-14 obs opacity-0 translate-y-6 transition-all duration-700">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C8962E]">
            Ce que nous faisons
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#0B1E3D] mt-2 mb-4">
            Nos Services
          </h2>
          <div className="gold-line mx-auto mb-5" />
          <p className="text-gray-600 max-w-2xl mx-auto">
            Des solutions numériques complètes pensées pour répondre aux besoins réels des
            entreprises malgaches et de la région.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = IconMap[service.icon] || Globe;
            return (
              <div
                key={service.id}
                className="obs opacity-0 translate-y-6 transition-all duration-700 bg-white rounded-2xl p-7 card-hover group flex flex-col"
                style={{ transitionDelay: `${i * 80}ms`, border: "1px solid #eee" }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${service.color}15` }}
                >
                  <Icon size={22} style={{ color: service.color }} />
                </div>

                <h3 className="font-display font-bold text-xl text-[#0B1E3D] mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                <ul className="space-y-2 flex-1">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 size={14} style={{ color: "#C8962E", flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Bottom accent bar */}
                <div
                  className="mt-6 h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-500 mb-5"
                  style={{
                    background: `linear-gradient(90deg, ${service.color}, #C8962E)`,
                  }}
                />

                {/* Bouton Nous contacter */}
                <button
                  onClick={() => handleContactClick(service.contactSubject)}
                  className="mt-auto flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer"
                  style={{
                    background: `${service.color}12`,
                    color: service.color,
                    border: `1.5px solid ${service.color}30`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = service.color;
                    e.currentTarget.style.color = "#fff";
                    e.currentTarget.style.border = `1.5px solid ${service.color}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = `${service.color}12`;
                    e.currentTarget.style.color = service.color;
                    e.currentTarget.style.border = `1.5px solid ${service.color}30`;
                  }}
                >
                  Nous contacter
                  <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .obs.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}