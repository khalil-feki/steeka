import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import MobileNav from "@/app/components/MobileNav";
import Toast from "@/app/components/Toast";
import RevealWatcher from "@/app/components/RevealWatcher";
import { getCurrentUser } from "@/lib/session";
import { ThemeProvider } from "@/app/components/ThemeProvider";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const bodyFont = Montserrat({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "steeka | Creative Intelligence Agency",
  description:
    "Creative intelligence agency merging sharp analytical strategy with visionary design to craft the future of iconic fashion brands.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false}>
          <Header initialUser={user} />
          <RevealWatcher />
          <main>{children}</main>
          <Footer />
          <MobileNav />
          <Toast />
        </ThemeProvider>
        <Script type="module" src="https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.esm.js" />
        <Script noModule src="https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.js" />
      </body>
    </html>
  );
}
