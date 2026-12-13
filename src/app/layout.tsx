import "./globals.css";

import ClientComponents from "@/components/ClientComponents";
import Header from "@/views/Header";
import dynamic from "next/dynamic";
import { ibmPlexSans, jetbrainsMono, spaceGrotesk } from "@/assets/fonts";

const Footer = dynamic(() => import("@/views/Footer"), {
  ssr: true,
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08061a",
  colorScheme: "dark",
};

export const metadata = {
  metadataBase: new URL("https://hammadulhasan.com"),
  title: {
    default: "Hammad ul Hasan — Full Stack JavaScript Engineer",
    template: "%s | Hammad ul Hasan",
  },
  description:
    "Full-stack engineer with 8+ years of experience building modern web apps with React, Next.js, NestJS, and TypeScript. Available for remote roles.",
  keywords: [
    "hire full stack developer",
    "React developer",
    "Next.js developer",
    "NestJS developer",
    "Node.js developer",
    "TypeScript engineer",
    "remote full-stack engineer",
    "JavaScript engineer Lahore",
    "SaaS developer",
    "PostgreSQL developer",
  ],
  authors: [{ name: "Hammad ul Hasan" }],
  creator: "Hammad ul Hasan",
  publisher: "Hammad ul Hasan",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      {
        url: "/images/icons/icon.svg",
        type: "image/svg+xml",
      },
      {
        url: "/images/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/images/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/images/icons/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    shortcut: "/images/icons/icon.svg",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Hammad ul Hasan",
  },
  applicationName: "Hammad ul Hasan Portfolio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hammadulhasan.com",
    title: "Hammad ul Hasan — Full Stack JavaScript Engineer",
    description:
      "Full-stack engineer with 8+ years of experience building modern web apps with React, Next.js, NestJS, and TypeScript. Available for remote roles.",
    siteName: "Hammad ul Hasan Portfolio",
    images: [
      {
        url: "/images/seo/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hammad ul Hasan - Full Stack JavaScript Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hammad ul Hasan — Full Stack JavaScript Engineer",
    description:
      "Full-stack engineer with 8+ years of experience building modern web apps with React, Next.js, NestJS, and TypeScript. Available for remote roles.",
    images: ["/images/seo/twitter-image.jpg"],
    creator: "@hammad3912",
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
  alternates: {
    canonical: "https://hammadulhasan.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="dns-prefetch" href="https://vercel.live" />
        <link rel="dns-prefetch" href="https://va.vercel-scripts.com" />
        <link rel="preconnect" href="https://va.vercel-scripts.com" crossOrigin="anonymous" />
      </head>
      <body className={`${ibmPlexSans.className} ${ibmPlexSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <ClientComponents />
      </body>
    </html>
  );
}
