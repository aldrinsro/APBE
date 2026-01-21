import { Link } from '@inertiajs/react';

interface Article {
    id: number;
    titre: string;
    contenu: string;
    media_url: string;
    date_publication: string;
    category?: { nom: string };
}

interface Props {
    article: Article;
}

export default function FeaturedArticle({ article }: Props) {
    return (
        <section className="mb-20">
            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/5 border border-gray-100 group flex flex-col lg:flex-row items-stretch min-h-[500px]">
                {/* Image Side */}
                <div className="lg:w-1/2 relative overflow-hidden">
                    <Link href={route('blog.show', article.id)}>
                        <img
                            src={article.media_url}
                            alt={article.titre}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    </Link>
                </div>

                {/* Content Side */}
                <div className="lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white">
                    <div className="flex items-center space-x-4 mb-8">
                        <span className="text-secondary font-bold text-sm uppercase tracking-widest px-4 py-1.5 bg-secondary/10 rounded-full">
                            {article.category?.nom || 'Leadership'}
                        </span>
                        <span className="text-gray-400 text-sm">
                            {new Date(article.date_publication).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-6 leading-tight group-hover:text-secondary transition-colors">
                        <Link href={route('blog.show', article.id)}>
                            {article.titre}
                        </Link>
                    </h2>

                    <p className="text-lg text-gray-500 mb-10 leading-relaxed line-clamp-3">
                        {article.contenu.substring(0, 200).replace(/[#*`]/g, '')}...
                    </p>

                    <div>
                        <Link
                            href={route('blog.show', article.id)}
                            className="inline-block bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transform hover:-translate-y-1 transition-all duration-200 shadow-xl shadow-primary/20"
                        >
                            Lire maintenant
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
