import AppLayout from '@/Layouts/AppLayout';
import Features from '@/Components/Home/Features';

export default function About() {
    return (
        <AppLayout title="À propos - APBE">
            <div className="pt-24 pb-12 bg-primary">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <h1 className="text-4xl md:text-6xl font-black mb-6">À propos de l'APBE</h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Découvrez notre mission, nos valeurs et notre engagement pour l'excellence professionnelle.
                    </p>
                </div>
            </div>

            {/* Features / Values Section - Good fit for About page too */}
            <Features />

            <section className="py-20 bg-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-primary mb-6">Notre Histoire</h2>
                            <p className="text-gray-600 mb-4 leading-relaxed">
                                L'Association des Professionnels pour le Bien-Être de l'Église (APBE) est née d'une vision commune : rassembler les talents et les compétences au service d'une mission plus grande.
                            </p>
                            <p className="text-gray-600 mb-4 leading-relaxed">
                                Depuis notre création, nous nous efforçons de créer des ponts entre le monde professionnel et spirituel, en favorisant l'innovation, l'éthique et le développement personnel.
                            </p>
                        </div>
                        <div className="rounded-3xl overflow-hidden shadow-xl h-80 relative">
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                                alt="Team working"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}
