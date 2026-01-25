interface TeamMember {
    name: string;
    roles: string[];
}

export default function Team() {
    const teamMembers: TeamMember[] = [
        {
            name: 'ONDO Edouard',
            roles: ['Ingénieur Procédés', 'Conférencier']
        },
        {
            name: 'MOUNTOU Felix',
            roles: ['Juriste en droit des affaires']
        },
        {
            name: 'ONTSIRA Ghisse',
            roles: ['Doctorant en Intelligence artificiel', 'Formateur', 'Conférencier', 'Ecrivain']
        },
        {
            name: 'HOUENOU Paul',
            roles: ['Ingénieur en Cybersécurité']
        }
    ];

    return (
        <section className="py-24 bg-gradient-to-b from-white to-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 relative">
                    {/* Decorative Element */}
                    <div className="absolute -top-10 left-1/4 hidden lg:block opacity-20">
                        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10 50C10 27.9086 27.9086 10 50 10C72.0914 10 90 27.9086 90 50" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
                        </svg>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 leading-tight relative z-10">
                        <span className="text-secondary mr-2">Notre équipe</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center text-center p-8 rounded-[2rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group"
                        >
                            <div className="mb-8 relative">
                                <div className="w-24 h-24 rounded-3xl bg-surface flex items-center justify-center group-hover:bg-primary transition-colors duration-500 transform group-hover:rotate-6">
                                    <svg className="w-12 h-12 text-primary group-hover:text-white transition-colors duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                {/* Decorative dot */}
                                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary rounded-lg border-4 border-white"></div>
                            </div>

                            <h3 className="text-xl font-black text-primary mb-4 leading-tight group-hover:text-secondary transition-colors duration-300">
                                {member.name}
                            </h3>

                            <div className="space-y-3">
                                {member.roles.map((role, roleIndex) => (
                                    <div key={roleIndex} className="flex flex-col items-center">
                                        <p className="text-gray-500 font-semibold text-sm uppercase tracking-wider">
                                            {role}
                                        </p>
                                        {roleIndex < member.roles.length - 1 && (
                                            <div className="h-1 w-6 bg-secondary/30 rounded-full mt-3"></div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
