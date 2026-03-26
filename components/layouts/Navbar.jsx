"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Menu } from "lucide-react"; // Assuming you use lucide-react for icons

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    // Smooth transition from transparent to solid when scrolling
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { id: 1, title: "Rooms", path: "/rooms" },
        { id: 2, title: "Gallery", path: "/gallery" },
        { id: 3, title: "About", path: "/about" },
        { id: 4, title: "Contact Us", path: "/contact" },
    ];

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-700 ${
                isScrolled
                    ? "bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 py-4 shadow-sm"
                    : "bg-transparent py-6 md:py-8"
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
                
                {/* Brand Logo */}
                <Link href="/" className="group">
                    <p className="text-2xl md:text-3xl font-serif text-stone-900 dark:text-stone-50 tracking-wide group-hover:opacity-80 transition-opacity">
                        The Golden Sunrise
                    </p>
                </Link>

                {/* Desktop Links & Theme Toggle */}
                <div className="hidden md:flex items-center gap-10">
                    <div className="flex gap-8">
                        {navLinks.map((item) => (
                            <Link
                                key={item.id}
                                href={item.path}
                                className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-stone-600 dark:text-stone-300 hover:text-amber-600 dark:hover:text-amber-500 transition-colors duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-amber-500 after:transition-all hover:after:w-full"
                            >
                                {item.title}
                            </Link>
                        ))}
                    </div>

                    {/* Vertical Divider */}
                    <div className="h-4 w-[1px] bg-stone-300 dark:bg-stone-700"></div>

                    <ThemeToggle />
                </div>

                {/* Mobile Menu & Theme Toggle */}
                <div className="flex items-center gap-4 md:hidden">
                    <ThemeToggle />
                    <button className="text-stone-900 dark:text-stone-50 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">
                        <Menu className="h-6 w-6" strokeWidth={1.5} />
                    </button>
                </div>

            </div>
        </nav>
    );
}