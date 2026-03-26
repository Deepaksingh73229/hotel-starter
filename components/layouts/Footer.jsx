import { MapPin, Star, ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        // The massive rounded-t-[4rem] gives it that sweeping architectural pavilion look
        <section className="relative flex flex-col gap-10 bg-stone-100 dark:bg-stone-950 px-8 py-24 md:px-16 md:pt-32 md:pb-16 overflow-hidden rounded-t-[4rem] md:rounded-t-[6rem] mt-auto">
            
            {/* Ambient Lighting - Extremely soft, warm glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-600/5 dark:bg-amber-500/5 blur-[120px] rounded-full pointer-events-none mix-blend-overlay"></div>

            <div className="max-w-7xl mx-auto w-full pb-16 flex flex-col lg:flex-row gap-16 lg:gap-24 border-b border-stone-300 dark:border-stone-800 items-start z-10">
                
                {/* Left Side: Brand & Emotion */}
                <div className="w-full lg:w-1/2 flex flex-col gap-10 lg:pr-12">
                    <div className="flex flex-col gap-6">
                        
                        {/* High-end Editorial Eyebrow */}
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-[1px] bg-amber-600/50"></div>
                            <p className="text-amber-700 dark:text-amber-500 font-sans text-[10px] tracking-[0.3em] font-semibold uppercase">
                                Unparalleled Luxury
                            </p>
                        </div>

                        {/* Staggered Serif Typography */}
                        <div className="flex flex-col text-6xl md:text-7xl lg:text-8xl font-serif text-stone-900 dark:text-stone-100 tracking-tight leading-[1]">
                            <span>A Sanctuary</span>
                            <span className="text-stone-400 dark:text-stone-500 italic md:pl-12">Of</span>
                            <span>Serenity.</span>
                        </div>
                    </div>

                    <p className="text-base md:text-lg text-stone-600 dark:text-stone-400 leading-relaxed font-light max-w-md">
                        Where timeless elegance meets modern comfort. Discover a curated world designed exclusively for your relaxation and renewal.
                    </p>
                </div>

                {/* Right Side: Quick Info & CTA */}
                <div className="w-full lg:w-1/2 flex flex-col gap-8 md:gap-12 lg:pt-8">
                    
                    <div className="w-full flex flex-col sm:flex-row gap-6 md:gap-8">
                        {/* Architectural Plaque: Location */}
                        <div className="w-full border-l border-stone-300 dark:border-stone-800 pl-6 group">
                            <div className="flex items-center gap-3 mb-4">
                                <MapPin className="h-4 w-4 text-stone-400 dark:text-stone-500 group-hover:text-amber-600 transition-colors duration-500" strokeWidth={1.5} />
                                <span className="text-[10px] font-sans tracking-[0.2em] font-semibold text-stone-400 uppercase">Location</span>
                            </div>
                            <p className="text-2xl font-serif text-stone-900 dark:text-stone-100">The Riviera</p>
                            <p className="text-sm font-light text-stone-500 mt-2">Exclusive Coastal Estate</p>
                        </div>

                        {/* Architectural Plaque: Experience */}
                        <div className="w-full border-l border-stone-300 dark:border-stone-800 pl-6 group">
                            <div className="flex items-center gap-3 mb-4">
                                <Star className="h-4 w-4 text-stone-400 dark:text-stone-500 group-hover:text-amber-600 transition-colors duration-500" strokeWidth={1.5} />
                                <span className="text-[10px] font-sans tracking-[0.2em] font-semibold text-stone-400 uppercase">Experience</span>
                            </div>
                            <p className="text-2xl font-serif text-stone-900 dark:text-stone-100">5-Star</p>
                            <p className="text-sm font-light text-stone-500 mt-2">Award-Winning Hospitality</p>
                        </div>
                    </div>

                    {/* Flush, Solid CTA Block (No bouncy shadows) */}
                    <div className="group mt-4 bg-stone-900 dark:bg-stone-100 p-8 md:p-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 transition-colors duration-700 cursor-pointer hover:bg-amber-700 dark:hover:bg-amber-500">
                        <div className="flex flex-col gap-2">
                            <p className="text-3xl font-serif text-stone-100 dark:text-stone-900 transition-colors duration-700">
                                Reserve Your Stay
                            </p>
                            <p className="text-sm font-light text-stone-400 dark:text-stone-600 group-hover:text-stone-200 dark:group-hover:text-stone-800 transition-colors duration-700">
                                Book directly for exclusive benefits.
                            </p>
                        </div>

                        {/* Slow Arrow Slide Animation */}
                        <div className="p-4 border border-stone-700 dark:border-stone-300 rounded-full group-hover:border-stone-100 dark:group-hover:border-stone-900 transition-colors duration-700 overflow-hidden relative">
                            <ArrowUpRight className="h-6 w-6 text-stone-100 dark:text-stone-900 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" strokeWidth={1.5} />
                        </div>
                    </div>

                </div>
            </div>

            {/* Subtle Minimalist Copyright Line */}
            <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] font-sans tracking-[0.2em] text-stone-500 dark:text-stone-500 uppercase z-10 pt-4">
                <p>&copy; {new Date().getFullYear()} The Grand Hotel & Spa</p>
                <div className="flex gap-8">
                    <span className="hover:text-amber-600 dark:hover:text-amber-500 transition-colors cursor-pointer duration-300">Privacy Policy</span>
                    <span className="hover:text-amber-600 dark:hover:text-amber-500 transition-colors cursor-pointer duration-300">Terms of Service</span>
                </div>
            </div>
        </section>
    );
}