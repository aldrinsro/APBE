import { useState } from 'react';
import { Link } from '@inertiajs/react';

interface Event {
    id: number;
    name: string;
    type: 'conference' | 'atelier' | 'webinaire';
    date: string;
    location: string;
    description: string;
}

export default function UpcomingEvents() {
    const [selectedType, setSelectedType] = useState<string>('all');

    // Sample data - will be replaced with API data later
    const events: Event[] = [
        {
            id: 1,
            name: 'Innovation & Leadership 2026',
            type: 'conference',
            date: '15 Février 2026',
            location: 'Paris, France',
            description: 'Conférence sur les nouvelles tendances du leadership et de l\'innovation dans les entreprises modernes.'
        },
        {
            id: 2,
            name: 'Atelier: Gestion de Projets Agiles',
            type: 'atelier',
            date: '22 Février 2026',
            location: 'Lyon, France',
            description: 'Workshop pratique sur les méthodologies agiles pour une gestion de projet efficace et collaborative.'
        },
        {
            id: 3,
            name: 'Webinaire: Transformation Digitale',
            type: 'webinaire',
            date: '28 Février 2026',
            location: 'En ligne',
            description: 'Session en ligne dédiée aux stratégies de transformation digitale pour les PME et startups.'
        },
        {
            id: 4,
            name: 'Forum: Networking Professionnel',
            type: 'conference',
            date: '5 Mars 2026',
            location: 'Marseille, France',
            description: 'Grand forum de networking pour connecter les professionnels de différents secteurs d\'activité.'
        },
        {
            id: 5,
            name: 'Atelier: Communication d\'Impact',
            type: 'atelier',
            date: '12 Mars 2026',
            location: 'Toulouse, France',
            description: 'Apprenez à communiquer efficacement et à créer un impact durable dans vos présentations professionnelles.'
        },
        {
            id: 6,
            name: 'Webinaire: Intelligence Artificielle',
            type: 'webinaire',
            date: '18 Mars 2026',
            location: 'En ligne',
            description: 'Découvrez comment l\'IA transforme le monde du travail et comment l\'intégrer dans votre entreprise.'
        }
    ];

    const filteredEvents = selectedType === 'all'
        ? events
        : events.filter(event => event.type === selectedType);

    const getTypeBadgeColor = (type: string) => {
        switch (type) {
            case 'conference':
                return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'atelier':
                return 'bg-primary/10 text-primary border-primary/20';
            case 'webinaire':
                return 'bg-secondary/10 text-secondary border-secondary/20';
            default:
                return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    const getTypeLabel = (type: string) => {
        switch (type) {
            case 'conference':
                return 'Conférence';
            case 'atelier':
                return 'Atelier';
            case 'webinaire':
                return 'Webinaire';
            default:
                return type;
        }
    };

    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-block px-4 py-1.5 bg-amber-50 rounded-full text-amber-700 font-bold text-sm uppercase tracking-widest mb-6">
                        Événements à venir
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 leading-tight">
                        Participez à nos prochains événements
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                        Rejoignez notre communauté lors de conférences, ateliers et webinaires dédiés à l'innovation professionnelle.
                    </p>

                    {/* Filter */}
                    <div className="flex justify-center gap-3 flex-wrap">
                        <button
                            onClick={() => setSelectedType('all')}
                            className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${selectedType === 'all'
                                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Tous
                        </button>
                        <button
                            onClick={() => setSelectedType('conference')}
                            className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${selectedType === 'conference'
                                ? 'bg-secondary text-primary shadow-lg shadow-secondary/30'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Conférences
                        </button>
                        <button
                            onClick={() => setSelectedType('atelier')}
                            className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${selectedType === 'atelier'
                                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Ateliers
                        </button>
                        <button
                            onClick={() => setSelectedType('webinaire')}
                            className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${selectedType === 'webinaire'
                                ? 'bg-secondary text-primary shadow-lg shadow-secondary/30'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Webinaires
                        </button>
                    </div>
                </div>

                {/* Events Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredEvents.map((event) => (
                        <div
                            key={event.id}
                            className="group bg-surface rounded-3xl p-8 hover:bg-white border border-transparent hover:border-secondary/20 transition-all duration-500 shadow-sm hover:shadow-2xl hover:-translate-y-2"
                        >
                            {/* Event Type Badge */}
                            <div className="flex items-center justify-between mb-6">
                                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${getTypeBadgeColor(event.type)}`}>
                                    {getTypeLabel(event.type)}
                                </span>
                            </div>

                            {/* Event Title */}
                            <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors leading-tight">
                                {event.name}
                            </h3>

                            {/* Date & Location */}
                            <div className="space-y-2 mb-6">
                                <div className="flex items-center text-gray-600">
                                    <svg className="w-5 h-5 mr-3 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <span className="font-medium">{event.date}</span>
                                </div>
                                <div className="flex items-center text-gray-600">
                                    <svg className="w-5 h-5 mr-3 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span className="font-medium">{event.location}</span>
                                </div>
                            </div>

                            {/* Description */}
                            <p className="text-gray-600 mb-8 leading-relaxed line-clamp-3">
                                {event.description}
                            </p>

                            {/* Register Button */}
                            <Link
                                href={route('events.index')}
                                className="inline-flex items-center justify-center w-full bg-gradient-to-r from-secondary to-amber-500 text-primary px-6 py-3.5 rounded-xl font-bold hover:from-amber-500 hover:to-secondary transition-all duration-300 shadow-lg shadow-secondary/20 hover:shadow-xl hover:shadow-secondary/30"
                            >
                                S'inscrire
                                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </div>
                    ))}
                </div>

                {/* View All Events Link */}
                <div className="text-center mt-16">
                    <Link
                        href={route('events.index')}
                        className="inline-flex items-center text-primary font-bold text-lg hover:text-secondary transition-colors group"
                    >
                        Voir tous les événements
                        <svg className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
