import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Space_Grotesk } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { PORTFOLIO } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PORTFOLIO.personal.name} — ${PORTFOLIO.personal.title}`,
    template: `%s | ${PORTFOLIO.personal.name}`,
  },
  description:
    "Personal portfolio of Vaishnavu P., a Software Developer in Kochi with 5+ years of experience building scalable enterprise web applications, micro frontend architectures, and exploring AI Engineering & Forward Deployed Engineering.",
  keywords: [
    "Vaishnavu P",
    "Software Developer",
    "Frontend Engineer",
    "React.js",
    "Next.js",
    "Angular",
    "TypeScript",
    "Micro Frontend Architecture",
    "Module Federation",
    "GraphQL",
    "Kochi",
    "Kerala",
    "AI Engineering",
    "Forward Deployed Engineering",
  ],
  authors: [{ name: PORTFOLIO.personal.name, url: PORTFOLIO.personal.linkedinUrl }],
  creator: PORTFOLIO.personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: `${PORTFOLIO.personal.name} — Portfolio`,
    title: `${PORTFOLIO.personal.name} — ${PORTFOLIO.personal.title}`,
    description:
      "Frontend-focused Software Developer building scalable enterprise web applications and evolving toward AI Engineering & Forward Deployed Engineering.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO.personal.name} — ${PORTFOLIO.personal.title}`,
    description:
      "5+ years building enterprise web applications, micro frontend architectures, and modern UI systems. Based in Kochi, India.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-accent/30">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
        >
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
