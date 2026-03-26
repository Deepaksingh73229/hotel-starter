import { ArrowRight } from "lucide-react";

export default function SuiteShowcase() {
    const suites = [
        {
            id: 1,
            name: "The Oceanfront Pavilion",
            description: "A masterclass in indoor-outdoor living. This expansive pavilion features a private infinity plunge pool, a sun-drenched lounging terrace, and unobstructed views of the horizon.",
            size: "1,200 sq ft",
            occupancy: "Up to 3 Guests",
            view: "Panoramic Ocean",
            price: "From $1,200 / night",
            reverse: false, // Image Left, Text Right
        },
        {
            id: 2,
            name: "The Courtyard Sanctuary",
            description: "Nestled within our ancient coastal groves, this suite offers profound privacy. It features a walled garden, an open-air stone soaking tub, and vaulted timber ceilings.",
            size: "950 sq ft",
            occupancy: "Up to 2 Guests",
            view: "Lush Gardens",
            price: "From $850 / night",
            reverse: true, // Text Left, Image Right
        },
        {
            id: 3,
            name: "The Sunrise Penthouse",
            description: "Our crown jewel sitting atop the estate. A sprawling, open-air sanctuary featuring a private dining room, dedicated 24-hour butler service, and wraparound terraces to greet the dawn.",
            size: "2,500 sq ft",
            occupancy: "Up to 4 Guests",
            view: "Ocean & Coastline",
            price: "From $2,500 / night",
            reverse: false, // Image Left, Text Right
        }
    ];

    return (
        <section className="relative w-full bg-stone-50 py-24 md:py-40 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col gap-32 md:gap-48">

                {suites.map((suite, index) => (
                    <div
                        key={suite.id}
                        className={`flex flex-col lg:flex-row items-center gap-12 md:gap-20 lg:gap-24 ${suite.reverse ? "lg:flex-row-reverse" : ""
                            }`}
                    >

                        {/* 1. The Editorial Image */}
                        <div className="w-full lg:w-1/2 relative aspect-[4/3] md:aspect-[16/10] bg-stone-200 group overflow-hidden">
                            {/* Replace with <Image src="..." fill className="object-cover" /> */}
                            <div className="absolute inset-0 bg-stone-300 group-hover:scale-105 transition-transform duration-[2s] ease-out"></div>

                            {/* Inner matte frame */}
                            <div className="absolute inset-4 border border-stone-100/30 z-10 pointer-events-none mix-blend-overlay"></div>
                        </div>

                        {/* 2. The Suite Narrative & Details */}
                        <div className="w-full lg:w-1/2 flex flex-col gap-8 md:gap-10">

                            {/* Title & Description */}
                            <div className="flex flex-col gap-6 border-b border-stone-200 pb-8">
                                <h2 className="text-3xl md:text-5xl font-serif text-stone-900 tracking-tight leading-[1.1]">
                                    {suite.name}
                                </h2>
                                <p className="text-stone-600 font-light text-base md:text-lg leading-relaxed">
                                    {suite.description}
                                </p>
                            </div>

                            {/* Metadata Grid (Size, Occupancy, View) */}
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400">Size</span>
                                    <span className="text-sm font-sans text-stone-800">{suite.size}</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400">Occupancy</span>
                                    <span className="text-sm font-sans text-stone-800">{suite.occupancy}</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400">View</span>
                                    <span className="text-sm font-sans text-stone-800">{suite.view}</span>
                                </div>
                            </div>

                            {/* Price & Action Button */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4">
                                <p className="text-sm font-sans tracking-[0.1em] text-stone-500">
                                    {suite.price}
                                </p>

                                <button className="group inline-flex items-center justify-center gap-4 px-8 py-4 bg-stone-900 text-stone-50 hover:bg-amber-700 transition-colors duration-500 w-full sm:w-auto">
                                    <span className="text-xs font-sans tracking-[0.2em] uppercase font-medium">
                                        Explore Suite
                                    </span>
                                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                                </button>
                            </div>

                        </div>

                    </div>
                ))}

            </div>
        </section>
    );
}