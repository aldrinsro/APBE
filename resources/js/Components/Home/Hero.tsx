import { Link } from '@inertiajs/react';

export default function Hero() {
    return (
        <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden bg-primary rounded-[3rem] mx-4 mt-4 shadow-2xl">
            {/* Video/Image Background with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary z-10" />
                <img
                    src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1920"
                    className="w-full h-full object-cover opacity-60"
                    alt="APBE Community"
                />

                {/* Optional: Add a real video tag here if you have a local video */}
                {/* <video autoPlay muted loop className="w-full h-full object-cover opacity-50">
                    <source src="/videos/presentation.mp4" type="video/mp4" />
                </video> */}
            </div>

            {/* Content */}
            <div className="relative z-20 text-center px-4 max-w-5xl mx-auto space-y-10">
                <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-sm font-medium">
                    <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="w-6 h-6 rounded-full border-2 border-primary bg-gray-300" />
                        ))}
                    </div>
                    <span className="pl-2">Rejoins plus de 500 membres actifs</span>
                    <span className="text-secondary">★★★★★</span>
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight">
                    Connectez, apprenez et <span className="text-secondary italic">partagez</span> vos projets professionnels
                </h1>

                <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                    Découvrez les prochains événements et lisez nos articles exclusifs sur l'innovation et le management. Rejoignez une communauté de professionnels visionnaires.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                    <Link
                        href={route('events.index')}
                        className="w-full sm:w-auto bg-secondary text-primary px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white transition-all duration-300 transform hover:-translate-y-1 shadow-xl shadow-black/20"
                    >
                        Voir les événements
                    </Link>
                    <Link
                        href={route('blog.index')}
                        className="w-full sm:w-auto bg-transparent border-2 border-white/30 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                    >
                        Lire les articles
                        <span className="ml-2 inline-block">→</span>
                    </Link>
                </div>
            </div>

            {/* Bottom Logos / Partners bar */}
            <div className="absolute bottom-10 left-0 right-0 z-20 overflow-hidden opacity-40">
                <div className="max-w-7xl mx-auto px-8 flex justify-between items-center grayscale invert gap-8 overflow-x-auto whitespace-nowrap scrollbar-hide py-4">
                    <span className="text-2xl font-bold tracking-widest">UNESCO</span>
                    <span className="text-2xl font-bold tracking-widest">OMS</span>
                    <span className="text-2xl font-bold tracking-widest">UNICEF</span>
                    <span className="text-2xl font-bold tracking-widest">MINSEP</span>
                    <span className="text-2xl font-bold tracking-widest">REDOX</span>
                    <span className="text-2xl font-bold tracking-widest">GLOBAL FUND</span>
                </div>
            </div>
        </section>
    );
}
