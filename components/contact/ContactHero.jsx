export default function ContactHero() {
    return (
        <section className="relative w-full bg-stone-50 dark:bg-stone-950 pt-48 pb-20 md:pt-56 md:pb-24 px-6 flex flex-col items-center justify-center border-b border-stone-200 dark:border-stone-800">

            <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-8 md:gap-10">

                {/* Elegant Eyebrow */}
                <div className="flex items-center gap-4">
                    <div className="w-10 h-[1px] bg-amber-600/50"></div>
                    <p className="text-xs font-sans font-medium tracking-[0.4em] uppercase text-amber-700 dark:text-amber-500">
                        At Your Service
                    </p>
                    <div className="w-10 h-[1px] bg-amber-600/50"></div>
                </div>

                {/* The Serif Hook */}
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-stone-900 dark:text-stone-100 tracking-tight leading-[1.1]">
                    Begin the <br className="md:hidden" />
                    <span className="italic font-light text-stone-500 dark:text-stone-400">Conversation.</span>
                </h1>

                {/* The Concierge Promise */}
                <p className="max-w-xl text-stone-600 dark:text-stone-400 font-light text-base md:text-lg leading-relaxed mt-2">
                    Whether you are planning a milestone celebration, arranging private transport, or simply seeking refuge from the world, our dedicated hosts are here to curate every detail of your arrival.
                </p>

            </div>

            {/* Architectural Plumb Line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-16 bg-stone-300 dark:bg-stone-700"></div>

        </section>
    );
}