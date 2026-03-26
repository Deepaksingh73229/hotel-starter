export default function PressAccolades() {
    // We use stylized text here to represent logos since we don't have the SVGs.
    // In production, you would replace these spans with <Image src="/vogue-logo.svg" /> etc.
    const publications = [
        { id: 1, name: "Condé Nast Traveler", style: "font-serif italic text-xl md:text-2xl" },
        { id: 2, name: "VOGUE", style: "font-sans font-medium tracking-[0.4em] text-lg md:text-xl uppercase" },
        { id: 3, name: "Forbes Travel Guide", style: "font-serif text-lg md:text-xl uppercase tracking-widest" },
        { id: 4, name: "Tatler", style: "font-serif text-2xl md:text-3xl tracking-tight" }
    ];

    return (
        <section className="relative w-full bg-stone-100 dark:bg-stone-900 py-32 md:py-48 px-6 flex flex-col items-center justify-center overflow-hidden">

            <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-16 md:gap-24">

                {/* The Hero Quote */}
                <div className="flex flex-col items-center gap-8">
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-[1px] bg-amber-600/50"></div>
                        <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-700 dark:text-amber-500">
                            The Verdict
                        </p>
                        <div className="w-8 h-[1px] bg-amber-600/50"></div>
                    </div>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-stone-900 dark:text-stone-100 leading-[1.3] md:leading-[1.2] tracking-tight max-w-4xl">
                        "A masterclass in understated luxury. <span className="italic text-stone-500 dark:text-stone-400">The Golden Sunrise</span> redefines what it means to truly escape."
                    </h2>

                    <p className="text-sm font-sans tracking-[0.2em] uppercase text-stone-900 dark:text-stone-100 mt-4 border-b border-stone-300 dark:border-stone-700 pb-2">
                        — The Editorial Board
                    </p>
                </div>

                {/* Press Logos Strip */}
                <div className="w-full pt-16 border-t border-stone-300 dark:border-stone-700">
                    <p className="text-[10px] font-sans tracking-[0.3em] uppercase text-stone-400 dark:text-stone-500 mb-10">
                        Featured In
                    </p>

                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 lg:gap-32">
                        {publications.map((pub) => (
                            <div
                                key={pub.id}
                                className="opacity-40 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
                            >
                                <span className={`${pub.style} text-stone-800 dark:text-stone-200`}>
                                    {pub.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}