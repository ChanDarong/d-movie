import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./styles/globals.css";
import Header from "../components/layouts/header";
import Footer from "../components/layouts/footer";
import { Suspense } from "react";
import { getGenres } from "@/lib/movie";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DHPlix — Watch Free Movies & TV Series Online",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Stream free movies and TV series online on DHPlix. No sign-up needed — watch on your laptop, iPad, phone and more.",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    images: [{ url: "/dhplix_collage_16x9.jpg", width: 2000, height: 1125 }],
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: { icon: "/favicon.ico", apple: "/brand/apple-touch-icon.png" },
  manifest: "/brand/site.webmanifest",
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
