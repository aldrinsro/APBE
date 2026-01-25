import FeaturedArticle from '@/Components/FeaturedArticle';
import BlogCard from '@/Components/BlogCard';
import AppLayout from '../../Layouts/AppLayout';

interface Article {
    id: number;
    titre: string;
    contenu: string;
    media: string;
    media_url: string;
    date_publication: string;
    category?: { nom: string };
}

interface Props {
    articles: {
        data: Article[];
        links: any;
    };
}

export default function Index({ articles }: Props) {
    const featuredArticle = articles.data[0];
    const otherArticles = articles.data.slice(1);

    return (
        <AppLayout title="Nos Articles">
            <div className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Header with Blue Underline */}
                    <div className="text-center mb-20">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-primary mb-6">
                            Nos derniers articles
                        </h1>
                        <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
                    </div>

                    {/* Featured Article Section */}
                    {featuredArticle && (
                        <FeaturedArticle article={featuredArticle} />
                    )}

                    {/* Other Articles Grid */}
                    {otherArticles.length > 0 && (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {otherArticles.map((article) => (
                                <BlogCard key={article.id} article={article} />
                            ))}
                        </div>
                    )}

                    {/* Empty State */}
                    {articles.data.length === 0 && (
                        <div className="text-center py-32 bg-surface/50 rounded-[3rem] border-4 border-dashed border-gray-100">
                            <div className="text-6xl mb-6">📝</div>
                            <p className="text-gray-500 text-xl font-medium">Aucun article publié pour le moment.</p>
                        </div>
                    )}

                    {/* Pagination Placeholder (if needed) */}
                    {articles.links && articles.data.length > 9 && (
                        <div className="mt-20 flex justify-center">
                            {/* Pagination component would go here */}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
