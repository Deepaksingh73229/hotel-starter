import { ArrowUpRight } from "lucide-react";

export default function ExperiencesGrid() {
    const experiences = [
        {
            id: 1,
            title: "Culinary Excellence",
            category: "Fine Dining",
            description: "A symphony of local flavors and Michelin-starred techniques, served with panoramic ocean views.",
            // layout classes dictate how large the bento box is
            layout: "md:col-span-7 h-[500px] md:h-[800px]",
        },
        {
            id: 2,
            title: "Holistic Renewal",
            category: "Wellness & Spa",
            description: "Ancient healing traditions meeting modern therapies in a tranquil, stone-carved sanctuary.",
            layout: "md:col-span-5 h-[400px] md:h-[388px]",
        },
        {
            id: 3,
            title: "The Horizon Edge",
            category: "Infinity Pool",
            description: "Seamlessly blending into the ocean, our temperature-controlled pool offers a perfect sunset vantage point.",
            layout: "md:col-span-5 h-[400px] md:h-[388px]",
        }
    ];

    return (
        <section className="relative w-full bg-stone-50 dark:bg-stone-950 py-32 md:py-48 px-6">
            <div className="max-w-7xl mx-auto flex flex-col gap-20">

                {/* Section Header - Centered for a shift in pacing */}
                <div className="flex flex-col items-center text-center gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-[1px] bg-amber-600/50"></div>
                        <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-700 dark:text-amber-500">
                            Curated Moments
                        </p>
                        <div className="w-8 h-[1px] bg-amber-600/50"></div>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-900 dark:text-stone-100 tracking-tight max-w-2xl">
                        Immerse Yourself in <span className="italic text-stone-500 dark:text-stone-400">The Extraordinary</span>
                    </h2>
                </div>

                {/* Asymmetrical Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">

                    {/* Feature Card (Left Side) */}
                    <div className={`group relative overflow-hidden bg-stone-200 dark:bg-stone-800 cursor-pointer ${experiences[0].layout}`}>
                        {/* Image Placeholder - Replace bg-stone-300 with <Image /> */}
                        <div className="absolute inset-0 bg-stone-300 dark:bg-stone-800 group-hover:scale-105 transition-transform duration-[2s] ease-out"></div>

                        {/* Dark Gradient Overlay for Text Readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-700"></div>

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col gap-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                            <div className="flex justify-between items-end">
                                <div className="flex flex-col gap-3">
                                    <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-amber-500">
                                        {experiences[0].category}
                                    </span>
                                    <h3 className="text-3xl md:text-4xl font-serif text-stone-50">
                                        {experiences[0].title}
                                    </h3>
                                </div>
                                <div className="bg-stone-50/10 backdrop-blur-sm p-4 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">
                                    <ArrowUpRight className="h-6 w-6 text-stone-50" strokeWidth={1} />
                                </div>
                            </div>
                            <p className="text-stone-300 font-light max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200">
                                {experiences[0].description}
                            </p>
                        </div>
                    </div>

                    {/* Right Side Column (Two Stacked Cards) */}
                    <div className="md:col-span-5 flex flex-col gap-4 md:gap-6">
                        {experiences.slice(1).map((exp) => (
                            <div key={exp.id} className={`group relative overflow-hidden bg-stone-200 dark:bg-stone-800 cursor-pointer ${exp.layout}`}>
                                {/* Image Placeholder */}
                                <div className="absolute inset-0 bg-stone-300 dark:bg-stone-700 group-hover:scale-105 transition-transform duration-[2s] ease-out"></div>

                                {/* Dark Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-700"></div>

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex flex-col gap-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                                    <div className="flex justify-between items-end">
                                        <div className="flex flex-col gap-2">
                                            <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-amber-500">
                                                {exp.category}
                                            </span>
                                            <h3 className="text-2xl font-serif text-stone-50">
                                                {exp.title}
                                            </h3>
                                        </div>
                                        <div className="bg-stone-50/10 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">
                                            <ArrowUpRight className="h-5 w-5 text-stone-50" strokeWidth={1} />
                                        </div>
                                    </div>
                                    <p className="text-stone-300 font-light text-sm max-w-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200 line-clamp-2">
                                        {exp.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}