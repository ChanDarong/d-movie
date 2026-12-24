import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About",
    description: "Learn about DHPlix — a free way to discover and watch movies and TV series",
};

const features = [
    {
        title: "Discover",
        body: "Browse trending movies and TV series, explore by genre, and find detailed information about any title — ratings, release dates, overviews, and more.",
    },
    {
        title: "Search",
        body: "Looking for something specific? Search across movies and TV series to find what you want in seconds.",
    },
    {
        title: "Watch",
        body: "Stream movies and TV series directly in your browser through integrated third-party playback sources.",
    },
    {
        title: "No account needed",
        body: "No sign-up, no login, no personal information required. Open the site and start watching.",
    },
];

export default function AboutPage() {
    return (
        <div className="relative flex flex-col">
            <section className="px-4 lg:px-10 xl:px-20 pt-20 pb-7 bg-black">
                <div className="flex flex-col justify-end h-full">
                    <h1 className="text-[clamp(2rem,7vw,7rem)] font-semibold font-plus-jakarta-sans text-white">About DHPlix</h1>
                </div>
            </section>
            <main className="px-4 lg:px-10 xl:px-20 py-10 lg:py-14">
                <article className="max-w-3xl">
                    <p className="mt-6">
                        DHPlix is a free online platform for discovering and watching movies and TV
                        series. We bring together information, ratings, and playback in one clean,
                        simple interface — so you can spend less time searching and more time
                        watching.
                    </p>

                    <section className="mt-10 grid gap-6 sm:grid-cols-2">
                        {features.map((feature) => (
                            <div key={feature.title}>
                                <h2 className="font-semibold">{feature.title}</h2>
                                <p className="mt-1 text-muted-foreground leading-relaxed">
                                    {feature.body}
                                </p>
                            </div>
                        ))}
                    </section>

                    <section className="mt-10">
                        <h2 className="text-xl font-semibold">How DHPlix Works</h2>
                        <div className="mt-3 space-y-3 text-muted-foreground leading-relaxed">
                            <p>
                                Movie and TV series information on DHPlix — titles, posters, ratings,
                                descriptions — is provided by The Movie Database (TMDB).
                            </p>
                            <p>
                                DHPlix does not host or store any video content on its own servers.
                                Playback is provided through external third-party sources, and all
                                content belongs to its respective owners and copyright holders.
                            </p>
                        </div>
                        <p className="mt-4 text-sm text-muted-foreground">
                            This product uses the TMDB API but is not endorsed or certified by TMDB.
                        </p>
                    </section>

                    <section className="mt-10">
                        <h2 className="text-xl font-semibold">Watch Anywhere</h2>
                        <p className="mt-3 text-muted-foreground leading-relaxed">
                            DHPlix works on your laptop, tablet, and phone — any device with a modern
                            web browser. There is nothing to install.
                        </p>
                    </section>

                    <section className="mt-10">
                        <h2 className="text-xl font-semibold">Get in Touch</h2>
                        <p className="mt-3 text-muted-foreground leading-relaxed">
                            Questions, feedback, or copyright-related requests? Reach out through our
                            website — we read everything.
                        </p>
                    </section>
                </article>
            </main>
        </div>
    );
}
