import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host?.includes("localhost") ? "http" : "https");
  const baseUrl = new URL(`${protocol}://${host ?? "tenderio-hero-lab.ai-dar.chatgpt.site"}`);
  const socialImage = new URL("/og-garant-siti.png", baseUrl).toString();

  return {
    metadataBase: baseUrl,
    title: "Банковские гарантии для тендеров и закупок | ГАРАНТ СИТИ",
    description:
      "Подбор банка и сопровождение банковской гарантии по 44-ФЗ, 223-ФЗ и 615-ПП до выдачи.",
    alternates: { canonical: "/" },
    openGraph: {
      title: "Банковские гарантии для тендеров и закупок",
      description:
        "Подберём банк, проверим требования закупки и сопроводим оформление гарантии до выдачи.",
      url: "/",
      siteName: "ГАРАНТ СИТИ",
      images: [
        {
          url: socialImage,
          width: 1731,
          height: 909,
          alt: "ГАРАНТ СИТИ — банковские гарантии для тендеров и закупок",
        },
      ],
      locale: "ru_RU",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Банковские гарантии для тендеров и закупок",
      description: "44-ФЗ, 223-ФЗ и 615-ПП. Сопровождение до выдачи.",
      images: [socialImage],
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071525",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
