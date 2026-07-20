import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Решение по банковской гарантии до подачи документов | ТЕНДЕРИО",
  description:
    "Предварительная проверка по ИНН, подбор банка и сопровождение банковской гарантии до выдачи.",
  openGraph: {
    title: "Решение и расчёт до подачи документов",
    description:
      "Проверим задачу по ИНН, подберём банк и сопроводим оформление гарантии до выдачи.",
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
