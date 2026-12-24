"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";

export default function SeeAllLink({ href }: { href: string }) {
    return (
        <Link href={href} className="flex flex-col gap-4">
            <div className="relative group overflow-hidden h-full w-full flex flex-col gap-2 justify-center">
            <div className="relative flex items-center justify-center rounded-full border border-black/10 group-hover:border-black transition-all duration-300 w-16 h-16">
                <Icon icon="bi:arrow-right" className="group-hover:translate-x-2 transition-all duration-300" />
            </div>
            <div>
                <span>View all</span>
            </div>
            </div>
        </Link>
    )
}