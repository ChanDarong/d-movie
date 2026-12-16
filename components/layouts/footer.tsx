export default function Footer() {
    return (
        <footer className="bg-red-600 text-white py-6 px-4 md:px-10 lg:px-20">
            <div className="text-[12vw] uppercase font-plus-jakarta-sans font-bold">
                D
                <span className="text-black">,</span>
                Movie
            </div>
            <div className="border-b border-slate-50/30 py-6 text-lg sm:text-2xl">One exceptional film, every night.</div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-6 text-xs">
                <span className="py-2">© 2026 D,Movie</span>
                <div className="flex gap-4 uppercase tracking-widest py-2">
                    <a href="#" className="hover:underline">About</a>
                    <a href="#" className="hover:underline">Terms of service</a>
                </div>
            </div>
        </footer>
    )
}