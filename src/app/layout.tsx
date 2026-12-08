import type { Metadata } from "next";
import { Crimson_Pro, Merriweather_Sans, Spline_Sans_Mono } from "next/font/google";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  variable: "--font-crimson-pro",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const merriweatherSans = Merriweather_Sans({
  variable: "--font-merriweather-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const splineSansMono = Spline_Sans_Mono({
  variable: "--font-spline-sans-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "V3 Future Academy — 1-to-1 Online Tutoring | Vision · Values · Victory",
  description:
    "Personalised 1-to-1 live online mentoring for Grades 1–12 across CBSE, ICSE, IGCSE & State Boards. Book a complimentary 30-minute diagnostic demo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${crimsonPro.variable} ${merriweatherSans.variable} ${splineSansMono.variable} scroll-smooth`}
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
