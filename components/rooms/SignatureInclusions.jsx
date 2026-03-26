import { ConciergeBell, Coffee, Car, Sparkles } from "lucide-react";

export default function SignatureInclusions() {
    const inclusions = [
        {
            id: 1,
            icon: ConciergeBell,
            title: "24-Hour Host",
            description: "A dedicated host is available around the clock to unpack your luggage, draw your evening bath, and anticipate your every need.",
        },
        {
            id: 2,
            icon: Car,
            title: "Private Transfers",
            description: "Complimentary luxury chauffeur service to and from the local airstrip or harbor, ensuring your sanctuary begins the moment you arrive.",
        },
        {
            id: 3,
            icon: Coffee,
            title: "Morning Ritual",
            description: "Awaken to a complimentary, in-suite artisanal coffee and local tea service, delivered discreetly to your terrace at your preferred hour.",
        },
        {
            id: 4,
            icon: Sparkles,
            title: "Bespoke Apothecary",
            description: "Every suite features full-sized, custom-blended botanical bath amenities and organic, unbleached linen robes.",
        }
    ];

    return (
        <section className="relative w-full bg-stone-950 py-24 md:py-32 px-6 border-t border-stone-900 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col gap-16 md:gap-24">

                {/* Section Header */}
                <div className="flex flex-col items-center text-center gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-[1px] bg-amber-600/50"></div>
                        <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-700 dark:text-amber-500">
                            Included With Every Stay
                        </p>
                        <div className="w-8 h-[1px] bg-amber-600/50"></div>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-stone-100 tracking-tight max-w-2xl leading-[1.1]">
                        The Baseline of <span className="italic text-stone-400">Extraordinary.</span>
                    </h2>
                </div>

                {/* The Inclusions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 divide-y md:divide-y-0 md:divide-x divide-stone-800/50">
                    {inclusions.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div key={item.id} className="group flex flex-col items-center text-center px-4 pt-8 md:pt-0 first:pt-0">

                                {/* Delicate Icon Container */}
                                <div className="mb-6 p-4 rounded-full bg-stone-900/50 group-hover:bg-amber-900/20 transition-colors duration-500">
                                    <Icon
                                        className="h-7 w-7 text-stone-400 group-hover:text-amber-500 transition-colors duration-500"
                                        strokeWidth={1}
                                    />
                                </div>

                                {/* Typography */}
                                <div className="flex flex-col gap-3 items-center">
                                    <h3 className="text-xl font-serif text-stone-100 group-hover:text-amber-500 transition-colors duration-500">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm font-light text-stone-400 leading-relaxed max-w-[260px]">
                                        {item.description}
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