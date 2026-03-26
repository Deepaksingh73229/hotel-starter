export default function ContactDetails() {
    return (
        <div className="w-full flex flex-col gap-12 md:gap-16 bg-stone-100 dark:bg-stone-900/50 p-8 md:p-12 border border-stone-200 dark:border-stone-800">

            {/* The Estate Location */}
            <div className="flex flex-col gap-4">
                <h3 className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400">
                    The Estate
                </h3>
                <div className="flex flex-col gap-1">
                    <p className="text-lg md:text-xl font-serif text-stone-900 dark:text-stone-100 leading-relaxed">
                        100 Coastal Haven Road <br />
                        Carmel-by-the-Sea, CA 93923
                    </p>
                    {/* Geographic Coordinates for a touch of exclusivity */}
                    <p className="text-sm font-sans font-light text-amber-700 dark:text-amber-500 mt-2 tracking-widest">
                        36.5552° N, 121.9233° W
                    </p>
                </div>
            </div>

            {/* Direct Lines */}
            <div className="flex flex-col gap-4">
                <h3 className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400">
                    Direct Lines
                </h3>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col">
                        <span className="text-xs font-sans text-stone-500 dark:text-stone-400 mb-1">Reservations</span>
                        <a href="tel:+18005550199" className="text-lg md:text-xl font-serif text-stone-900 dark:text-stone-100 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">
                            +1 (800) 555-0199
                        </a>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-sans text-stone-500 dark:text-stone-400 mb-1">Concierge & Guest Services</span>
                        <a href="tel:+18005550200" className="text-lg md:text-xl font-serif text-stone-900 dark:text-stone-100 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">
                            +1 (800) 555-0200
                        </a>
                    </div>
                </div>
            </div>

            {/* Digital Inquiries */}
            <div className="flex flex-col gap-4">
                <h3 className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400">
                    Digital Inquiries
                </h3>
                <div className="flex flex-col gap-2">
                    <a href="mailto:sanctuary@thegoldensunrise.com" className="text-lg md:text-xl font-serif text-stone-900 dark:text-stone-100 hover:text-amber-600 dark:hover:text-amber-500 transition-colors break-words">
                        sanctuary@thegoldensunrise.com
                    </a>
                    <a href="mailto:press@thegoldensunrise.com" className="text-sm font-sans font-light text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors">
                        Press & Media Relations
                    </a>
                </div>
            </div>

        </div>
    );
}