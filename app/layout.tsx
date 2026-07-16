import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import "@/src/styles/bootstrap.min.css";
import "@/src/styles/common.css";
import "@/src/styles/main.css";
import "@/src/styles/responsive.css";

import { QueryProvider } from "@/src/components/providers/QueryProvider";
import { AuthHydrate } from "@/app/AuthHydrate";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Feed Management",
  description: "Social feed management application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <QueryProvider>
          {children}
          <AuthHydrate />
        </QueryProvider>
      </body>
    </html>
  );
}
