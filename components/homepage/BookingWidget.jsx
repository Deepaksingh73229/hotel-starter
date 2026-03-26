"use client";

import { useState } from "react";
import { Calendar, Users, ChevronDown } from "lucide-react";

export default function BookingWidget() {
    // State for conceptual interactivity (you would replace these with actual date pickers)
    const [guests, setGuests] = useState(2);

    return (
        <section className="relative z-30 px-6 md:px-12 max-w-7xl mx-auto -mt-14">
            {/* The Floating Architectural Dock */}
            <div className="w-full bg-stone-50 dark:bg-stone-900 shadow-2xl shadow-black/10 border border-stone-200 dark:border-stone-800 flex flex-col md:flex-row items-center p-2 md:p-4">

                {/* Arrival Date */}
                <div className="w-full md:w-1/3 flex items-center justify-between md:justify-start gap-4 p-4 md:px-8 cursor-pointer group hover:bg-stone-100 dark:hover:bg-stone-800/50 transition-colors">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-sans font-semibold tracking-[0.2em] text-stone-400 uppercase">
                            Check-In
                        </span>
                        <p className="text-xl md:text-2xl font-serif text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                            Oct 24, 2026
                        </p>
                    </div>
                    <Calendar className="h-5 w-5 text-stone-300 dark:text-stone-600 group-hover:text-amber-500 transition-colors" strokeWidth={1.5} />
                </div>

                {/* Vertical Divider (Hidden on Mobile) */}
                <div className="hidden md:block w-[1px] h-16 bg-stone-200 dark:bg-stone-800"></div>
                {/* Horizontal Divider (Mobile Only) */}
                <div className="block md:hidden w-full h-[1px] bg-stone-200 dark:bg-stone-800"></div>

                {/* Departure Date */}
                <div className="w-full md:w-1/3 flex items-center justify-between md:justify-start gap-4 p-4 md:px-8 cursor-pointer group hover:bg-stone-100 dark:hover:bg-stone-800/50 transition-colors">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-sans font-semibold tracking-[0.2em] text-stone-400 uppercase">
                            Check-Out
                        </span>
                        <p className="text-xl md:text-2xl font-serif text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                            Oct 28, 2026
                        </p>
                    </div>
                    <Calendar className="h-5 w-5 text-stone-300 dark:text-stone-600 group-hover:text-amber-500 transition-colors" strokeWidth={1.5} />
                </div>

                {/* Vertical Divider (Hidden on Mobile) */}
                <div className="hidden md:block w-[1px] h-16 bg-stone-200 dark:bg-stone-800"></div>
                {/* Horizontal Divider (Mobile Only) */}
                <div className="block md:hidden w-full h-[1px] bg-stone-200 dark:bg-stone-800"></div>

                {/* Guests Selection */}
                <div className="w-full md:w-1/4 flex items-center justify-between gap-4 p-4 md:px-8 cursor-pointer group hover:bg-stone-100 dark:hover:bg-stone-800/50 transition-colors">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-sans font-semibold tracking-[0.2em] text-stone-400 uppercase">
                            Guests
                        </span>
                        <div className="flex items-center gap-2">
                            <p className="text-xl md:text-2xl font-serif text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                                {guests} Adults
                            </p>
                            <ChevronDown className="h-4 w-4 text-stone-400" />
                        </div>
                    </div>
                    <Users className="h-5 w-5 text-stone-300 dark:text-stone-600 md:hidden" strokeWidth={1.5} />
                </div>

                {/* Action Button */}
                <button className="w-full md:w-auto h-full min-h-[5rem] px-10 bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 hover:bg-amber-600 dark:hover:bg-amber-500 transition-colors duration-500 flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase">
                        Check Availability
                    </span>
                </button>

            </div>
        </section>
    );
}