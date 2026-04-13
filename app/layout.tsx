import type { Metadata } from "next";
import { Noto_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const notoSerif = Noto_Serif({ 
  subsets: ["latin"],
  variable: '--font-noto-serif',
  weight: ['400', '700', '900']
});

const manrope = Manrope({ 
  subsets: ["latin"],
  variable: '--font-manrope',
  weight: ['300', '400', '500', '600', '700', '800']
});

export const metadata: Metadata = {
  title: "DAP.Pro | Digital Asset Protection",
  description: "Next-gen sports media fingerprinting and rights enforcement platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${notoSerif.variable} ${manrope.variable} dark`}>
      <body className="min-h-full flex flex-col font-body bg-primary-900 text-white selection:bg-accent-primary/30">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
