"use client";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Facebook } from "lucide-react";
import { COMPANY, NAV_LINKS, SERVICES } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "#0B1E3D" }} className="text-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm" >
                <img src="/LogoGI.webp" alt="" />
              </div>
              <span className="font-display font-bold text-xl">
                Gestion Invest
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Votre partenaire technologique de confiance à Madagascar. Solutions numériques innovantes pour votre croissance digitale.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Github, href: "#" },
                { Icon: Linkedin, href: "#" },
                { Icon: Facebook, href: "//web.facebook.com/people/Gestion-Invest/100067239464004/?fref=nf&ref=embed_post" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#C8962E")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest mb-5" style={{ color: "#C8962E" }}>Navigation</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest mb-5" style={{ color: "#C8962E" }}>Services</h3>
            <ul className="space-y-3">
              {SERVICES.slice(0, 10).map((s) => (
                <li key={s.id}>
                  <span className="text-white/60 text-sm hover:text-white transition-colors cursor-default">
                    {s.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest mb-5" style={{ color: "#C8962E" }}>Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={15} className="mt-0.5 shrink-0" style={{ color: "#C8962E" }} />
                <a href={`mailto:${COMPANY.email}`} className="text-white/60 text-sm hover:text-white transition-colors break-all">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={15} className="mt-0.5 shrink-0" style={{ color: "#C8962E" }} />
                <a href={`tel:${COMPANY.phone}`} className="text-white/60 text-sm hover:text-white transition-colors">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: "#C8962E" }} />
                <span className="text-white/60 text-sm">{COMPANY.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {year} {COMPANY.name}. Tous droits réservés.
          </p>
          <p className="text-white/40 text-sm">
            Fait avec ❤️ à Antananarivo, Madagascar
          </p>
        </div>
      </div>
    </footer>
  );
}
