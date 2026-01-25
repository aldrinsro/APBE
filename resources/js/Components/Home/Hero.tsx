import { Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
    const images = [
        "/images/carrousels/20250426121428_IMG_5687.JPG",
        "/images/carrousels/20250426133851_IMG_0072.JPG",
        "/images/carrousels/20250426135112_IMG_0094.JPG",
        "/images/carrousels/20250426142417_IMG_0144.JPG",
        "/images/carrousels/20250426181045_IMG_0292.JPG",
        "/images/carrousels/20250426181557_IMG_0304.JPG",
        "/images/carrousels/20250426214339_IMG_0580.JPG",
        "/images/carrousels/IMG_8376.JPG"
    ];

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <section
            ref={containerRef}
            className="relative h-[90vh] min-h-[600px] md:min-h-[775px] flex items-center justify-center overflow-hidden bg-primary rounded-[2rem] md:rounded-[3rem] mx-2 md:mx-4 mt-4 shadow-2xl pb-12 md:pb-20"
        >
            {/* Parallax Background */}
            <motion.div
                style={{ y, scale, opacity }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary z-10" />

                {images.map((image, index) => (
                    <img
                        key={image}
                        src={image}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-60' : 'opacity-0'
                            }`}
                        alt={`APBE Community moment ${index + 1}`}
                    />
                ))}
            </motion.div>

            {/* Content with Animation */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative z-20 text-center px-4 max-w-5xl mx-auto space-y-10"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-sm font-medium"
                >
                    <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="w-6 h-6 rounded-full border-2 border-primary bg-gray-300" />
                        ))}
                    </div>
                    <span className="pl-2">Rejoignez notre communauté membres</span>
                </motion.div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
                    Connectez, apprenez et <span className="text-secondary italic">partagez</span> vos projets professionnels
                </h1>

                <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                    Découvrez les prochains événements et lisez nos articles sur les projets professionnels.
                    Rejoignez une communauté de réseautage et de partage.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 pt-4 w-full md:w-auto px-4 md:px-0">
                    <Link
                        href={route('events.index')}
                        className="w-full sm:w-auto bg-secondary text-primary px-6 py-4 md:px-10 md:py-5 rounded-xl md:rounded-2xl font-bold text-base md:text-lg hover:bg-white transition-all duration-300 transform hover:-translate-y-1 shadow-xl shadow-black/20"
                    >
                        Voir les événements
                    </Link>
                    <Link
                        href={route('blog.index')}
                        className="w-full sm:w-auto bg-transparent border-2 border-white/30 text-white px-6 py-4 md:px-10 md:py-5 rounded-xl md:rounded-2xl font-bold text-base md:text-lg hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                    >
                        Lire les articles
                        <span className="ml-2 inline-block">→</span>
                    </Link>
                </div>
            </motion.div>
        </section>
    );
}
