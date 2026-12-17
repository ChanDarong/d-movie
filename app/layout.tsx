import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./styles/globals.css";
import Header from "../components/layouts/header";
import Footer from "../components/layouts/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "D-Movie",
  description: "An online free movie and tv show website you can watch on your labtop, ipad, phone and many more devices",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* ColorZilla injects cz-shortcut-listen into <body> before React hydrates. */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Header className="z-10" />
        {children}
        <Footer />
      </body>
    </html>
  );
}
