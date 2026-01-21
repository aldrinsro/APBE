import { useState } from 'react';

export default function VideoPresentation() {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <section className="py-24 bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl bg-primary group ring-8 ring-white">
                    {!isPlaying ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-10 transition-transform duration-700 group-hover:scale-105">
                            <div className="absolute inset-0 bg-primary/40 backdrop-blur-[2px]" />
                            <img
                                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1920"
                                className="absolute inset-0 w-full h-full object-cover"
                                alt="Video Poster"
                            />

                            {/* Play Button */}
                            <button
                                onClick={() => setIsPlaying(true)}
                                className="relative z-20 w-24 h-24 bg-secondary text-primary rounded-full flex items-center justify-center text-3xl shadow-2xl hover:scale-110 transition-transform cursor-pointer"
                            >
                                <span className="ml-1">▶</span>
                            </button>

                            <h3 className="relative z-20 mt-8 text-3xl font-black text-white uppercase tracking-tighter">
                                Présentation APBE 2026
                            </h3>
                            <p className="relative z-20 text-white/80 font-medium">Découvrez notre vision en 2 minutes</p>
                        </div>
                    ) : (
                        <div className="absolute inset-0 bg-black">
                            {/* Replace with your real video URL */}
                            <iframe
                                className="w-full h-full"
                                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                                title="APBE Presentation Video"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
