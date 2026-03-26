export default function BrandStory() {
    return (
        <section className="relative w-full bg-stone-50 dark:bg-stone-950 py-32 md:py-48 px-6 flex flex-col items-center justify-center overflow-hidden">

            {/* Subtle decorative element */}
            <div className="absolute top-0 w-[1px] h-24 bg-gradient-to-b from-stone-300 to-transparent dark:from-stone-700"></div>

            <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-10">

                {/* Overline / Eyebrow */}
                <div className="flex items-center gap-4">
                    <div className="w-8 h-[1px] bg-amber-600/50"></div>
                    <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-700 dark:text-amber-500">
                        Our Philosophy
                    </p>
                    <div className="w-8 h-[1px] bg-amber-600/50"></div>
                </div>

                {/* The Core Story - Using large serif and generous line height */}
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-stone-900 dark:text-stone-100 leading-[1.3] md:leading-[1.2] tracking-tight">
                    Born from the warmth of the morning sun,{" "}
                    <span className="italic text-stone-500 dark:text-stone-400">The Golden Sunrise</span>{" "}
                    is more than a destination. It is an invitation to pause, breathe, and rediscover the art of living beautifully.
                </h2>

                {/* Secondary paragraph for depth */}
                <p className="max-w-2xl text-base md:text-lg text-stone-600 dark:text-stone-400 font-light leading-relaxed mt-4">
                    Nestled between untouched coastlines and ancient groves, every stone and shadow here has been meticulously crafted to offer an unparalleled sanctuary. We believe true luxury whispers rather than shouts.
                </p>

                {/* Elegant Signature / Link */}
                <div className="mt-8">
                    <a
                        href="/about"
                        className="group inline-flex items-center gap-4 pb-2 border-b border-stone-300 dark:border-stone-700 hover:border-amber-600 dark:hover:border-amber-500 transition-colors duration-500"
                    >
                        <span className="text-xs font-sans tracking-[0.2em] uppercase text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                            Discover Our Heritage
                        </span>
                        <span className="text-stone-400 group-hover:text-amber-600 dark:group-hover:text-amber-500 group-hover:translate-x-1 transition-all duration-300">
                            →
                        </span>
                    </a>
                </div>

            </div>
        </section>
    );
}