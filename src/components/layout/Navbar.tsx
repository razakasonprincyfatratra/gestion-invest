"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Accueil", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "À propos", href: "#about" },
  { label: "Réalisations", href: "#realisations" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(11, 30, 61, 0.95)"
          : "rgba(11, 30, 61, 0.3)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled
          ? "1px solid rgba(200,150,46,0.2)"
          : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.3)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">

        {/* Logo */}
        <button
          onClick={() => scrollTo("#hero")}
          className="flex items-center gap-3 focus:outline-none"
        >
          <img
            src="/LogoGI.webp"
            alt="Gestion Invest"
            className="h-9 md:h-11 w-auto object-contain"
            style={{ filter: "drop-shadow(0 2px 8px rgba(200,150,46,0.3))" }}
          />
          <span
            className="hidden sm:block font-bold text-white text-lg tracking-wide"
            style={{ fontFamily: "var(--font-display, serif)" }}
          >
            Gestion Invest
          </span>
        </button>

        {/* Liens desktop */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="px-4 py-2 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA desktop */}
        <button
          onClick={() => scrollTo("#contact")}
          className="hidden md:flex px-5 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200"
          style={{
            background: "linear-gradient(135deg, #C8962E, #E8B84B)",
            boxShadow: "0 4px 15px rgba(200,150,46,0.3)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 20px rgba(200,150,46,0.5)";
            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 15px rgba(200,150,46,0.3)";
            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
          }}
        >
          Démarrer un projet
        </button>

        {/* Burger mobile */}
        <button
          className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Menu mobile slide-in */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? "400px" : "0px",
          background: "rgba(11, 30, 61, 0.98)",
          borderTop: menuOpen ? "1px solid rgba(200,150,46,0.15)" : "none",
        }}
      >
        <div className="px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-left px-4 py-3 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("#contact")}
            className="mt-3 px-4 py-3 rounded-lg text-sm font-semibold text-white text-center"
            style={{ background: "linear-gradient(135deg, #C8962E, #E8B84B)" }}
          >
            Démarrer un projet
          </button>
        </div>
      </div>
    </nav>
  );
}