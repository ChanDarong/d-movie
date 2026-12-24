"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { Season } from "@/lib/movie";

// Next.js keeps visited routes mounted-but-hidden (React <Activity>) for back navigation.
// A plain iframe survives that hidden state and keeps playing audio, so src is set only
// while the route is visible: hiding runs the effect cleanup, which blanks the iframe.

// localStorage is client-only: during SSR/hydration use the server snapshot (""), then
// React re-renders with the client snapshot. Hydration markup stays identical, no error.
const subscribeNoop = () => () => {};

export default function Player({
  sources,
  title,
  tv,
}: {
  sources?: string[];
  title: string;
  tv?: { id: number; seasons: Season[] };
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const lastWatchedRaw = useSyncExternalStore(
    subscribeNoop,
    () => (tv?.id ? localStorage.getItem(`last-watched-${tv.id}`) : null) ?? "",
    () => "",
  );
  const saved = useMemo(() => {
    if (!lastWatchedRaw) return null;
    try {
      return JSON.parse(lastWatchedRaw) as { season: number; episode: number };
    } catch {
      return null;
    }
  }, [lastWatchedRaw]);

  // User's latest click wins over the restored value
  const [picked, setPicked] = useState<{ season: number; episode: number } | null>(null);
  const season = picked?.season ?? saved?.season ?? tv?.seasons[0]?.number ?? 1;
  const episode = picked?.episode ?? saved?.episode ?? 1;
  const [active, setActive] = useState(0);

  // ponytail: episode numbers only — titles need a per-season fetch (API route)
  const activeSources = tv
    ? [
        `https://0123movie.space/pl/${tv.id}/${season}/${episode}/`,
        `https://vidlink.pro/tv/${tv.id}/${season}/${episode}?autoplay=false`,
      ]
    : sources ?? [];

  const srcKey = activeSources.join("|");

  useEffect(() => {
    const iframe = ref.current;
    if (!iframe) return;
    if (activeSources[active]) iframe.src = activeSources[active];
    return () => {
      iframe.src = "about:blank";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srcKey, active]);

  const episodeClick = (s: number, e: number) => {
    setPicked({ season: s, episode: e });
    // Save to localStorage so the next visit to this page can restore the last watched episode.
    try {
      localStorage.setItem(`last-watched-${tv?.id}`, JSON.stringify({ season: s, episode: e }));
    } catch {}
  }

  return (
    <div className="flex flex-col w-full">
      <div className="h-[400px] sm:h-[500px] md:h-[600px] lg:h-[600px] xl:h-[800px] flex flex-col">
        <div className="flex-1 min-h-0 relative">
          <iframe
            ref={ref}
            id="iframe-player"
            className="absolute inset-0 w-full h-full"
            scrolling="no"
            frameBorder={0}
            allowFullScreen
            title={title}
          />
        </div>

        <div className="mt-5 text-white bg-black/40 rounded-lg p-4 flex flex-col gap-1">
          <h3 className="font-bold text-white my-3 text-center">If curret server is not working, try another</h3>
            {activeSources.length > 1 && (
              <div className="flex justify-center gap-1.5 mb-5 shrink-0">
                {activeSources.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={i === active
                      ? "cursor-pointer px-2.5 py-1 font-semibold bg-white text-black"
                      : "cursor-pointer px-2.5 py-1 font-semibold bg-white/10 text-white hover:bg-black"}
                  >
                    Server {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      {tv && tv.seasons.length > 0 && (
        <div key={saved?.season ?? "default"} className="mt-5 text-white bg-black/40 rounded-lg p-4 flex flex-col gap-1">
          {tv.seasons.map((s) => (
            <Collapsible key={s.number} defaultOpen={s.number === (saved?.season ?? tv.seasons[0]?.number)} className="border-b border-white/10 last:border-b-0">
              <CollapsibleTrigger className="text-lg font-bold py-2 hover:text-neutral-300 w-full text-left cursor-pointer">
                {s.name} ({s.episodeCount} episodes)
              </CollapsibleTrigger>
              <CollapsibleContent>
                <ul className="p-4 flex flex-row flex-wrap gap-2 text-sm">
                  {(s.episodes.length > 0
                    ? s.episodes
                    : Array.from({ length: s.episodeCount }, (_, i) => ({ number: i + 1, name: "" }))
                  ).map((ep) => (
                    <li key={ep.number}>
                      <button
                        onClick={() => episodeClick(s.number, ep.number)}
                        className={s.number === season && ep.number === episode
                          ? "cursor-pointer px-2.5 py-1 rounded bg-white text-black text-left"
                          : "cursor-pointer px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-left"}
                      >
                        {ep.name
                          ? <><b>Ep {ep.number} : </b>{ep.name}</>
                          : <b>Ep {ep.number}</b>}
                      </button>
                    </li>
                  ))}
                </ul>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      )}
    </div>
  );
}
