import ContactHero from "@/components/contact/ContactHero";
import InquiryForm from "@/components/contact/InquiryForm";
import ContactDetails from "@/components/contact/ContactDetails";
import ArrivalGuide from "@/components/contact/ArrivalGuide";
// import Footer from "@/components/layout/Footer";

export default function ContactPage() {
    return (
        <main className="relative min-h-screen bg-stone-50 dark:bg-stone-950 selection:bg-amber-500/30 selection:text-amber-900">
            <ContactHero />

            {/* The Editorial Two-Column Spread */}
            <section className="relative w-full py-24 md:py-32 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
                    <div className="lg:col-span-7 w-full">
                        <InquiryForm />
                    </div>
                    <div className="lg:col-span-5 w-full sticky top-32">
                        <ContactDetails />
                    </div>
                </div>
            </section>

            {/* The Journey Section */}
            <ArrivalGuide />

            {/* <Footer /> */}
        </main>
    );
}