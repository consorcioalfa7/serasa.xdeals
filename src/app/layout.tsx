import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://serasa.xdeals.online"),
  title: "Serasa XDeals | Soluções para sua Vida Financeira",
  description: "Soluções Serasa - Parceiro Oficial XDeals Brasil. Aumente seu Score, Limpe seu Nome, Compre sua Dívida. Serviços financeiros seguros e confiáveis.",
  keywords: ["Serasa", "Score", "Limpa Nome", "Dívidas", "Crédito", "CPF", "Finanças", "XDeals", "Brasil"],
  authors: [{ name: "XDeals Brasil" }],
  icons: {
    icon: "/serasa-logo.png",
    apple: "/serasa-logo.png",
  },
  openGraph: {
    title: "Serasa XDeals | Soluções para sua Vida Financeira",
    description: "Aumente seu Score, Limpe seu Nome, Compre sua Dívida. Parceiro Oficial Serasa Experian.",
    url: "https://serasa.xdeals.online",
    siteName: "Serasa XDeals",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/serasa-logo.png",
        width: 1200,
        height: 630,
        alt: "Serasa XDeals - Soluções Financeiras",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Serasa XDeals | Soluções para sua Vida Financeira",
    description: "Aumente seu Score, Limpe seu Nome, Compre sua Dívida.",
    images: ["/serasa-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code",
  },
  alternates: {
    canonical: "https://serasa.xdeals.online",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#4F46E5" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
