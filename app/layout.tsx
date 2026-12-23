import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./styles/globals.css";
import Header from "../components/layouts/header";
import Footer from "../components/layouts/footer";
import { Suspense } from "react";
import { getGenres } from "@/lib/movie";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "D,Plex",
  description: "An online free movie and tv show website you can watch on your labtop, ipad, phone and many more devices",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const genres = await getGenres();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* ColorZilla injects cz-shortcut-listen into <body> before React hydrates. */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Suspense fallback={<div className="text-white absolute w-full grid grid-cols-[1fr_auto_1fr] px-6 lg:px-10 xl:px-20 py-4 md:py-7" />}>
          <Header className="z-10" genres={genres} />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}
