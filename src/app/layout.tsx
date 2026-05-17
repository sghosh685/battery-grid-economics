import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FeedbackWidget from "@/components/FeedbackWidget";
import AnalyticsProvider from "@/components/AnalyticsProvider";

const inter = Inter({ subsets: ["latin"] });

// Comprehensive SEO metadata (Growth Lead requirement)
export const metadata: Metadata = {
  title: {
    default: "Modern Energy Systems | Battery + Grid Economics",
    template: "%s | Modern Energy Systems",
  },
  description: "Interactive exploration of battery storage and smart grids enabling the clean energy transition. Learn engineering, economics, and policy shaping our renewable future.",
  keywords: ["battery storage", "grid economics", "renewable energy", "LCOE calculator", "energy storage", "solar battery", "grid simulator", "clean energy education", "duck curve", "energy transition"],
  authors: [{ name: "Modern Energy Systems Team" }],
  creator: "Modern Energy Systems",
  publisher: "Modern Energy Systems",

  // Open Graph (Social Sharing - Growth Lead requirement)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://modern-energy-systems.vercel.app",
    siteName: "Modern Energy Systems",
    title: "Battery + Grid Economics | Interactive Learning Platform",
    description: "Understand how battery storage and smart grids enable 100% renewable energy. Interactive simulators, real case studies, and LCOE calculators.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Modern Energy Systems - Battery + Grid Economics",
      },
    ],
  },

  // Twitter Card (Growth Lead requirement)
  twitter: {
    card: "summary_large_image",
    title: "Battery + Grid Economics | Modern Energy Systems",
    description: "Interactive learning platform for battery storage and grid economics. Build your own virtual grid!",
    images: ["/og-image.png"],
  },

  // Technical SEO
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

  // Verification (placeholder for future)
  verification: {
    google: "google-site-verification-placeholder",
  },

  // Canonical
  metadataBase: new URL("https://modern-energy-systems.vercel.app"),
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        {/* Skip Link for Accessibility (UI/UX Designer requirement) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Skip to main content
        </a>

        <AnalyticsProvider>
          <Navigation />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <FeedbackWidget />
        </AnalyticsProvider>
      </body>
    </html>
  );
}

