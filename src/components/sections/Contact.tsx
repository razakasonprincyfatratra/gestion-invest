"use client";
import { useState, useEffect, useRef } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, LucideIcon } from "lucide-react";
import { COMPANY, CONTACT_SUBJECTS, SUBJECT_MESSAGES } from "@/lib/constants";

interface FormState {
  name: string;
  entreprise: string;
  poste: string;
  email: string;
  phone: string;
  subject: string;
  customSubject: string;
  message: string;
}

interface InfoCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
}

const cardStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.08)",
};

const inputStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.12)",
};

const inputClass =
  "w-full px-4 py-3 rounded-lg text-white placeholder-white/30 text-sm outline-none transition-all focus:ring-2 focus:ring-[#C8962E]";

const EMPTY_FORM: FormState = {
  name: "",
  entreprise: "",
  poste: "",
  email: "",
  phone: "",
  subject: "",
  customSubject: "",
  message: "",
};

function InfoCard({ icon: Icon, label, value, href }: InfoCardProps) {
  return (
    <a
      href={href}
      className="flex items-start gap-4 p-5 rounded-xl transition-all duration-200"
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(200,150,46,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,0.05)";
      }}
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: "rgba(200,150,46,0.15)" }}
      >
        <Icon size={18} style={{ color: "#C8962E" }} />
      </div>
      <div>
        <div className="text-white/40 text-xs uppercase tracking-wider mb-1">{label}</div>
        <div className="text-white text-sm font-medium">{value}</div>
      </div>
    </a>
  );
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Lecture du prefill au montage (depuis Services via sessionStorage)
  useEffect(() => {
    const raw = sessionStorage.getItem("prefillContact");
    if (raw) {
      try {
        const { subject, message } = JSON.parse(raw) as { subject: string; message: string };
        setForm((f) => ({ ...f, subject, message }));
        sessionStorage.removeItem("prefillContact");
      } catch {
        // silently ignore
      }
    }
  }, []);

  // Écoute l'événement CustomEvent si Contact est déjà dans le DOM
  useEffect(() => {
    const handler = (e: Event) => {
      const { subject, message } = (e as CustomEvent<{ subject: string; message: string }>).detail;
      setForm((f) => ({ ...f, subject, message, customSubject: "" }));
    };
    window.addEventListener("prefillContact", handler);
    return () => window.removeEventListener("prefillContact", handler);
  }, []);

  // Intersection observer pour animations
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm(EMPTY_FORM);
  };

  // Quand l'utilisateur change le sujet directement dans le dropdown
  const handleSubjectChange = (selected: string) => {
    const autoMessage = SUBJECT_MESSAGES[selected] ?? "";
    setForm({ ...form, subject: selected, customSubject: "", message: autoMessage });
  };

  const isAutre = form.subject === "Autre";

  // Sujet effectif à envoyer : si Autre, utiliser customSubject
  const effectiveSubject = isAutre ? form.customSubject : form.subject;

  return (
    <section id="contact" className="section-padding" style={{ background: "#0B1E3D" }} ref={ref}>
      <div className="container-max">

        {/* Header */}
        <div className="text-center mb-14 obs opacity-0 translate-y-6 transition-all duration-700">
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "#C8962E" }}
          >
            Parlons-en
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-2 mb-4">
            Contactez-nous
          </h2>
          <div className="gold-line mx-auto mb-5" />
          <p className="text-white/60 max-w-xl mx-auto">
            Un projet en tête ? Une question ? Notre équipe est disponible et répond rapidement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Infos */}
          <div className="lg:col-span-2 space-y-6 obs opacity-0 translate-y-6 transition-all duration-700">
            <InfoCard
              icon={Mail}
              label="Email"
              value={COMPANY.email}
              href={"mailto:" + COMPANY.email}
            />
            <InfoCard
              icon={Phone}
              label="Téléphone"
              value={COMPANY.phone}
              href={"tel:" + COMPANY.phone.replace(/\s/g, "")}
            />
            <InfoCard
              icon={MapPin}
              label="Adresse"
              value={COMPANY.address}
              href="#"
            />

            <div className="p-5 rounded-xl" style={cardStyle}>
              <div className="text-white/40 text-xs uppercase tracking-wider mb-3">
                Disponibilité
              </div>
              <div className="text-white text-sm font-medium mb-1">Présentiel : Lundi – Vendredi</div>
              <div className="text-white/60 text-sm">08h00 – 18h00 (EAT)</div>
              <div className="text-white text-sm font-medium mb-1">__________________________________</div>
              <div className="text-white text-sm font-medium mb-1">Non Présentiel : Lundi – Vendredi</div>
              <div className="text-white/60 text-sm">A partir de 19h30 (EAT)</div>
              <div className="mt-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs font-medium">Disponible maintenant</span>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div
            className="lg:col-span-3 obs opacity-0 translate-y-6 transition-all duration-700"
            style={{ transitionDelay: "0.15s" }}
          >
            <div
              className="rounded-2xl p-8"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle2 size={48} style={{ color: "#C8962E" }} className="mb-4" />
                  <h3 className="font-display font-bold text-2xl text-white mb-2">
                    Message envoyé !
                  </h3>
                  <p className="text-white/60 text-sm">
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* Ligne 1 : Nom + Entreprise */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Votre nom"
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">
                        Entreprise
                      </label>
                      <input
                        type="text"
                        value={form.entreprise}
                        onChange={(e) => setForm({ ...form, entreprise: e.target.value })}
                        placeholder="Nom de votre entreprise"
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  {/* Ligne 2 : Poste + Téléphone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">
                        Poste / Responsabilité
                      </label>
                      <input
                        type="text"
                        value={form.poste}
                        onChange={(e) => setForm({ ...form, poste: e.target.value })}
                        placeholder="Ex : Directeur, Gérant, DSI..."
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+261 33 00 000 00"
                        className={inputClass}
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  {/* Ligne 3 : Email */}
                  <div>
                    <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="votre@email.com"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>

                  {/* Ligne 4 : Sujet (dropdown) */}
                  <div>
                    <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">
                      Sujet *
                    </label>
                    <select
                      required
                      value={form.subject}
                      onChange={(e) => handleSubjectChange(e.target.value)}
                      className={inputClass}
                      style={{
                        ...inputStyle,
                        color: form.subject ? "white" : "rgba(255,255,255,0.3)",
                      }}
                    >
                      <option
                        value=""
                        disabled
                        style={{ background: "#0B1E3D", color: "rgba(255,255,255,0.4)" }}
                      >
                        Sélectionnez un sujet
                      </option>
                      {CONTACT_SUBJECTS.map((s) => (
                        <option
                          key={s}
                          value={s}
                          style={{ background: "#0B1E3D", color: "white" }}
                        >
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Champ libre si "Autre" sélectionné */}
                  {isAutre && (
                    <div>
                      <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">
                        Précisez votre sujet *
                      </label>
                      <input
                        type="text"
                        required={isAutre}
                        value={form.customSubject}
                        onChange={(e) => setForm({ ...form, customSubject: e.target.value })}
                        placeholder="Décrivez brièvement votre sujet..."
                        className={inputClass}
                        style={{
                          ...inputStyle,
                          border: "1px solid rgba(200,150,46,0.4)",
                        }}
                      />
                    </div>
                  )}

                  {/* Ligne 5 : Message */}
                  <div>
                    <label className="block text-white/60 text-xs mb-2 uppercase tracking-wider">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Décrivez votre projet ou votre besoin..."
                      className={inputClass + " resize-none"}
                      style={inputStyle}
                    />
                  </div>

                  {/* Bouton envoi — désactivé si Autre sans customSubject */}
                  <button
                    type="submit"
                    disabled={isAutre && !form.customSubject.trim()}
                    className="btn-gold w-full justify-center text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Envoyer le message <Send size={15} />
                  </button>

                  {/* Récapitulatif sujet effectif */}
                  {effectiveSubject && (
                    <p className="text-center text-white/30 text-xs">
                      Sujet sélectionné :{" "}
                      <span style={{ color: "#C8962E" }}>{effectiveSubject}</span>
                    </p>
                  )}

                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .obs.visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
}