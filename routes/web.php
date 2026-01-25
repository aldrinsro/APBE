<?php

use App\Http\Controllers\BlogController;
use App\Http\Controllers\EventController;
use App\Models\Blog\Article;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    // Récupérer les 6 derniers articles publiés avec leur catégorie
    $recentArticles = Article::with('category')
        ->where('statut', 'publiee')
        ->orderBy('date_publication', 'desc')
        ->limit(6)
        ->get();

    return Inertia::render('welcome', [
        'recentArticles' => $recentArticles
    ]);
})->name('home');

Route::get('/articles', [BlogController::class, 'index'])->name('blog.index');
Route::get('/articles/{article}', [BlogController::class, 'show'])->name('blog.show');

Route::get('/evenements', [EventController::class, 'index'])->name('events.index');

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');
