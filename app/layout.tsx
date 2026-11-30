import "./globals.css";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import type { Metadata } from "next";
import { PERSONAL_DATA } from "./data/bio";
import { SITE_URL } from "./data/site";

import Navbar from "./ui/Navbar";
import Footer from "./ui/Footer";
import ScrollToTop from "./ui/ScrollToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSONAL_DATA.name,
  alternateName: [
    "Iryadifarhan",
    "iryadifarhan",
    "Iryadi",
    "iryadi",
    "Farhan Iryadi",
  ],
  url: SITE_URL.href,
  sameAs: [
    "https://github.com/iryadifarhan",
    "https://www.linkedin.com/in/iryadifarhan",
  ],
  jobTitle: "Full Stack Developer",
};

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: "iryadifarhan | Farhan Amanullah Iryadi",
  description:
    "Portfolio Website of Farhan Amanullah Iryadi (iryadifarhan).",
  verification: {
    google: "CrKIBZtjEiixsj3eu6ox6PaGc-oKQ9Kx0Mk_IfSA1M8",
  },
  keywords: [
    "iryadifarhan",
    "iryadi",
    "Farhan Iryadi",
    "Farhan Amanullah Iryadi",
    "portfolio",
    "web developer",
    "software engineer",
    "binus"
  ],
  authors: [{ name: "Farhan Amanullah Iryadi" }],
  creator: "Farhan Amanullah Iryadi",
  applicationName: "Farhan Amanullah Iryadi Portfolio Website",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={geistSans.variable}>
        <ThemeProvider attribute="class" enableSystem defaultTheme="system">
          <div className="flex min-h-screen flex-col items-center py-5 font-sans md:p-20 md:py-7">
            <Navbar />
            <main className="w-full max-w-[1024px]">{children}</main>
            <Footer />
          </div>
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
