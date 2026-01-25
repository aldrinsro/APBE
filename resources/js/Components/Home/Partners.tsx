import { Link } from '@inertiajs/react';

interface Partner {
    id: number;
    name: string;
    logo: string;
    website: string;
}

export default function Partners() {
    const partners: Partner[] = [
        { id: 1, name: 'UNESCO', logo: 'UNESCO', website: 'https://unesco.org' },
        { id: 2, name: 'OMS', logo: 'OMS', website: 'https://who.int' },
        { id: 3, name: 'UNICEF', logo: 'UNICEF', website: 'https://unicef.org' },
        { id: 4, name: 'MINSEP', logo: 'MINSEP', website: '#' },
        { id: 5, name: 'REDOX', logo: 'REDOX', website: '#' },
        { id: 6, name: 'GLOBAL FUND', logo: 'GLOBAL FUND', website: '#' }
    ];

    return (
        <section className="py-24 bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <div className="inline-block px-4 py-1.5 bg-amber-50 rounded-full text-amber-700 font-bold text-sm uppercase tracking-widest mb-10">
                        Nos Partenaires
                    </div>
                    <h3 className="text-3xl md:text-4xl font-extrabold text-primary mb-16">
                        Ils nous font confiance
                    </h3>

                    {/* Partners Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                        {partners.map((partner) => (
                            <a
                                key={partner.id}
                                href={partner.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center justify-center p-6 bg-white rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                            >
                                <span className="text-2xl font-bold tracking-widest text-gray-400 group-hover:text-primary transition-colors">
                                    {partner.logo}
                                </span>
                            </a>
                        ))}
                    </div>

                    {/* Partnership CTA */}
                    <div className="mt-16">
                        <Link
                            href="#"
                            className="inline-flex items-center text-primary font-bold text-lg hover:text-secondary transition-colors group"
                        >
                            Devenir partenaire
                            <svg className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
