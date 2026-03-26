import { ArrowRight } from "lucide-react";
// import Image from "next/image"; // Uncomment when adding real images

export default function FeaturedSuites() {
    const suites = [
        {
            id: 1,
            name: "The Oceanfront Pavilion",
            description: "Panoramic views of the horizon with a private infinity plunge pool and expansive lounging terrace.",
            price: "$1,200",
            // image: "/suites/oceanfront.jpg"
        },
        {
            id: 2,
            name: "The Sunrise Penthouse",
            description: "Our crown jewel. A sprawling, open-air sanctuary featuring a private dining room and dedicated butler service.",
            price: "$2,500",
            // image: "/suites/penthouse.jpg"
        }
    ];

    return (
        <section className="relative w-full bg-stone-100 dark:bg-stone-900 py-32 md:py-48 px-6">
            <div className="max-w-7xl mx-auto flex flex-col gap-20">

                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-stone-300 dark:border-stone-700 pb-10">
                    <div className="flex flex-col gap-4">
                        <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-700 dark:text-amber-500">
                            Accommodations
                        </p>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-900 dark:text-stone-100 tracking-tight">
                            Signature Suites
                        </h2>
                    </div>

                    <a
                        href="/rooms"
                        className="group inline-flex items-center gap-3 hover:text-amber-600 dark:hover:text-amber-500 transition-colors duration-300"
                    >
                        <span className="text-xs font-sans tracking-[0.2em] uppercase text-stone-600 dark:text-stone-400 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                            View All Suites
                        </span>
                        <ArrowRight className="h-4 w-4 text-stone-400 group-hover:text-amber-600 dark:group-hover:text-amber-500 group-hover:translate-x-1 transition-all duration-300" />
                    </a>
                </div>

                {/* The Editorial Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
                    {suites.map((suite) => (
                        <div key={suite.id} className="group cursor-pointer flex flex-col gap-6">

                            {/* Image Container with Hover Zoom */}
                            <div className="relative w-full aspect-[3/4] overflow-hidden bg-stone-200 dark:bg-stone-800">
                                {/* Replace this div with your Next.js Image component once you have assets */}
                                <div className="absolute inset-0 bg-stone-300 dark:bg-stone-800 group-hover:scale-105 transition-transform duration-[1.5s] ease-out">
                                    {/* <Image src={suite.image} alt={suite.name} fill className="object-cover" /> */}
                                </div>
                            </div>

                            {/* Suite Metadata */}
                            <div className="flex flex-col gap-3 pr-8">
                                <div className="flex justify-between items-baseline border-b border-stone-300 dark:border-stone-700 pb-4">
                                    <h3 className="text-2xl md:text-3xl font-serif text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors duration-500">
                                        {suite.name}
                                    </h3>
                                    <p className="text-sm font-sans tracking-[0.1em] text-stone-500 dark:text-stone-400">
                                        From {suite.price}
                                    </p>
                                </div>
                                <p className="text-stone-600 dark:text-stone-400 font-light leading-relaxed">
                                    {suite.description}
                                </p>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}