import { IBM_Plex_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";

export const spaceGrotesk = Space_Grotesk({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-space-grotesk",
  fallback: ["system-ui", "arial"],
  adjustFontFallback: true,
});

export const ibmPlexSans = IBM_Plex_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-ibm-plex",
  fallback: ["system-ui", "arial"],
  adjustFontFallback: true,
});

export const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-jetbrains",
  fallback: ["Menlo", "monospace"],
  adjustFontFallback: true,
});
