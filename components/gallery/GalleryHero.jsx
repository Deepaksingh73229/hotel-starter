import { ChevronDown } from "lucide-react";

export default function GalleryHero() {
    return (
        <section className="relative w-full bg-stone-50 dark:bg-stone-950 pt-48 pb-24 md:pt-56 md:pb-32 px-6 overflow-hidden flex flex-col items-center justify-center">

            <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-10">

                {/* Museum-Style Eyebrow */}
                <div className="flex items-center gap-4">
                    <div className="w-12 h-[1px] bg-amber-600/50"></div>
                    <p className="text-xs font-sans font-medium tracking-[0.4em] uppercase text-amber-700 dark:text-amber-500">
                        Visual Journey
                    </p>
                    <div className="w-12 h-[1px] bg-amber-600/50"></div>
                </div>

                {/* The Editorial Headline */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-stone-900 dark:text-stone-100 tracking-tight leading-[1.1]">
                    A Glimpse of the <br />
                    <span className="italic font-light text-stone-500 dark:text-stone-400">Extraordinary.</span>
                </h1>

                {/* Poetic Subtitle */}
                <p className="max-w-xl text-stone-600 dark:text-stone-400 font-light text-base md:text-lg leading-relaxed mt-4">
                    Light, shadow, and the coastal breeze. Explore the curated moments that define the soul of The Golden Sunrise.
                </p>

            </div>

            {/* Subtle Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 opacity-50 hover:opacity-100 transition-opacity duration-500 cursor-pointer">
                <div className="w-[1px] h-12 bg-gradient-to-b from-stone-400 to-transparent dark:from-stone-600"></div>
                <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-stone-500 dark:text-stone-400">
                    Explore
                </span>
            </div>

        </section>
    );
}