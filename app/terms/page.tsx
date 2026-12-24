import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms of Service",
    description: "Terms of Service for DHPlix",
};

const sections: { title: string; body: React.ReactNode }[] = [
    {
        title: "1. About DHPlix",
        body: (
            <>
                <p>
                    DHPlix is an online platform that allows users to discover movies and TV series
                    and access video playback through third-party services.
                </p>
                <p>
                    We use external APIs and third-party sources to retrieve movie information,
                    images, metadata, and video playback sources. DHPlix does not own, produce, or
                    claim ownership of any movies, TV series, images, or other third-party content
                    displayed or accessed through our website.
                </p>
            </>
        ),
    },
    {
        title: "2. Third-Party Content",
        body: (
            <>
                <p>
                    All movies, TV series, posters, images, descriptions, and video content available
                    through DHPlix belong to their respective owners and copyright holders.
                </p>
                <p>
                    DHPlix does not host or store video content on its own servers. Video playback is
                    provided through external third-party sources.
                </p>
                <p>
                    We are not affiliated with, endorsed by, or officially connected to the studios,
                    production companies, or copyright owners of the content displayed on this
                    website.
                </p>
            </>
        ),
    },
    {
        title: "3. User Privacy and Accounts",
        body: (
            <>
                <p>
                    DHPlix does not require users to create an account, register, or log in to browse
                    or watch movies and TV series.
                </p>
                <p>We do not ask users to provide personal information to access our services.</p>
                <p>
                    However, third-party services, hosting providers, or infrastructure providers
                    may independently collect technical information, such as IP addresses, browser
                    information, or usage data, according to their own privacy policies.
                </p>
            </>
        ),
    },
    {
        title: "4. Third-Party Services",
        body: (
            <>
                <p>
                    DHPlix relies on external APIs and third-party services to provide certain
                    features and content.
                </p>
                <p>
                    We do not control these external services and cannot guarantee their
                    availability, accuracy, reliability, or continued operation.
                </p>
                <p>
                    Any issues related to third-party content or services are subject to the
                    respective provider&apos;s terms and policies.
                </p>
            </>
        ),
    },
    {
        title: "5. Copyright and Intellectual Property",
        body: (
            <>
                <p>
                    All trademarks, logos, movie titles, TV-series titles, and copyrighted materials
                    belong to their respective owners.
                </p>
                <p>DHPlix does not claim ownership of any third-party intellectual property.</p>
                <p>
                    If you are a copyright owner or authorized representative and believe that
                    content accessible through DHPlix infringes your rights, please contact us so we
                    can review your concern and take appropriate action where applicable.
                </p>
            </>
        ),
    },
    {
        title: "6. Disclaimer and Limitation of Liability",
        body: (
            <>
                <p>
                    DHPlix is provided on an &quot;as is&quot; and &quot;as available&quot; basis
                    without warranties of any kind.
                </p>
                <p>
                    We do not guarantee that all content will always be available, accurate, or
                    accessible.
                </p>
                <p>
                    To the extent permitted by applicable law, DHPlix shall not be held responsible
                    for any damages, losses, or issues arising from the use of third-party services
                    or content accessed through our website.
                </p>
            </>
        ),
    },
    {
        title: "7. Changes to These Terms",
        body: (
            <>
                <p>
                    We reserve the right to update or modify these Terms of Service at any time. Any
                    changes will become effective when published on this page.
                </p>
                <p>
                    Your continued use of DHPlix after changes are published means you accept the
                    updated terms.
                </p>
            </>
        ),
    },
    {
        title: "8. Contact Us",
        body: (
            <p>
                If you have any questions, concerns, or copyright-related requests regarding these
                Terms of Service, please contact us through our website.
            </p>
        ),
    },
];

export default function TermsPage() {
    return (
        <div className="relative flex flex-col">
            <section className="px-4 lg:px-10 xl:px-20 pt-30 pb-7 bg-black">
                <div className="flex flex-col justify-end h-full">
                    <h1 className="text-[clamp(2rem,7vw,7rem)] font-semibold font-plus-jakarta-sans text-white">Terms of Service</h1>
                    <p className="mt-2 text-sm text-slate-400">Last Updated: December 23, 2026</p>
                </div>
            </section>
            <main className="px-4 lg:px-10 xl:px-20 py-10 lg:py-14">
                <article className="max-w-3xl">
                    <p className="mt-6">
                        Welcome to DHPlix. By accessing and using our website, you agree to the following
                        Terms of Service. Please read them carefully.
                    </p>
                    {sections.map((section) => (
                        <section key={section.title} className="mt-10">
                            <h2 className="text-xl font-semibold">{section.title}</h2>
                            <div className="mt-3 space-y-3 text-muted-foreground leading-relaxed">
                                {section.body}
                            </div>
                        </section>
                    ))}
                    <p className="mt-10">Thank you for using DHPlix.</p>
                </article>
            </main>

        </div>
    );
}
