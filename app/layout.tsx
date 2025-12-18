import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quality Cadeiras Plásticas & CIA | Macaé - RJ",
  description:
    "Loja de cadeiras plásticas em Macaé-RJ. Modelos monobloco, bistrô e com braço. Orçamento rápido pelo WhatsApp (22) 99759-3477.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Quality Cadeiras Plásticas & CIA | Macaé - RJ",
    description:
      "Cadeiras plásticas para casa, eventos e comércio. Atendimento em Macaé e região.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
