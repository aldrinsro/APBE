import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';

interface Testimonial {
    id: number;
    name: string;
    title: string;
    company: string;
    content: string;
    rating: number;
    avatar: string;
}

interface Partner {
    id: number;
    name: string;
    logo: string;
    website: string;
}

export default function TestimonialsPartners() {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    const testimonials: Testimonial[] = [
        {
            id: 1,
            name: 'Dr. Sophie Lemaire',
            title: 'Directrice Innovation',
            company: 'TechCorp France',
            content: 'Les événements APBE sont une source d\'inspiration incroyable. J\'y ai rencontré des professionnels exceptionnels et découvert des approches innovantes qui ont transformé notre organisation.',
            rating: 5,
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
        },
        {
            id: 2,
            name: 'Marc Dubois',
            title: 'CEO',
            company: 'StartupLab',
            content: 'La qualité des conférences et des ateliers est remarquable. APBE m\'a permis de développer mon réseau professionnel et d\'accéder à des ressources précieuses pour mon entreprise.',
            rating: 5,
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150'
        },
        {
            id: 3,
            name: 'Claire Martinez',
            title: 'Chef de Projet Digital',
            company: 'MediaGroup',
            content: 'Les articles publiés par APBE sont d\'une grande qualité. Ils m\'aident à rester à jour sur les tendances du management et à appliquer de nouvelles méthodologies dans mes projets.',
            rating: 5,
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150'
        },
        {
            id: 4,
            name: 'Thomas Renard',
            title: 'Responsable RH',
            company: 'InnovHub',
            content: 'Participer aux webinaires APBE a été un véritable game-changer pour notre équipe. Les intervenants sont des experts reconnus et les échanges sont toujours enrichissants.',
            rating: 5,
            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
        }
    ];

    const partners: Partner[] = [
        { id: 1, name: 'UNESCO', logo: 'UNESCO', website: 'https://unesco.org' },
        { id: 2, name: 'OMS', logo: 'OMS', website: 'https://who.int' },
        { id: 3, name: 'UNICEF', logo: 'UNICEF', website: 'https://unicef.org' },
        { id: 4, name: 'MINSEP', logo: 'MINSEP', website: '#' },
        { id: 5, name: 'REDOX', logo: 'REDOX', website: '#' },
        { id: 6, name: 'GLOBAL FUND', logo: 'GLOBAL FUND', website: '#' }
    ];

    // Auto-scroll testimonials
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [testimonials.length]);

    return (
        <section className="py-24 bg-gradient-to-b from-white to-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Testimonials Section */}
                <div className="mb-24">
                    <div className="text-center mb-16">
                        <div className="inline-block px-4 py-1.5 bg-amber-50 rounded-full text-amber-600 font-bold text-sm uppercase tracking-widest mb-6">
                            Témoignages
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 leading-tight">
                            Ce qu'ils disent de nous
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Découvrez les retours de professionnels qui ont participé à nos événements et lu nos publications.
                        </p>
                    </div>

                    {/* Testimonial Carousel */}
                    <div className="relative max-w-4xl mx-auto">
                        <div className="bg-white rounded-[3rem] p-12 md:p-16 shadow-2xl border border-gray-100 min-h-[400px] flex flex-col justify-center">
                            {/* Stars Rating */}
                            <div className="flex justify-center mb-8">
                                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                                    <svg key={i} className="w-8 h-8 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Quote */}
                            <blockquote className="text-center mb-10">
                                <p className="text-2xl md:text-3xl text-gray-700 leading-relaxed italic font-light">
                                    "{testimonials[currentTestimonial].content}"
                                </p>
                            </blockquote>

                            {/* Author */}
                            <div className="flex flex-col items-center">
                                <img
                                    src={testimonials[currentTestimonial].avatar}
                                    alt={testimonials[currentTestimonial].name}
                                    className="w-20 h-20 rounded-full border-4 border-primary shadow-lg mb-4"
                                />
                                <h4 className="text-xl font-bold text-primary">
                                    {testimonials[currentTestimonial].name}
                                </h4>
                                <p className="text-gray-600 font-medium">
                                    {testimonials[currentTestimonial].title}
                                </p>
                                <p className="text-gray-500 text-sm">
                                    {testimonials[currentTestimonial].company}
                                </p>
                            </div>
                        </div>

                        {/* Navigation Dots */}
                        <div className="flex justify-center mt-8 gap-3">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentTestimonial(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentTestimonial
                                        ? 'bg-primary w-8'
                                        : 'bg-gray-300 hover:bg-gray-400'
                                        }`}
                                    aria-label={`Témoignage ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Partners Section */}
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
