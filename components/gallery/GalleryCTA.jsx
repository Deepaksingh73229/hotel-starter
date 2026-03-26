import { ArrowRight } from "lucide-react";

export default function GalleryCTA() {
    return (
        <section className="relative w-full bg-stone-950 py-32 md:py-48 px-6 overflow-hidden flex flex-col items-center justify-center">

            {/* Architectural Connecting Line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-b from-stone-500 to-transparent"></div>

            {/* Subtle Background Glow to separate from the pure black Footer */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-900/10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center gap-10">

                {/* Eyebrow */}
                <div className="flex items-center gap-4">
                    <div className="w-8 h-[1px] bg-amber-600/50"></div>
                    <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-500">
                        Beyond the Lens
                    </p>
                    <div className="w-8 h-[1px] bg-amber-600/50"></div>
                </div>

                {/* The Cinematic Hook */}
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-100 tracking-tight leading-[1.1]">
                    Step Into the <span className="italic text-stone-400">Frame.</span>
                </h2>

                <p className="text-stone-400 font-light text-base md:text-lg leading-relaxed max-w-xl">
                    Photography can only capture a fraction of the serenity. The warmth of the stone, the scent of the coastal breeze, and the quiet rhythm of the estate must be felt in person.
                </p>

                {/* The Ghost Button Action */}
                <div className="mt-8">
                    <a
                        href="/rooms"
                        className="group flex items-center gap-6 px-10 py-5 bg-transparent border border-stone-100 text-stone-100 hover:bg-stone-100 hover:text-stone-950 transition-colors duration-700"
                    >
                        <span className="text-xs font-sans tracking-[0.2em] uppercase font-semibold">
                            Reserve Your Experience
                        </span>
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={1.5} />
                    </a>
                </div>

            </div>
        </section>
    );
}