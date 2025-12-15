import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import AutoThemeBySun from "@/components/AutoThemeBySun";

export const metadata: Metadata = {
  title: "Elite Furniture — Affordable Furniture, Built to Feel Elite",
  description: "Shop living room, dining, and bedroom furniture with real deals, weekly specials, and financing (only $11 down). Cincinnati, OH.",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="noise">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AutoThemeBySun />
          <div className="min-h-screen flex flex-col">
            <NavBar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
