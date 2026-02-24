import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FEAI Platform",
  description: "Faith Artificial Intelligence"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
