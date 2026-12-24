import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { Icon } from "@iconify/react";
import { getTrendingMovies } from "@/lib/movie";
import { mediaPath } from "@/lib/seo";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="bg-black text-white flex flex-col items-center justify-center text-center px-4 min-h-[calc(100vh-14rem)]">
      <div className="flex flex-col items-center gap-4 py-30">
        <Icon icon="lucide:clapperboard" className="w-16 h-16 text-muted-foreground" aria-hidden />
        <p className="font-plus-jakarta-sans text-stroke-2 text-stroke-color-white text-[clamp(6rem,20vw,16rem)] font-extrabold leading-none">
          404
        </p>
        <h1 className="text-[clamp(1.5rem,4vw,2.5rem)] font-semibold font-plus-jakarta-sans">
          You seem to be lost in my cinema
        </h1>
        <p className="text-lg max-w-md">
          Hehe, Don't worry, I've got you covered. You might interest in a movie I picked for you.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
          <Suspense fallback={<GoButton href="/" />}>
            <RandomGoButton />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

function GoButton({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="rounded-lg bg-white text-black px-6 py-3 font-medium hover:bg-white/80 transition-colors"
    >
      Let&apos;s Go!
    </Link>
  );
}

async function RandomGoButton() {
  // Reroll per request — without this the random pick freezes into the prerender
  await connection();
  const movies = await getTrendingMovies();
  const random = movies.length ? movies[Math.floor(Math.random() * movies.length)] : null;
  return <GoButton href={random ? mediaPath("movie", random) : "/"} />;
}
