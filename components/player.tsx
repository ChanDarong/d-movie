"use client";

import { useEffect, useRef, useState } from "react";

// Next.js keeps visited routes mounted-but-hidden (React <Activity>) for back navigation.
// A plain iframe survives that hidden state and keeps playing audio, so src is set only
// while the route is visible: hiding runs the effect cleanup, which blanks the iframe.
export default function Player({ sources, title }: { sources: string[]; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [active, setActive] = useState(0);
  const srcKey = sources.join("|");

  useEffect(() => {
    const iframe = ref.current;
    if (!iframe) return;
    if (sources[active]) iframe.src = sources[active];
    return () => {
      iframe.src = "about:blank";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srcKey, active]);

  return (
    <div className="flex flex-col h-full w-full">
      {sources.length > 1 && (
        <div className="flex gap-1.5 mb-2 shrink-0">
          {sources.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={i === active
                ? "px-2.5 py-1 text-xs font-semibold rounded bg-white text-black"
                : "px-2.5 py-1 text-xs font-semibold rounded bg-black/70 text-white hover:bg-black"}
            >
              Server {i + 1}
            </button>
          ))}
        </div>
      )}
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
    </div>
  );
}
