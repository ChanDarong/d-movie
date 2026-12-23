"use client";

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export default function SearchForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [value, setValue] = useState(searchParams.get("query") ?? "");
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const inputRef = useRef<HTMLInputElement>(null);
    const pathname = usePathname();
    const lastPushedRef = useRef<string | null>(null);

    useEffect(() => {
        // A tiny timeout ensures Next.js finishes its client-side transition
        // and doesn't immediately steal focus back to the <Link> or page wrapper
        const timer = setTimeout(() => {
            inputRef.current?.focus();
        }, 10);

        return () => clearTimeout(timer);
    }, [pathname]);

    useEffect(() => {
        const urlQuery = searchParams.get("query") ?? "";
        if (urlQuery === (lastPushedRef.current ?? "")) return;
        setValue(urlQuery);
        clearTimeout(timerRef.current! ?? undefined);

    }, [searchParams]);

    useEffect(() => () => clearTimeout(timerRef.current! ?? undefined), []);

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        const v = e.target.value;
        setValue(v);
        clearTimeout(timerRef.current! ?? undefined);
        timerRef.current = setTimeout(() => {
            lastPushedRef.current = v;
            router.replace(v ? `/search?query=${encodeURIComponent(v)}` : "/search", { scroll: false });
        }, 300);
    };

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Flush the debounced query so the keyboard "search" key never races the 300ms timer,
        // then blur so the mobile keyboard actually closes.
        clearTimeout(timerRef.current! ?? undefined);
        lastPushedRef.current = value;
        router.replace(value ? `/search?query=${encodeURIComponent(value)}` : "/search", { scroll: false });
        inputRef.current?.blur();
    };

    return (
        <form onSubmit={onSubmit} className="flex justify-center">
            <input
                type="search"
                value={value} 
                onChange={onChange}
                ref={inputRef}
                placeholder="Search for movies title or genre"
                className="w-[clamp(200px,100%,700px)] px-4 py-2 rounded-md bg-neutral-800 text-white placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:text-black [&::-webkit-search-cancel-button]:appearance-none"
            />
        </form>
    )
}