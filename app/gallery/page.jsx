import GalleryHero from "@/components/gallery/GalleryHero"
import GalleryMasonry from "@/components/gallery/GalleryMasonry"
import GalleryCTA from "@/components/gallery/GalleryCTA"
// import Footer from "@/components/layout/Footer"

export default function GalleryPage() {
    return (
        <main className="relative min-h-screen bg-stone-50 selection:bg-amber-500/30 selection:text-amber-900">
            <div className="relative z-10 flex flex-col">
                <GalleryHero />
                <GalleryMasonry />
                <GalleryCTA />
                {/* <Footer /> */}
            </div>
        </main>
    )
}