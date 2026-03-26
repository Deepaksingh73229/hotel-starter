export default function HeritageStory() {
    return (
        <section className="relative w-full bg-stone-950 py-32 md:py-48 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col gap-32 md:gap-48">

                {/* Chapter 1: The Land (Image Left, Text Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">

                    {/* Editorial Image Container */}
                    <div className="relative w-full aspect-[4/5] lg:aspect-[3/4] bg-stone-900 group overflow-hidden">
                        {/* Replace with <Image src="..." fill className="object-cover" /> */}
                        <div className="absolute inset-0 bg-stone-800 group-hover:scale-105 transition-transform duration-[2s] ease-out"></div>

                        {/* Subtle decorative frame */}
                        <div className="absolute inset-4 border border-stone-700/50 z-10 pointer-events-none"></div>
                    </div>

                    {/* Narrative Text */}
                    <div className="flex flex-col gap-8 lg:pr-12">
                        <div className="flex flex-col gap-4">
                            <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-600">
                                Chapter I
                            </p>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-100 tracking-tight leading-[1.1]">
                                A Vow to the <span className="italic text-stone-400">Untouched Coast.</span>
                            </h2>
                        </div>

                        <div className="flex flex-col gap-6 text-stone-400 font-light text-lg leading-relaxed">
                            <p>
                                Long before the first stone was laid, this stretch of coastline was a fiercely guarded secret—a place where ancient groves met the relentless rhythm of the tide.
                            </p>
                            <p>
                                When the founders first walked these cliffs in the early dawn, they made a silent vow: the architecture must not conquer the land, but rather, bow to it. The Golden Sunrise was born from this singular principle of reverence.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Chapter 2: The Architecture (Text Left, Image Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">

                    {/* Narrative Text - Reversed on Desktop */}
                    <div className="flex flex-col gap-8 lg:pl-12 lg:order-1 order-2">
                        <div className="flex flex-col gap-4">
                            <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-600">
                                Chapter II
                            </p>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-100 tracking-tight leading-[1.1]">
                                Sculpted by <span className="italic text-stone-400">Shadow & Light.</span>
                            </h2>
                        </div>

                        <div className="flex flex-col gap-6 text-stone-400 font-light text-lg leading-relaxed">
                            <p>
                                We spent three years sourcing materials that belonged to the earth. The golden sandstone that lines our corridors was quarried just fifty miles away, chosen specifically for how it absorbs the morning light.
                            </p>
                            <p>
                                Every suite is positioned to capture the cross-breezes of the ocean, eliminating the boundary between the sanctuary of the indoors and the wild beauty of the horizon. It is a space designed to let you breathe.
                            </p>
                        </div>
                    </div>

                    {/* Editorial Image Container - Reversed on Desktop */}
                    <div className="relative w-full aspect-[4/5] lg:aspect-[3/4] bg-stone-900 group overflow-hidden lg:order-2 order-1">
                        {/* Replace with <Image src="..." fill className="object-cover" /> */}
                        <div className="absolute inset-0 bg-stone-800 group-hover:scale-105 transition-transform duration-[2s] ease-out"></div>

                        {/* Subtle decorative frame */}
                        <div className="absolute inset-4 border border-stone-700/50 z-10 pointer-events-none"></div>
                    </div>

                </div>

            </div>
        </section>
    );
}