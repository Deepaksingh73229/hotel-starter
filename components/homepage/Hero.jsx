export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Dark Overlay: Crucial for making sure the white text is readable 
        no matter how bright your background video gets.
      */}
            <div className="absolute inset-0 bg-stone-900/40 z-10 pointer-events-none"></div>

            {/* Main Content */}
            <div className="relative z-20 flex flex-col items-center text-center px-6 gap-6 mt-16">
                <p className="text-amber-500/90 font-sans text-xs md:text-sm tracking-[0.4em] uppercase font-medium">
                    Welcome to The Grand
                </p>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-stone-50 tracking-tight leading-tight drop-shadow-lg">
                    Experience <br className="hidden md:block" />
                    <span className="italic font-light text-stone-200">Unrivaled</span> Luxury
                </h1>

                {/* Elegant separator line */}
                <div className="h-px w-24 bg-amber-500/50 my-4"></div>

                <button className="px-10 py-4 bg-transparent border border-stone-50 text-stone-50 hover:bg-stone-50 hover:text-stone-900 transition-all duration-700 uppercase tracking-[0.2em] text-xs font-semibold backdrop-blur-sm">
                    Discover Your Sanctuary
                </button>
            </div>
        </section>
    );
}