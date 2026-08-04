import type { Metadata, Viewport } from "next";
import { Quicksand, Fredoka } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileNav } from "@/components/layout/MobileNav";

const quicksand = Quicksand({ subsets: ["latin"], variable: "--font-sans" });
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Lumi — Tu espacio para estudiar, organizarte y sentirte mejor",
  description: "Productividad universitaria y bienestar personal en un solo lugar.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#8F6AF0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${quicksand.variable} ${fredoka.variable} font-sans`}>
        <AuthProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 pb-20 lg:pb-0">{children}</div>
          </div>
          <MobileNav />
        </AuthProvider>
      </body>
    </html>
  );
}
