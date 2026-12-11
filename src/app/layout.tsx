import type { Metadata } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Spline_Sans_Mono,
} from "next/font/google";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const splineSansMono = Spline_Sans_Mono({
  variable: "--font-spline-sans-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.v3futureacademy.com"),
  title: "V3 Future Academy — 1-to-1 Online Tutoring | Vision · Values · Victory",
  description:
    "Personalised 1-to-1 live online mentoring for Grades 1–12 across CBSE, ICSE, IGCSE & State Boards, V3 Bloom Online KG School, and V3 Noor Quran Classes. Book a complimentary 30-minute demo.",
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    url: "https://www.v3futureacademy.com/",
    siteName: "V3 Future Academy",
    title: "V3 Future Academy — Personalized 1-to-1 Online Learning (KG–12th)",
    description:
      "1-to-1 live tuition (KG–12th), V3 Bloom Online KG School, and V3 Noor Quran Classes. Book a free 30-minute diagnostic demo today!",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "V3 Future Academy — Vision · Values · Victory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "V3 Future Academy — Personalized 1-to-1 Online Learning",
    description:
      "1-to-1 live tuition (KG–12th), V3 Bloom Online KG School, and V3 Noor Quran Classes.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} ${splineSansMono.variable} scroll-smooth`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col overflow-x-hidden">
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
