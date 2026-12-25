
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nadhin | Portofolio Pribadi",
  description:
    "Portofolio pribadi mahasiswa Teknologi Informasi yang tertarik pada pengembangan web dan solusi digital kreatif.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
