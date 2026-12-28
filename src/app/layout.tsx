import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { MobileBottomNav, SiteFooter, SiteHeader } from "@/components/site-header";
import { StoreProvider } from "@/components/store-provider";

const arabicSans = IBM_Plex_Sans_Arabic({
  variable: "--font-geist-sans",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "سوقنا | البقالة الطازجة لباب بيتك",
  description: "تسوّق احتياجاتك اليومية من سوقنا مع توصيل سريع ومنتجات طازجة.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" data-scroll-behavior="smooth" className={`${arabicSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <StoreProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <MobileBottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
