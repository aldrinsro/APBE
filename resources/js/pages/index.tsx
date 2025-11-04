import { Head, Link } from '@inertiajs/react';
import MainLayout from '../layout/MainLayout';
import Footer from '../layout/Footer/Footer';


export default function Index() {
    return (
        <MainLayout>
            <Head title="Accueil - APBE" />

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Bienvenue à l'APBE
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 text-blue-100">
                            Alliance Pastorale des Baptistes de l'Est
                        </p>
                        <p className="text-lg mb-10 text-blue-50 leading-relaxed">
                            Une communauté de pasteurs et d'églises engagés dans la mission de Christ,
                            unis pour servir, équiper et encourager.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/forums"
                                className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
                            >
                                Découvrir nos forums
                            </Link>
                            <Link
                                href="/evenements"
                                className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors border-2 border-white"
                            >
                                Événements à venir
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-white dark:bg-gray-800">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
                        Nos Services
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Forums */}
                        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                                    <path d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Forums</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-4">
                                Échangez avec d'autres pasteurs et leaders sur des sujets théologiques et pastoraux.
                            </p>
                            <Link href="/forums" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                                Accéder aux forums →
                            </Link>
                        </div>

                        {/* Événements */}
                        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                                    <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Événements</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-4">
                                Participez à nos conférences, retraites et rencontres pour grandir ensemble.
                            </p>
                            <Link href="/evenements" className="text-green-600 dark:text-green-400 font-semibold hover:underline">
                                Voir les événements →
                            </Link>
                        </div>

                        {/* Articles */}
                        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                            <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Articles</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-4">
                                Lisez des articles et ressources bibliques pour approfondir votre ministère.
                            </p>
                            <Link href="/articles" className="text-purple-600 dark:text-purple-400 font-semibold hover:underline">
                                Lire les articles →
                            </Link>
                        </div>

                        {/* Offres d'emploi */}
                        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                            <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                                    <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Offres d'Emploi</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-4">
                                Trouvez des opportunités de ministère et d'emploi dans nos églises partenaires.
                            </p>
                            <Link href="/emplois" className="text-orange-600 dark:text-orange-400 font-semibold hover:underline">
                                Voir les offres →
                            </Link>
                        </div>

                        {/* Formation */}
                        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                            <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Formation</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-4">
                                Accédez à des ressources de formation pour développer vos compétences pastorales.
                            </p>
                            <a href="#" className="text-red-600 dark:text-red-400 font-semibold hover:underline">
                                En savoir plus →
                            </a>
                        </div>

                        {/* Ressources */}
                        <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                            <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                                    <path d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Ressources</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-4">
                                Téléchargez des outils pratiques pour enrichir votre ministère quotidien.
                            </p>
                            <a href="#" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">
                                Accéder aux ressources →
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-blue-50 dark:bg-gray-900">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
                        Rejoignez notre communauté
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                        Que vous soyez pasteur, leader d'église ou simplement intéressé par notre mission,
                        nous vous invitons à faire partie de notre communauté.
                    </p>
                    <Link
                        href="/forums"
                        className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                    >
                        S'inscrire maintenant
                    </Link>
                </div>
            </section>

            <Footer />
        </MainLayout>



    );
}
