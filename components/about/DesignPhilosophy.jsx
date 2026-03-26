export default function DesignPhilosophy() {
    const materials = [
        {
            id: 1,
            title: "Raw Sandstone",
            description: "Sourced locally, absorbing the warmth of the day.",
            aspect: "aspect-[3/4]",
            offset: "md:mt-0"
        },
        {
            id: 2,
            title: "Dappled Shadows",
            description: "Harnessing the natural trajectory of the coastal sun.",
            aspect: "aspect-square",
            offset: "md:mt-8"
        },
        {
            id: 3,
            title: "Organic Linens",
            description: "Breathable, unbleached textiles in every suite.",
            aspect: "aspect-[4/5]",
            offset: "md:mt-24"
        },
        {
            id: 4,
            title: "Brushed Brass",
            description: "Patinated fixtures that age beautifully over time.",
            aspect: "aspect-square",
            offset: "md:mt-12"
        }
    ];

    return (
        <section className="relative w-full bg-stone-50 dark:bg-stone-950 py-32 md:py-48 px-6 transition-colors duration-1000">
            <div className="max-w-7xl mx-auto flex flex-col gap-24">

                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
                    <div className="flex flex-col gap-6 max-w-2xl">
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-[1px] bg-amber-600/50"></div>
                            <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-700 dark:text-amber-500">
                                The Elements
                            </p>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-900 dark:text-stone-100 tracking-tight leading-[1.1]">
                            A Dialogue Between <br className="hidden md:block" />
                            <span className="italic text-stone-500 dark:text-stone-400">Material & Light.</span>
                        </h2>
                    </div>

                    <p className="max-w-md text-stone-600 dark:text-stone-400 font-light text-base md:text-lg leading-relaxed md:pb-2">
                        Every texture, every shadow, and every scent has been orchestrated to ground you in the present moment. We utilize raw, unpolished stone and sustainable timber to create spaces that feel both expansive and intimately yours.
                    </p>
                </div>

                {/* Staggered Mood Board Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {materials.map((item) => (
                        <div key={item.id} className={`flex flex-col gap-4 group cursor-pointer ${item.offset}`}>

                            {/* Image Container */}
                            <div className={`relative w-full ${item.aspect} bg-stone-200 dark:bg-stone-900 overflow-hidden`}>
                                {/* Replace with <Image src="..." fill className="object-cover" /> */}
                                <div className="absolute inset-0 bg-stone-300 dark:bg-stone-800 group-hover:scale-105 transition-transform duration-[2s] ease-out"></div>

                                {/* Amber Hover Tint */}
                                <div className="absolute inset-0 bg-amber-900/0 group-hover:bg-amber-900/10 transition-colors duration-700 mix-blend-overlay"></div>
                            </div>

                            {/* Minimalist Captions */}
                            <div className="flex flex-col gap-1 border-t border-stone-200 dark:border-stone-800 pt-4">
                                <h3 className="text-sm font-sans font-semibold tracking-widest uppercase text-stone-900 dark:text-stone-100">
                                    {item.title}
                                </h3>
                                <p className="text-xs font-sans text-stone-500 dark:text-stone-500">
                                    {item.description}
                                </p>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}