export default function TheArtisans() {
    const artisans = [
        {
            id: 1,
            name: "Alistair Vance",
            role: "General Manager",
            quote: "Anticipating a need before it is spoken—that is the true essence of luxury.",
            offset: "md:mt-0"
        },
        {
            id: 2,
            name: "Elena Rostova",
            role: "Executive Chef",
            quote: "We don't just serve food; we serve the story of the coastal soil and the morning tide.",
            offset: "md:mt-16" // Staggers the middle portrait down
        },
        {
            id: 3,
            name: "Marcus Thorne",
            role: "Lead Architect",
            quote: "The building is merely a frame. The landscape is the masterpiece.",
            offset: "md:mt-0"
        }
    ];

    return (
        <section className="relative w-full bg-stone-950 py-32 md:py-48 px-6 border-t border-stone-900">
            <div className="max-w-7xl mx-auto flex flex-col gap-24">

                {/* Section Header */}
                <div className="flex flex-col items-center text-center gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-[1px] bg-amber-600/50"></div>
                        <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-700 dark:text-amber-500">
                            The Visionaries
                        </p>
                        <div className="w-8 h-[1px] bg-amber-600/50"></div>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-100 tracking-tight max-w-2xl leading-[1.1]">
                        The Masters Behind <br />
                        <span className="italic text-stone-400">The Experience.</span>
                    </h2>
                </div>

                {/* The Portrait Gallery */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
                    {artisans.map((person) => (
                        <div key={person.id} className={`flex flex-col gap-6 group cursor-pointer ${person.offset}`}>

                            {/* Portrait Container */}
                            <div className="relative w-full aspect-[3/4] bg-stone-900 overflow-hidden">
                                {/* Replace with <Image src="..." fill className="object-cover" /> */}
                                <div className="absolute inset-0 bg-stone-800 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[2s] ease-out"></div>

                                {/* Amber Glow Overlay on Hover */}
                                <div className="absolute inset-0 bg-amber-900/0 group-hover:bg-amber-900/20 mix-blend-overlay transition-colors duration-[1.5s]"></div>

                                {/* Subtle inner frame */}
                                <div className="absolute inset-3 border border-stone-50/10 z-10 pointer-events-none"></div>
                            </div>

                            {/* Personnel Details */}
                            <div className="flex flex-col gap-3 text-center px-4">
                                <h3 className="text-2xl font-serif text-stone-100 group-hover:text-amber-500 transition-colors duration-500">
                                    {person.name}
                                </h3>
                                <p className="text-[10px] font-sans font-semibold tracking-[0.3em] uppercase text-stone-500">
                                    {person.role}
                                </p>

                                {/* Hidden Quote that reveals on hover (Desktop only) or shows normally on mobile */}
                                <div className="mt-4 md:opacity-0 md:-translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 delay-100">
                                    <p className="text-sm font-light text-stone-400 italic leading-relaxed">
                                        "{person.quote}"
                                    </p>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}