"use client";

import { ArrowRight } from "lucide-react";

export default function InquiryForm() {
    return (
        <div className="w-full flex flex-col gap-10">

            <div className="flex flex-col gap-2">
                <h2 className="text-2xl md:text-3xl font-serif text-stone-900 dark:text-stone-100">
                    Send a Message
                </h2>
                <p className="text-sm font-light text-stone-500 dark:text-stone-400">
                    Our concierge team typically responds within the hour.
                </p>
            </div>

            <form className="flex flex-col gap-8 md:gap-12" onSubmit={(e) => e.preventDefault()}>

                {/* Name Row */}
                <div className="flex flex-col md:flex-row gap-8 md:gap-12">
                    <div className="w-full relative group">
                        <label htmlFor="firstName" className="absolute -top-3 left-0 text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400 transition-colors group-focus-within:text-amber-600">
                            First Name
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-600 dark:focus:border-amber-500 transition-colors rounded-none placeholder:text-transparent"
                            placeholder="First Name"
                        />
                    </div>

                    <div className="w-full relative group">
                        <label htmlFor="lastName" className="absolute -top-3 left-0 text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400 transition-colors group-focus-within:text-amber-600">
                            Last Name
                        </label>
                        <input
                            type="text"
                            id="lastName"
                            className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-600 dark:focus:border-amber-500 transition-colors rounded-none placeholder:text-transparent"
                            placeholder="Last Name"
                        />
                    </div>
                </div>

                {/* Contact Row */}
                <div className="flex flex-col md:flex-row gap-8 md:gap-12">
                    <div className="w-full relative group">
                        <label htmlFor="email" className="absolute -top-3 left-0 text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400 transition-colors group-focus-within:text-amber-600">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-600 dark:focus:border-amber-500 transition-colors rounded-none placeholder:text-transparent"
                            placeholder="Email"
                        />
                    </div>

                    <div className="w-full relative group">
                        <label htmlFor="phone" className="absolute -top-3 left-0 text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400 transition-colors group-focus-within:text-amber-600">
                            Phone Number (Optional)
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-600 dark:focus:border-amber-500 transition-colors rounded-none placeholder:text-transparent"
                            placeholder="Phone"
                        />
                    </div>
                </div>

                {/* Subject Dropdown */}
                <div className="w-full relative group">
                    <label htmlFor="subject" className="absolute -top-3 left-0 text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400 transition-colors group-focus-within:text-amber-600">
                        Nature of Inquiry
                    </label>
                    <select
                        id="subject"
                        className="w-full appearance-none bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-600 dark:focus:border-amber-500 transition-colors rounded-none cursor-pointer"
                    >
                        <option value="general" className="bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100">General Information</option>
                        <option value="reservation" className="bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100">Suite Reservations</option>
                        <option value="event" className="bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100">Private Events & Weddings</option>
                        <option value="transport" className="bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100">Airstrip / Harbor Transfers</option>
                    </select>
                </div>

                {/* Message Textarea */}
                <div className="w-full relative group mt-4">
                    <label htmlFor="message" className="absolute -top-3 left-0 text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-stone-400 transition-colors group-focus-within:text-amber-600">
                        Your Message
                    </label>
                    <textarea
                        id="message"
                        rows="4"
                        className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-3 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-600 dark:focus:border-amber-500 transition-colors rounded-none resize-none placeholder:text-transparent"
                        placeholder="Message"
                    ></textarea>
                </div>

                {/* Submit Action */}
                <div className="pt-6">
                    <button
                        type="submit"
                        className="group inline-flex items-center gap-4 px-10 py-4 bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 hover:bg-amber-700 dark:hover:bg-amber-500 transition-colors duration-500"
                    >
                        <span className="text-xs font-sans tracking-[0.2em] uppercase font-semibold">
                            Submit Request
                        </span>
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={1.5} />
                    </button>
                </div>
            </form>
        </div>
    );
}