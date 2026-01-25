import { Link } from '@inertiajs/react';

export default function Features() {
    const values = [
        {
            title: "Accompagnement",
            description: "APBE met l’accent sur le soutien des individus dans leur parcours professionnel et entrepreneurial, en leur offrant les outils et l’encadrement nécessaires pour réussir.",
            icon: "🤝",
            color: "bg-surface"
        },
        {
            title: "Engagement",
            description: "En tant que partie intégrante de l’association ICC, APBE s'engage à fournir à ses membres les outils nécessaires pour atteindre leurs objectifs.",
            icon: "🎯",
            color: "bg-amber-50"
        },
        {
            title: "Innovation",
            description: "La plateforme encourage le développement de projets innovants en mettant en avant des solutions adaptées aux défis du marché.",
            icon: "💡",
            color: "bg-primary/5"
        },
        {
            title: "Communauté",
            description: "APBE se définit comme un espace d’entraide et de collaboration, où les individus partagent des connaissances et des opportunités.",
            icon: "🌍",
            color: "bg-surface"
        }
    ];

    return (
        <section className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-block px-4 py-1.5 bg-secondary/10 rounded-full text-secondary font-bold text-sm uppercase tracking-widest mb-6">
                    Nos Valeurs
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 leading-tight max-w-3xl mx-auto">
                    Notre mission: connecter les professionnels et partager les connaissances
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-20 leading-relaxed">
                    APBE est une plateforme dédiée à l'apprentissage, au networking et à l'innovation professionnelle.
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((item) => (
                        <div key={item.title} className="p-10 rounded-[3rem] bg-surface hover:bg-white border border-transparent hover:border-secondary/20 transition-all duration-500 group relative overflow-hidden text-left shadow-sm hover:shadow-2xl">
                            <div className={`w-20 h-20 ${item.color} rounded-2xl flex items-center justify-center text-4xl mb-8 transform group-hover:scale-110 transition-transform duration-500`}>
                                {item.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-primary mb-6 group-hover:text-secondary transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-gray-500 text-lg leading-relaxed mb-8 h-32 overflow-hidden">
                                {item.description}
                            </p>
                            <Link
                                href={route('about')}
                                className="flex items-center text-primary font-bold hover:gap-4 transition-all"
                            >
                                En savoir plus
                                <span className="ml-2">→</span>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}



