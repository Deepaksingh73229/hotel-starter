import { Plane, Car, Compass } from "lucide-react";

export default function ArrivalGuide() {
    const methods = [
        {
            id: 1,
            icon: Plane,
            title: "By Private Air",
            description: "The estate features a private helipad for direct transfers. Alternatively, the Monterey Peninsula Airport (MRY) accommodates private aviation just 40 minutes away.",
        },
        {
            id: 2,
            icon: Car,
            title: "The Scenic Route",
            description: "A breathtaking drive along the Pacific Coast Highway. Secure, climate-controlled subterranean parking is provided complimentary for all guests.",
        },
        {
            id: 3,
            icon: Compass,
            title: "Bespoke Transfers",
            description: "Allow our concierge to arrange a private, chauffeur-driven transfer from any major terminal or harbor directly to the sanctuary steps.",
        }
    ];

    return (
        <section className="relative w-full bg-stone-950 py-32 md:py-48 px-6 border-t border-stone-900 overflow-hidden">

            {/* Subtle Topographical / Map Texture Placeholder */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none mix-blend-overlay">
                {/* In production, you could place a custom, dark-mode stylized map image here */}
                <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-stone-500 via-stone-900 to-stone-950"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-20 md:gap-32">

                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
                    <div className="flex flex-col gap-6 max-w-2xl">
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-[1px] bg-amber-600/50"></div>
                            <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-500">
                                The Journey
                            </p>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-100 tracking-tight leading-[1.1]">
                            Arriving at the <br className="hidden md:block" />
                            <span className="italic text-stone-400">Edge of the World.</span>
                        </h2>
                    </div>

                    <p className="max-w-md text-stone-400 font-light text-base md:text-lg leading-relaxed md:pb-2">
                        Seclusion is our greatest amenity. Below are the preferred methods for reaching our coastal sanctuary.
                    </p>
                </div>

                {/* Arrival Methods Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 divide-y md:divide-y-0 md:divide-x divide-stone-800/50">
                    {methods.map((method) => {
                        const Icon = method.icon;
                        return (
                            <div key={method.id} className="group flex flex-col gap-6 pt-8 md:pt-0 first:pt-0 md:pl-12 lg:pl-16 first:pl-0">

                                {/* Minimalist Icon */}
                                <div className="p-4 rounded-full bg-stone-900 inline-block w-max group-hover:bg-amber-900/20 transition-colors duration-500">
                                    <Icon
                                        className="h-6 w-6 text-stone-400 group-hover:text-amber-500 transition-colors duration-500"
                                        strokeWidth={1}
                                    />
                                </div>

                                {/* Typography */}
                                <div className="flex flex-col gap-3">
                                    <h3 className="text-xl font-serif text-stone-100 group-hover:text-amber-500 transition-colors duration-500">
                                        {method.title}
                                    </h3>
                                    <p className="text-sm font-light text-stone-400 leading-relaxed">
                                        {method.description}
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