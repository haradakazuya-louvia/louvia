import type { Metadata } from "next";
import { Noto_Sans_JP, Zen_Kaku_Gothic_New, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

// 見出し用の幾何学的な日本語ゴシック（設計図の製図文字のイメージ）
const zenKaku = Zen_Kaku_Gothic_New({
  variable: "--font-zen-kaku",
  subsets: ["latin"],
  weight: ["500", "700", "900"],
});

// 図番・寸法・注記に使う等幅（製図の注記書きのイメージ）
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Louvia（ルーヴィア）| システム開発・SES・Webサイト制作｜代表 原田和弥",
    template: "%s | Louvia",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Louvia",
    "ルーヴィア",
    "原田和弥",
    "システム開発",
    "SES",
    "Webサイト制作",
    "福岡",
    "筑紫野市",
  ],
  authors: [{ name: "原田 和弥", url: `${SITE_URL}/about` }],
  creator: "原田 和弥",
  publisher: "Louvia",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Louvia（ルーヴィア）| システム開発・SES・Webサイト制作",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Louvia（ルーヴィア）| システム開発・SES・Webサイト制作",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  // Google Search Console の所有権確認コード（環境変数に設定すると出力される）
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: "Louvia株式会社",
      alternateName: "ルーヴィア",
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      founder: { "@id": `${SITE_URL}/#founder` },
      address: {
        "@type": "PostalAddress",
        addressRegion: "福岡県",
        addressLocality: "筑紫野市",
        addressCountry: "JP",
      },
      knowsAbout: ["システム開発", "SES・技術支援", "Webサイト制作"],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: "原田 和弥",
      alternateName: ["原田和弥", "Kazuya Harada"],
      jobTitle: "代表取締役",
      url: `${SITE_URL}/about`,
      worksFor: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "ja",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSansJP.variable} ${zenKaku.variable} ${plexMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-sans antialiased">
        <JsonLd data={structuredData} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
