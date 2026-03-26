"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export default function GalleryMasonry() {
    const [activeCategory, setActiveCategory] = useState("All");

    const categories = ["All", "The Estate", "Suites", "Culinary", "Wellness"];

    // Simulated gallery data with mixed aspect ratios and grid spans for an editorial layout
    const galleryItems = [
        {
            id: 1,
            category: "The Estate",
            title: "Morning Mist over the Coast",
            layout: "col-span-1 md:col-span-2 aspect-[4/3] md:aspect-[16/9]",
        },
        {
            id: 2,
            category: "Suites",
            title: "Oceanfront Plunge Pool",
            layout: "col-span-1 aspect-square",
        },
        {
            id: 3,
            category: "Culinary",
            title: "Organic Harvest",
            layout: "col-span-1 aspect-[3/4]",
        },
        {
            id: 4,
            category: "Wellness",
            title: "Stone Carved Sanctuary",
            layout: "col-span-1 md:col-span-2 aspect-[4/3] md:aspect-[16/9]",
        },
        {
            id: 5,
            category: "Suites",
            title: "The Courtyard Bedroom",
            layout: "col-span-1 aspect-[3/4]",
        },
        {
            id: 6,
            category: "The Estate",
            title: "Dappled Light in the Groves",
            layout: "col-span-1 aspect-square",
        },
        {
            id: 7,
            category: "Culinary",
            title: "Evening Pour",
            layout: "col-span-1 md:col-span-2 aspect-video",
        },
    ];

    // Filter logic
    const filteredItems = activeCategory === "All"
        ? galleryItems
        : galleryItems.filter(item => item.category === activeCategory);

    return (
        <section className="relative w-full bg-stone-50 dark:bg-stone-950 px-6 pb-32 md:pb-48 transition-colors duration-1000">
            <div className="max-w-7xl mx-auto flex flex-col gap-16 md:gap-24">

                {/* 1. Elegant Filter Menu */}
                <div className="w-full flex justify-center sticky top-24 z-30">
                    {/* Glassmorphic container to keep it readable when scrolling over images */}
                    <div className="flex items-center gap-8 overflow-x-auto no-scrollbar px-6 py-4 bg-stone-50/80 dark:bg-stone-950/80 backdrop-blur-md border border-stone-200/50 dark:border-stone-800/50 rounded-full shadow-sm">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className="relative text-xs font-sans font-medium tracking-[0.2em] uppercase whitespace-nowrap group transition-colors duration-300"
                            >
                                <span className={activeCategory === category ? "text-amber-600 dark:text-amber-500" : "text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"}>
                                    {category}
                                </span>

                                {/* Animated Underline */}
                                <span className={`absolute -bottom-2 left-0 h-[1px] bg-amber-500 transition-all duration-500 ${activeCategory === category ? "w-full" : "w-0 group-hover:w-full"
                                    }`}></span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* 2. The Asymmetrical Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                    {filteredItems.map((item) => (
                        <div
                            key={item.id}
                            className={`group relative overflow-hidden bg-stone-200 dark:bg-stone-900 cursor-pointer ${item.layout}`}
                        >
                            {/* Image Placeholder (Replace with <Image />) */}
                            {/* Using your custom slow-zoom animation class for a cinematic hover effect */}
                            <div className="absolute inset-0 bg-stone-300 dark:bg-stone-800 group-hover:scale-105 transition-transform duration-[2s] ease-out"></div>

                            {/* Dark Vignette Overlay on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                            {/* Caption Reveal */}
                            <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex justify-between items-end translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] font-sans font-semibold tracking-[0.3em] uppercase text-amber-500">
                                        {item.category}
                                    </span>
                                    <h3 className="text-xl md:text-2xl font-serif text-stone-50">
                                        {item.title}
                                    </h3>
                                </div>
                                <div className="bg-white/10 backdrop-blur-md p-3 rounded-full">
                                    <Plus className="h-5 w-5 text-white" strokeWidth={1} />
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}