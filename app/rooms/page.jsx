import RoomsHero from "@/components/rooms/RoomsHero"
import SuiteShowcase from "@/components/rooms/SuiteShowcase"
import SignatureInclusions from "@/components/rooms/SignatureInclusions"
import BookingBanner from "@/components/rooms/BookingBanner"
// import Footer from "@/components/layout/Footer"

export default function RoomsPage() {
    return (
        <main className="relative min-h-screen bg-stone-50 selection:bg-amber-500/30 selection:text-amber-900">
            <div className="relative z-10 flex flex-col">
                <RoomsHero />
                <SuiteShowcase />
                <SignatureInclusions />
                <BookingBanner />
                {/* <Footer /> */}
            </div>
        </main>
    )
}