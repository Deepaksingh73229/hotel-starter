import { Calendar, Users, ArrowRight } from "lucide-react";

export default function BookingBanner() {
    return (
        <section className="relative w-full bg-stone-100 dark:bg-stone-900 py-32 md:py-48 px-6 overflow-hidden">

            {/* Architectural Vertical Axis Line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-b from-stone-300 to-transparent dark:from-stone-700"></div>

            <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-16">

                {/* Elegant Header */}
                <div className="flex flex-col gap-6 items-center">
                    <p className="text-xs font-sans font-medium tracking-[0.3em] uppercase text-amber-700 dark:text-amber-500">
                        Reserve Your Sanctuary
                    </p>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-900 dark:text-stone-100 tracking-tight leading-[1.1]">
                        Your Horizon <span className="italic text-stone-500 dark:text-stone-400">Awaits.</span>
                    </h2>
                </div>

                {/* The Inline Booking Console */}
                <div className="w-full bg-white dark:bg-stone-950 shadow-2xl shadow-stone-300/50 dark:shadow-black/50 border border-stone-200 dark:border-stone-800 p-2 flex flex-col md:flex-row items-stretch">

                    {/* Arrival Date */}
                    <div className="w-full md:w-1/3 flex items-center justify-between p-5 md:px-8 cursor-pointer group hover:bg-stone-50 dark:hover:bg-stone-900 transition-colors">
                        <div className="flex flex-col items-start gap-1">
                            <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400">Arrival</span>
                            <span className="text-lg md:text-xl font-serif text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                                Select Date
                            </span>
                        </div>
                        <Calendar className="h-5 w-5 text-stone-300 dark:text-stone-600 group-hover:text-amber-500 transition-colors" strokeWidth={1.5} />
                    </div>

                    {/* Divider */}
                    <div className="w-full h-[1px] md:w-[1px] md:h-auto bg-stone-200 dark:bg-stone-800 my-0 md:my-4"></div>

                    {/* Departure Date */}
                    <div className="w-full md:w-1/3 flex items-center justify-between p-5 md:px-8 cursor-pointer group hover:bg-stone-50 dark:hover:bg-stone-900 transition-colors">
                        <div className="flex flex-col items-start gap-1">
                            <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400">Departure</span>
                            <span className="text-lg md:text-xl font-serif text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                                Select Date
                            </span>
                        </div>
                        <Calendar className="h-5 w-5 text-stone-300 dark:text-stone-600 group-hover:text-amber-500 transition-colors" strokeWidth={1.5} />
                    </div>

                    {/* Divider */}
                    <div className="w-full h-[1px] md:w-[1px] md:h-auto bg-stone-200 dark:bg-stone-800 my-0 md:my-4"></div>

                    {/* Guests */}
                    <div className="w-full md:w-1/4 flex items-center justify-between p-5 md:px-8 cursor-pointer group hover:bg-stone-50 dark:hover:bg-stone-900 transition-colors">
                        <div className="flex flex-col items-start gap-1">
                            <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400">Guests</span>
                            <span className="text-lg md:text-xl font-serif text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                                2 Adults
                            </span>
                        </div>
                        <Users className="h-5 w-5 text-stone-300 dark:text-stone-600 group-hover:text-amber-500 transition-colors" strokeWidth={1.5} />
                    </div>

                    {/* CTA Button */}
                    <button className="w-full md:w-auto mt-2 md:mt-0 px-8 py-5 md:py-0 bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 hover:bg-amber-700 dark:hover:bg-amber-500 transition-colors duration-500 flex items-center justify-center gap-3 group">
                        <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase whitespace-nowrap">
                            Check Dates
                        </span>
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>

                </div>

                {/* Trust Signal */}
                <p className="text-[10px] font-sans tracking-[0.2em] uppercase text-stone-400 mt-[-1rem]">
                    Best rate guaranteed when booking directly.
                </p>

            </div>
        </section>
    );
}