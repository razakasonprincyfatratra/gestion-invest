"use client";
import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ } from "@/lib/constants";

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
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
    <section id="faq" className="section-padding bg-white" ref={ref}>
      <div className="container-max max-w-3xl">
        <div className="text-center mb-14 obs opacity-0 translate-y-6 transition-all duration-700">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C8962E]">Questions fréquentes</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#0B1E3D] mt-2 mb-4">FAQ</h2>
          <div className="gold-line mx-auto" />
        </div>

        <div className="space-y-3">
          {FAQ.map((item, i) => (
            <div
              key={i}
              className="obs opacity-0 translate-y-6 transition-all duration-700 rounded-xl overflow-hidden"
              style={{ transitionDelay: `${i * 80}ms`, border: "1px solid #eee" }}
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                style={{ background: openIdx === i ? "rgba(27,79,138,0.04)" : "#fff" }}
              >
                <span className="font-semibold text-[#0B1E3D] text-sm">{item.question}</span>
                <ChevronDown
                  size={18}
                  style={{ color: "#C8962E", flexShrink: 0, transition: "transform 0.3s", transform: openIdx === i ? "rotate(180deg)" : "rotate(0deg)" }}
                />
              </button>
              <div
                style={{
                  maxHeight: openIdx === i ? "200px" : "0",
                  overflow: "hidden",
                  transition: "max-height 0.35s ease",
                }}
              >
                <p className="px-6 pb-5 text-gray-500 text-sm leading-relaxed">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .obs.visible { opacity: 1 !important; transform: translateY(0) !important; }
      `}</style>
    </section>
  );
}
