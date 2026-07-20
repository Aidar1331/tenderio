import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ТЕНДЕРИО — банковские гарантии для бизнеса",
  description:
    "Подбор банковской гарантии под условия закупки или договора: предварительная проверка, сравнение вариантов и сопровождение оформления.",
  openGraph: {
    title: "ТЕНДЕРИО — банковские гарантии для бизнеса",
    description:
      "Понятный процесс оформления банковской гарантии — от параметров сделки до выпуска.",
    locale: "ru_RU",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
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
