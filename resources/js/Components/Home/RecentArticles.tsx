import { useState } from 'react';
import { Link } from '@inertiajs/react';

interface Category {
    id: number;
    nom: string;
}

interface Article {
    id: number;
    titre: string;
    contenu: string;
    media: string;
    media_url: string;
    media_type: string;
    date_publication: string;
    category?: Category;
}

interface Props {
    articles: Article[];
}

export default function RecentArticles({ articles = [] }: Props) {
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    // Filter articles by category - only if articles exist
    const filteredArticles = selectedCategory === 'all'
        ? articles
        : articles.filter(article =>
            article.category?.nom.toLowerCase() === selectedCategory.toLowerCase()
        );

    // Get unique categories from articles
    const categories = Array.from(
        new Set(articles.map(article => article.category?.nom).filter(Boolean))
    ) as string[];

    const getCategoryBadgeColor = (categoryName: string) => {
        const name = categoryName.toLowerCase();
        if (name.includes('manage') || name.includes('gestion')) {
            return 'bg-amber-100 text-amber-700 border-amber-200';
        } else if (name.includes('innov') || name.includes('tech')) {
            return 'bg-primary/10 text-primary border-primary/20';
        } else if (name.includes('projet')) {
            return 'bg-secondary/10 text-secondary border-secondary/20';
        }
        return 'bg-gray-100 text-gray-700 border-gray-200';
    };

    // Calculate read time based on content length (approximate)
    const calculateReadTime = (content: string) => {
        const wordsPerMinute = 200;
        const wordCount = content.split(/\s+/).length;
        const minutes = Math.ceil(wordCount / wordsPerMinute);
        return `${minutes} min`;
    };

    // Format date to French format
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    // Extract excerpt from content (first 150 characters)
    const getExcerpt = (content: string) => {
        const plainText = content.replace(/<[^>]*>/g, '').replace(/[#*_\[\]]/g, '');
        return plainText.length > 150
            ? plainText.substring(0, 150) + '...'
            : plainText;
    };

    return (
        <section className="py-24 bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-block px-4 py-1.5 bg-amber-50 rounded-full text-amber-700 font-bold text-sm uppercase tracking-widest mb-6">
                        Articles & Publications
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 leading-tight">
                        Nos derniers articles
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                        Insights et analyses approfondies sur le management, l'innovation et la gestion de projets professionnels.
                    </p>

                    {/* Category Filter */}
                    {categories.length > 0 && (
                        <div className="flex justify-center gap-3 flex-wrap">
                            <button
                                onClick={() => setSelectedCategory('all')}
                                className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${selectedCategory === 'all'
                                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                                    }`}
                            >
                                Tous
                            </button>
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${selectedCategory === category
                                        ? 'bg-secondary text-primary shadow-lg shadow-secondary/30'
                                        : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Articles Grid */}
                {filteredArticles.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredArticles.map((article) => (
                            <Link
                                key={article.id}
                                href={route('blog.show', article.id)}
                                className="group bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
                            >
                                {/* Article Image */}
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={article.media_url || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800'}
                                        alt={article.titre}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                                    {/* Category Badge on Image */}
                                    {article.category && (
                                        <div className="absolute top-4 left-4">
                                            <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border backdrop-blur-md ${getCategoryBadgeColor(article.category.nom)} bg-opacity-90`}>
                                                {article.category.nom}
                                            </span>
                                        </div>
                                    )}

                                    {/* Read Time */}
                                 
                                </div>

                                {/* Article Content */}
                                <div className="p-8">
                                    <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors leading-tight line-clamp-2">
                                        {article.titre}
                                    </h3>

                                    <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                                        {getExcerpt(article.contenu)}
                                    </p>

                                    {/* Date */}
                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                        <div className="flex items-center">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-amber-500 flex items-center justify-center text-white font-bold text-sm">
                                                📝
                                            </div>
                                            <div className="ml-3">
                                                <p className="text-sm font-semibold text-gray-900">APBE</p>
                                                <p className="text-xs text-gray-500">{formatDate(article.date_publication)}</p>
                                            </div>
                                        </div>

                                        {/* Read More Arrow */}
                                        <div className="text-secondary group-hover:translate-x-2 transition-transform">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-32 bg-white rounded-[3rem] border-4 border-dashed border-gray-50 shadow-inner">
                        <div className="text-6xl mb-8">📝</div>
                        <h3 className="text-3xl font-bold text-primary mb-4">Aucun article disponible</h3>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                            Aucun article publié pour le moment. Revenez bientôt pour découvrir nos dernières publications !
                        </p>
                    </div>
                )}

                {/* View All Articles Link */}
                <div className="text-center mt-16">
                    <Link
                        href={route('blog.index')}
                        className="inline-flex items-center text-primary font-bold text-lg hover:text-secondary transition-colors group"
                    >
                        Voir tous les articles
                        <svg className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
