import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/data";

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

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});

const title = `${profile.name} — ${profile.role}`;
const description =
  "iOS Developer with 8+ years building native Swift, SwiftUI and Objective-C apps for retail, fintech, education and mobility — including Carrefour, eFAWATEERcom and Classera.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mohammadyasin.dev"),
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description,
  keywords: [
    "iOS Developer",
    "Swift",
    "SwiftUI",
    "Objective-C",
    "Mobile Developer",
    "Amman",
    "Jordan",
    "Mohammad Yasin",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title,
    description,
    siteName: profile.name,
    images: [{ url: profile.avatar, width: 640, height: 640, alt: profile.name }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [profile.avatar],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  telephone: profile.phoneHref,
  image: profile.avatar,
  address: { "@type": "PostalAddress", addressLocality: "Amman", addressCountry: "JO" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Al-Balqa Applied University" },
  knowsAbout: ["Swift", "SwiftUI", "Objective-C", "iOS Development", "Combine", "RxSwift"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} antialiased`}
      >
        <div className="u-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
