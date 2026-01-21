import AppLayout from '../../Layouts/AppLayout';
import { Link } from '@inertiajs/react';

interface Article {
    id: number;
    titre: string;
    contenu: string;
    media: string;
    media_url: string;
    date_publication: string;
    category?: { nom: string };
    tags?: { id: number, nom: string }[];
}

interface Props {
    article: Article;
    recentArticles: Article[];
}

export default function Show({ article, recentArticles }: Props) {
    return (
        <AppLayout title={article.titre}>
            <article className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Centered Header */}
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        {article.category && (
                            <div className="flex items-center justify-center space-x-2 text-secondary font-bold text-sm uppercase tracking-widest mb-4">
                                <span>{article.category.nom}</span>
                                <span className="text-gray-300">/</span>
                                <span className="text-gray-500 normal-case tracking-normal">
                                    {new Date(article.date_publication).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                </span>
                            </div>
                        )}
                        <h1 className="text-4xl md:text-6xl font-extrabold text-primary leading-tight mb-8">
                            {article.titre}
                        </h1>
                        <p className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto">
                            {article.contenu.substring(0, 150).replace(/[#*`]/g, '')}...
                        </p>
                    </div>

                    {/* Full Width Featured Image */}
                    {article.media_url && (
                        <div className="mb-20 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/10">
                            <img
                                src={article.media_url}
                                alt={article.titre}
                                className="w-full h-auto max-h-[700px] object-cover"
                            />
                        </div>
                    )}

                    <div className="lg:grid lg:grid-cols-12 lg:gap-16">

                        {/* Contenu Principal (Gauche) */}
                        <div className="lg:col-span-8">
                            <div className="prose prose-lg md:prose-xl max-w-none 
                                prose-headings:text-primary prose-headings:font-bold
                                prose-p:text-gray-600 prose-p:leading-relaxed
                                prose-img:rounded-3xl prose-img:shadow-xl
                                prose-a:text-secondary prose-a:font-semibold hover:prose-a:text-primary transition-all
                                prose-blockquote:border-l-4 prose-blockquote:border-secondary prose-blockquote:bg-surface/50 prose-blockquote:p-8 prose-blockquote:rounded-r-2xl prose-blockquote:italic prose-blockquote:text-primary"
                                dangerouslySetInnerHTML={{ __html: article.contenu }}
                            />

                            {article.tags && article.tags.length > 0 && (
                                <div className="mt-16 pt-8 border-t border-gray-100 flex flex-wrap gap-3">
                                    {article.tags.map(tag => (
                                        <span key={tag.id} className="bg-surface text-gray-600 px-5 py-2 rounded-full text-sm font-medium hover:text-primary transition-colors cursor-default">
                                            #{tag.nom}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Sidebar Droite (Articles Récents / Featured Posts) */}
                        <aside className="lg:col-span-4 mt-16 lg:mt-0">
                            <div className="sticky top-28 space-y-12">

                                <div className="space-y-8">
                                    <h3 className="text-sm font-bold text-white bg-primary inline-block px-4 py-2 rounded-md uppercase tracking-wider">
                                        Articles récents
                                    </h3>

                                    <div className="space-y-8">
                                        {recentArticles.map((recent) => (
                                            <Link
                                                key={recent.id}
                                                href={route('blog.show', recent.id)}
                                                className="group block"
                                            >
                                                <div className="flex flex-col sm:flex-row lg:flex-row gap-4 items-center sm:items-start lg:items-center bg-surface/30 p-4 rounded-3xl border border-transparent hover:border-secondary/20 hover:bg-white hover:shadow-xl transition-all duration-300">
                                                    <div className="w-full sm:w-32 lg:w-28 aspect-video sm:aspect-square lg:aspect-square rounded-2xl overflow-hidden shrink-0">
                                                        <img
                                                            src={recent.media_url}
                                                            alt={recent.titre}
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                        />
                                                    </div>
                                                    <div className="flex-1 space-y-2">
                                                        <div className="flex items-center text-[10px] font-bold text-secondary uppercase tracking-widest">
                                                            <span>{recent.category?.nom || 'Article'}</span>
                                                            <span className="mx-2 text-gray-300">•</span>
                                                            <span className="text-gray-400 font-medium">
                                                                {new Date(recent.date_publication).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                            </span>
                                                        </div>
                                                        <h4 className="text-sm font-bold text-primary group-hover:text-secondary line-clamp-2 transition-colors leading-snug">
                                                            {recent.titre}
                                                        </h4>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>

                                {/* Newsletter Card - Redesigned to match image vibe */}
                                <div className="bg-primary rounded-[2.5rem] p-10 text-white shadow-2xl shadow-primary/30 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-32 h-32 bg-secondary opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity"></div>
                                    <h3 className="text-2xl font-bold mb-4 relative z-10">Abonnez-vous à notre newsletter</h3>
                                    <p className="text-gray-400 mb-8 relative z-10 text-sm leading-relaxed">
                                        Recevez les meilleures stratégies et actualités directement dans votre boîte mail chaque semaine.
                                    </p>
                                    <div className="space-y-4 relative z-10">
                                        <input
                                            type="email"
                                            placeholder="votreemail@exemple.com"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                                        />
                                        <button className="w-full bg-white text-primary font-bold py-4 rounded-2xl hover:bg-secondary hover:text-primary transform hover:-translate-y-1 transition-all duration-200">
                                            S'abonner maintenant
                                        </button>
                                    </div>
                                </div>

                            </div>
                        </aside>

                    </div>
                </div>
            </article>
        </AppLayout>
    );
}
