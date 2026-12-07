import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jelajah Garut — Jalan Pelan, Nikmati Garut",
  description: "Katalog pilihan wisata alam, pantai, dan rasa lokal di Garut.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
