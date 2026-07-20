import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tenderio-hero-lab.ai-dar.chatgpt.site"),
  title: "Решение по банковской гарантии до подачи документов | ТЕНДЕРИО",
  description:
    "Предварительная проверка по ИНН, подбор банка и сопровождение банковской гарантии до выдачи.",
  openGraph: {
    title: "Решение и расчёт до подачи документов",
    description:
      "Проверим задачу по ИНН, подберём банк и сопроводим оформление гарантии до выдачи.",
    images: [
      {
        url: "/og.png",
        width: 1732,
        height: 909,
        alt: "ТЕНДЕРИО — решение по банковской гарантии до подачи документов",
      },
    ],
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Решение до подачи документов | ТЕНДЕРИО",
    description: "Банковские гарантии для бизнеса.",
    images: ["/og.png"],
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
