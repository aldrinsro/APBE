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

export default function BlogCard({ article }: Props) {
    return (
        <article className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-gray-100 p-4">
            <Link href={route('blog.show', article.id)}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                    {article.media_url ? (
                        <img
                            src={article.media_url}
                            alt={article.titre}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                    ) : (
                        <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                            <svg className="w-12 h-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                    )}
                </div>

                <div className="px-4 pb-4">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-secondary font-bold text-xs uppercase tracking-widest">
                            {article.category?.nom || 'Article'}
                        </span>
                        <span className="text-gray-400 text-xs">
                            {new Date(article.date_publication).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </span>
                    </div>

                    <h3 className="text-xl font-bold text-primary mb-4 leading-tight group-hover:text-secondary transition-colors line-clamp-2">
                        {article.titre}
                    </h3>

                    <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                        {article.contenu.substring(0, 120).replace(/[#*`]/g, '')}...
                    </p>
                </div>
            </Link>
        </article>
    );
}
