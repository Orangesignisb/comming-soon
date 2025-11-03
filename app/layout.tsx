import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/context/ThemeContext";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "Orange Sign - Premium Printing and Signage Studio | Islamabad",
    template: "%s | Orange Sign",
  },
  description:
    "Orange Sign is a premium printing and signage studio in Islamabad — offset printing, T-shirt & cup printing, stamps, pens, keychains, office stationery, 3D sign boards and gift items.",
  keywords: [
    "printing Islamabad",
    "signage Islamabad",
    "offset printing",
    "t-shirt printing",
    "cup printing",
    "3D sign board",
    "office stationary",
    "gift items",
    "Orange Sign"
  ],
  openGraph: {
    title: "Orange Sign - Premium Printing & Signage Studio | Islamabad",
    description:
      "Offset printing, T-shirt & cup printing, stamps, pens, keychains, office stationery, 3D signboards and gift items — delivered with quality.",
    url: "https://orangesignisb.com",
    siteName: "Orange Sign",
    images: [
      {
        url: "https://orangesignisb.com/og-image.jpg", // create a good OG image here
        width: 1200,
        height: 630,
        alt: "Orange Sign - Premium printing and signage",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    // you can add policies for Googlebot, etc.
  },
  alternates: {
    canonical: "https://orangesignisb.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.className} antialiased`}>
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
