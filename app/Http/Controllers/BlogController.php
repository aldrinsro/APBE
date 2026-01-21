<?php

namespace App\Http\Controllers;

use App\Models\Blog\Article;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BlogController extends Controller
{
    public function index()
    {
        $articles = Article::with(['category', 'tags'])
            ->where('statut', 'publiee')
            ->orderBy('date_publication', 'desc')
            ->paginate(9);

        return Inertia::render('Blog/Index', [
            'articles' => $articles
        ]);
    }

    public function show(Article $article)
    {
        if ($article->statut !== 'publiee') {
            abort(404);
        }

        $article->contenu = \Illuminate\Support\Str::markdown($article->contenu);

        $recentArticles = Article::where('statut', 'publiee')
            ->where('id', '!=', $article->id)
            ->orderBy('date_publication', 'desc')
            ->limit(5)
            ->get();

        return Inertia::render('Blog/Show', [
            'article' => $article->load(['category', 'tags']),
            'recentArticles' => $recentArticles
        ]);
    }
}
