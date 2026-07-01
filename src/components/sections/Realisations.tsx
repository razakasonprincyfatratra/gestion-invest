"use client";
import { useEffect, useRef } from "react";
import { ExternalLink, ArrowRight } from "lucide-react";
import { REALISATIONS } from "@/lib/constants";

export default function Realisations() {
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
    <section id="realisations" className="section-padding" style={{ background: "#F4F6F9" }} ref={ref}>
      <div className="container-max">
        <div className="text-center mb-14 obs opacity-0 translate-y-6 transition-all duration-700">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C8962E]">Portfolio</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#0B1E3D] mt-2 mb-4">
            Nos Réalisations
          </h2>
          <div className="gold-line mx-auto mb-5" />
          <p className="text-gray-600 max-w-2xl mx-auto">
            Des projets concrets qui illustrent notre expertise et notre engagement pour la qualité.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {REALISATIONS.map((project, i) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="obs opacity-0 translate-y-6 transition-all duration-700 group bg-white rounded-2xl overflow-hidden card-hover block"
              style={{ transitionDelay: `${i * 100}ms`, border: "1px solid #eee" }}
            >
              {/* Color header */}
              <div
                className="h-2 w-full"
                style={{ background: `linear-gradient(90deg, ${project.color}, #C8962E)` }}
              />

              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#C8962E] mb-1 block">
                      {project.category}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-[#0B1E3D]">{project.title}</h3>
                  </div>
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{ background: `${project.color}15`, color: project.color }}
                  >
                    {project.year}
                  </span>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed mb-6">{project.description}</p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-full font-medium"
                      style={{ background: "#F4F6F9", color: "#0B1E3D" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-sm font-semibold text-[#1B4F8A] group-hover:text-[#C8962E] transition-colors">
                  Voir le site <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 obs opacity-0 translate-y-6 transition-all duration-700">
          <p className="text-gray-500 mb-4">Vous avez un projet en tête ?</p>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-primary"
          >
            Discutons de votre projet <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <style jsx>{`
        .obs.visible { opacity: 1 !important; transform: translateY(0) !important; }
      `}</style>
    </section>
  );
}