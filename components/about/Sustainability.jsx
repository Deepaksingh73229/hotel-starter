import { Sun, Droplets, Sprout, Wind } from "lucide-react";

export default function Sustainability() {
    const pillars = [
        {
            id: 1,
            icon: Sun,
            title: "Solar Harmony",
            description: "Harnessing the very namesake of our sanctuary, over 80% of the estate operates on pure, renewable solar energy.",
        },
        {
            id: 2,
            icon: Droplets,
            title: "Water Reverence",
            description: "Closed-loop filtration and architectural rainwater harvesting ensure we protect the region’s most vital resource.",
        },
        {
            id: 3,
            icon: Sprout,
            title: "Soil to Table",
            description: "Our culinary experiences are dictated by the seasons, sourcing exclusively from our organic gardens and local purveyors.",
        },
        {
            id: 4,
            icon: Wind,
            title: "Passive Breath",
            description: "Corridors and suites are engineered to catch the coastal cross-breezes, drastically minimizing our reliance on artificial cooling.",
        }
    ];

    return (
        <section className="relative w-full bg-stone-50 dark:bg-stone-950 py-32 md:py-48 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col gap-24">

                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 border-b border-stone-200 dark:border-stone-800 pb-16">
                    <div className="flex flex-col gap-6 max-w-2xl">
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-[1px] bg-amber-600/50"></div>
                            <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-700 dark:text-amber-500">
                                Sustainable Ethos
                            </p>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-900 dark:text-stone-100 tracking-tight leading-[1.1]">
                            A Promise to the <br />
                            <span className="italic text-stone-500 dark:text-stone-400">Ground We Walk.</span>
                        </h2>
                    </div>

                    <p className="max-w-md text-stone-600 dark:text-stone-400 font-light text-base md:text-lg leading-relaxed">
                        True luxury leaves no trace. We believe that to offer an unparalleled escape, we must fiercely protect the wild, untouched beauty that surrounds us.
                    </p>
                </div>

                {/* The Minimalist Pillars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
                    {pillars.map((pillar) => {
                        const Icon = pillar.icon;
                        return (
                            <div key={pillar.id} className="group flex flex-col gap-6 relative">

                                {/* Animated Top Border line */}
                                <div className="absolute top-0 left-0 w-full h-[1px] bg-stone-200 dark:bg-stone-800"></div>
                                <div className="absolute top-0 left-0 w-0 h-[1px] bg-amber-500 group-hover:w-full transition-all duration-700 ease-in-out"></div>

                                {/* Thin Icon */}
                                <div className="pt-8">
                                    <Icon
                                        className="h-8 w-8 text-stone-400 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors duration-500"
                                        strokeWidth={1}
                                    />
                                </div>

                                {/* Typography */}
                                <div className="flex flex-col gap-3">
                                    <h3 className="text-xl md:text-2xl font-serif text-stone-900 dark:text-stone-100 group-hover:text-amber-700 dark:group-hover:text-amber-500 transition-colors duration-500">
                                        {pillar.title}
                                    </h3>
                                    <p className="text-sm md:text-base font-light text-stone-600 dark:text-stone-400 leading-relaxed">
                                        {pillar.description}
                                    </p>
                                </div>

                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}