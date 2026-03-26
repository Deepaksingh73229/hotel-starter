export default function RoomsHero() {
    return (
        <section className="relative h-[70vh] md:h-[80vh] w-full flex flex-col items-center justify-center overflow-hidden bg-stone-950">

            {/* Tranquil Image Placeholder */}
            <div className="absolute inset-0 z-0">
                {/* Utilizing the custom animate-slow-zoom we just added to your globals.css! */}
                <div className="w-full h-full bg-stone-800 animate-slow-zoom">
                    {/* <Image src="/rooms-hero.jpg" alt="A serene suite at dawn" fill className="object-cover opacity-70" /> */}
                </div>
            </div>

            {/* Soft Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-stone-900/30 to-stone-50 z-10 pointer-events-none"></div>

            {/* Main Content */}
            <div className="relative z-20 flex flex-col items-center text-center px-6 gap-6 mt-16">

                {/* Eyebrow */}
                <div className="flex items-center gap-4">
                    <div className="w-10 h-[1px] bg-amber-500/50"></div>
                    <p className="text-amber-500/90 font-sans text-xs md:text-sm tracking-[0.4em] uppercase font-medium">
                        The Collection
                    </p>
                    <div className="w-10 h-[1px] bg-amber-500/50"></div>
                </div>

                {/* The Serene Hook */}
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-stone-50 tracking-tight leading-[1.1] drop-shadow-xl">
                    Sanctuaries of <span className="italic font-light text-stone-300">Rest.</span>
                </h1>

                {/* Poetic Subtitle */}
                <p className="max-w-xl text-stone-200 font-light text-base md:text-lg leading-relaxed mt-4 drop-shadow-md">
                    Thoughtfully curated spaces where the rhythm of the coastal tide dictates the pace of your day. Discover your private horizon.
                </p>
            </div>

        </section>
    );
}