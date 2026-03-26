import { ChevronDown } from "lucide-react";

export default function AboutHero() {
    return (
        <section className="relative h-[80vh] md:h-[90vh] w-full flex items-center justify-center overflow-hidden bg-stone-950">

            {/* Cinematic Image Placeholder 
                In production, replace this div with a Next.js <Image /> or a slow-panning <video>.
                For a luxury feel, use an image with lots of negative space (e.g., a misty morning coastline or close-up of stone textures).
            */}
            <div className="absolute inset-0 z-0">
                <div className="w-full h-full bg-stone-800 scale-105 animate-slow-zoom">
                    {/* <Image src="/about-hero.jpg" alt="The Golden Sunrise Coastline" fill className="object-cover opacity-60" /> */}
                </div>
            </div>

            {/* Gradient Overlay for Text Readability & Mood */}
            <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-stone-900/40 to-stone-950 z-10 pointer-events-none"></div>

            {/* Main Content */}
            <div className="relative z-20 flex flex-col items-center text-center px-6 gap-6 mt-20">

                {/* Eyebrow / Overline */}
                <div className="flex items-center gap-4">
                    <div className="w-12 h-[1px] bg-amber-500/50"></div>
                    <p className="text-amber-500/90 font-sans text-xs md:text-sm tracking-[0.4em] uppercase font-medium">
                        Our Heritage
                    </p>
                    <div className="w-12 h-[1px] bg-amber-500/50"></div>
                </div>

                {/* The Cinematic Hook */}
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-stone-50 tracking-tight leading-[1.1] max-w-4xl drop-shadow-xl">
                    Carved from Time. <br />
                    <span className="italic font-light text-stone-300">Bathed in Light.</span>
                </h1>

                {/* Subtitle / Poetic Intro */}
                <p className="max-w-xl text-stone-300 font-light text-base md:text-lg leading-relaxed mt-4 drop-shadow-md">
                    Discover the origins of The Golden Sunrise—a sanctuary born from a deep reverence for the untouched coast and the ancient earth beneath it.
                </p>
            </div>

            {/* Subtle Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-stone-300">Begin the Story</span>
                <ChevronDown className="text-stone-300 h-5 w-5 animate-bounce" strokeWidth={1} />
            </div>

            
        </section>
    );
}