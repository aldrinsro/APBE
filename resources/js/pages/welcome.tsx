import AppLayout from '../Layouts/AppLayout';
import Hero from '../Components/Home/Hero';
import Features from '../Components/Home/Features';
import VideoPresentation from '../Components/Home/VideoPresentation';

export default function Welcome() {
    return (
        <AppLayout title="Bienvenue chez APBE">
            {/* Immersive Hero Section */}
            <Hero />

            {/* Video Presentation Section */}
            <VideoPresentation />

            {/* Core Mission Features */}
            <Features />

            {/* Call to Action Section */}
            <section className="py-32 mb-10">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-primary rounded-[3rem] py-20 relative overflow-hidden shadow-2xl shadow-primary/30">
                    <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-64 h-64 bg-secondary opacity-10 rounded-full blur-3xl" />
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-8">Prêt à faire la différence ?</h2>
                        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
                            Chaque don, chaque adhésion et chaque partage compte dans notre lutte pour une communauté meilleure.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-secondary text-primary px-10 py-4 rounded-2xl font-black text-lg hover:opacity-90 transition-opacity shadow-xl shadow-black/20">
                                Faire un don maintenant
                            </button>
                            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-white/20 transition-all">
                                Nous contacter
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}
