import type { Metadata } from "next";
import "./globals.css";
import "./styles/home.css";
import "./styles/lower-home.css";

export const metadata: Metadata = {
  title: "ThéPa Cinémas : films, séances et billets",
  description: "Retrouvez tous les films et séances dans les cinémas ThéPa.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
