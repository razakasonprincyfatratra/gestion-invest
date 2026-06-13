import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Gestion Invest — Votre Partenaire Technologique",
  description:
    "Gestion Invest, entreprise malgache spécialisée en développement web, mobile, FinTech et solutions IA. Transformons ensemble votre vision digitale.",
  keywords: ["développement web Madagascar", "application mobile Antananarivo", "FinTech Madagascar", "Gestion Invest"],
  authors: [{ name: "Gestion Invest" }],
  openGraph: {
    title: "Gestion Invest — Votre Partenaire Technologique",
    description: "Solutions numériques innovantes pour entreprises et particuliers à Madagascar.",
    type: "website",
    locale: "fr_MG",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
