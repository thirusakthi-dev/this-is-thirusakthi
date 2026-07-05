import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { content } from "@/data/content";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Background } from "@/components/layout/Background";
import { NeuralField } from "@/components/effects/NeuralField";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { PointerFX } from "@/components/effects/PointerFX";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
// Gamify SYNC/LVL HUD — temporarily hidden (re-enable by uncommenting here + below).
// import { SystemHUD } from "@/components/hud/SystemHUD";
import { BootSequence } from "@/components/hud/BootSequence";
import { Analytics } from "@vercel/analytics/next";

const spaceGrotesk = Space_Grotesk({
  variable: "--ff-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--ff-body",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--ff-mono",
  subsets: ["latin"],
  display: "swap",
});

const { profile, skills } = content;
// TODO: set NEXT_PUBLIC_SITE_URL to your deployed origin for correct OG/canonical URLs.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
const siteName = `${profile.name} — ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s — ${profile.name}`,
  },
  description: profile.bio,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name }],
  creator: profile.name,
  keywords: [
    profile.name,
    profile.title,
    "portfolio",
    "web developer",
    ...skills.map((s) => s.name),
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: `${profile.name} Portfolio`,
    title: siteName,
    description: profile.bio,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: profile.bio,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0c0e",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full snap-y snap-proximity antialiased`}
    >
      <body className="min-h-full flex flex-col font-body">
        <a
          href="#main"
          className="sr-only rounded-lg bg-primary px-4 py-2 font-medium text-primary-contrast outline-none focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:ring-2 focus:ring-ring"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <Background />
          <NeuralField />
          <PointerFX />
          <ScrollProgress />
          {/* <SystemHUD /> — gamify SYNC/LVL HUD temporarily hidden */}
          <NavBar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <BootSequence />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
