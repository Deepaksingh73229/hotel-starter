import AboutHero from "@/components/about/AboutHero"
import HeritageStory from "@/components/about/HeritageStory"
import DesignPhilosophy from "@/components/about/DesignPhilosophy"
import TheArtisans from "@/components/about/TheArtisans"
import Sustainability from "@/components/about/Sustainability"
// import Footer from "@/components/layout/Footer"

export default function AboutPage() {
    return (
        <main className="relative min-h-screen bg-stone-50 selection:bg-amber-500/30 selection:text-amber-900">
            <div className="relative z-10 flex flex-col">
                <AboutHero />
                <HeritageStory />
                <DesignPhilosophy />
                <TheArtisans />
                <Sustainability />
                {/* <Footer /> */}
            </div>
        </main>
    )
}