"use client";

import { useEffect } from "react";
import { Vibrant } from "node-vibrant/browser";

// ponytail: client-side extraction, one image per page; precompute palettes
// at build time (sharp + node-vibrant/node into data/*.json) when backdrops
// vary per movie or bundle size matters.
// Extracts the dominant dark color from an image and publishes it as the
// --tint CSS variable on <html>, so static CSS can tint itself to match.
export default function DynamicTint({ src, fallback = "#431407" }: { src: string; fallback?: string }) {
    useEffect(() => {
        if (!src) return;
        const root = document.documentElement;
        let cancelled = false;
        Vibrant.from(src)
            .getPalette()
            .then((palette) => {
                if (cancelled) return;
                const swatch = palette.DarkVibrant ?? palette.Vibrant ?? palette.DarkMuted ?? palette.Muted;
                if (swatch) {
                    // Darken toward black so the wash stays deep like Plex's.
                    const [r, g, b] = swatch.rgb.map((v) => Math.round(v * 0.45));
                    root.style.setProperty("--tint", `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`);
                }
            })
            .catch((err) => {
                // CORS/load failure: keep the fallback tint.
                console.warn("dynamic-tint: palette extraction failed for", src, err);
                root.style.setProperty("--tint", fallback);
            });
        return () => {
            cancelled = true;
        };
    }, [src, fallback]);

    return null;
}
