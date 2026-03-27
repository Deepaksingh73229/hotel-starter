import Video from "@/components/Video"
import Hero from "@/components/homepage/Hero"
import BookingWidget from "@/components/homepage/BookingWidget"
import BrandStory from "@/components/homepage/BrandStory"
import FeaturedSuites from "@/components/homepage/FeaturedSuites"
import ExperiencesGrid from "@/components/homepage/ExperiencesGrid"
import PressAccolades from "@/components/homepage/PressAccolades"
import Image from "next/image"
// import Footer from "@/components/layout/Footer" // 👈 Don't forget to import the Footer!

import intro from "@/public/intro.jpg"

export default function Home() {
  return (
    // Added a subtle selection color (selection:bg-amber-500/30) for a high-end text highlight effect
    <main className="relative min-h-screen bg-stone-950 selection:bg-amber-500/30 selection:text-amber-900">
      
      {/* Background Video Layer - Locked to the height of the screen */}
      <div className="absolute top-0 left-0 w-full h-screen z-0 overflow-hidden">
        {/* <Video /> */}
        <Image alt="intro" src={intro} className="w-full"/>
      </div>

      {/* Foreground Content Layer 
        Wrapping everything in relative z-10 ensures it stays above the video 
      */}
      <div className="relative z-10 flex flex-col">
        <Hero />
        {/* <BookingWidget /> */}
        <BrandStory />
        <FeaturedSuites />
        <ExperiencesGrid />
        <PressAccolades />
        {/* <Footer /> */}
      </div>
      
    </main>
  )
}