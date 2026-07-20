import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ТЕНДЕРИО — три HERO-концепции",
  description:
    "Три варианта первого экрана для сервиса банковских гарантий: продуктовый, брендовый и экспертный.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
