import type { Metadata } from "next";
import { Inter, Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FloatingCTA from "@/components/ui/floating-cta";
import { ThemeProvider } from "@/components/theme-provider";
import { JsonLd } from "@/components/json-ld";
import { organizationSchema, localBusinessSchema } from "@/lib/schema";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.swastikmetalindustries.com"),
  title: {
    default: "Swastik Metal Industries | Premium Metal Stockists & Suppliers in Coimbatore",
    template: "%s | Swastik Metal Industries",
  },
  description:
    "Leading stockists and suppliers of stainless steel, carbon steel, alloy steel, and non-ferrous metals. ISO 9001:2015 certified. Serving industries across India since 2017.",
  keywords: [
    "metal stockist India",
    "stainless steel supplier",
    "carbon steel supplier",
    "alloy steel",
    "non-ferrous metals",
    "Swastik Metal Industries",
    "Coimbatore metal supplier",
    "SS pipes manufacturer",
    "stainless steel flanges",
    "industrial fittings supplier",
    "metal stockist Coimbatore",
    "stainless steel pipes",
    "carbon steel pipes",
    "alloy steel pipes",
    "industrial valves",
  ],
  alternates: {
    canonical: "https://www.swastikmetalindustries.com",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Swastik Metal Industries",
    title: "Swastik Metal Industries | Premium Metal Stockists & Suppliers",
    description:
      "Leading stockists and suppliers of stainless steel, carbon steel, alloy steel, and non-ferrous metals. ISO 9001:2015 certified.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swastik Metal Industries | Premium Metal Stockists & Suppliers",
    description:
      "Leading stockists and suppliers of stainless steel, carbon steel, alloy steel, and non-ferrous metals.",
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
      className={`scroll-smooth ${inter.variable} ${outfit.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={localBusinessSchema()} />
      </head>
      <body className="antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
          <Footer />
          <FloatingCTA />
        </ThemeProvider>
      </body>
    </html>
  );
}
