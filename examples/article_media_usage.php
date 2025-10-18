<?php

/**
 * Exemples d'utilisation du système de médias pour les articles APBE
 *
 * Avec la colonne 'media' directement dans la table 'articles'
 */

use App\Models\Blog\Article;
use App\Models\Blog\Category;
use Illuminate\Support\Facades\Storage;

// ========================================
// 1. CRÉATION D'UN ARTICLE AVEC MÉDIA
// ========================================

// Créer une catégorie
$category = Category::firstOrCreate(['nom' => 'Actualités']);

// Créer un article avec média
$article = Article::create([
    'titre' => 'Mon article avec image',
    'contenu' => 'Contenu de l\'article...',
    'media' => 'public/articles/mon-image.jpg', // Chemin vers le fichier
    'statut' => 'publiee',
    'date_publication' => now(),
    'category_id' => $category->id,
]);

// ========================================
// 2. RÉCUPÉRATION ET AFFICHAGE
// ========================================

// Vérifier si l'article a un média
if ($article->hasMedia()) {
    echo "L'article a un média : " . $article->media . "\n";
    echo "URL publique : " . $article->media_url . "\n";
    echo "Type de média : " . $article->media_type . "\n";
}

// Vérifier le type de média
if ($article->isImage()) {
    echo "C'est une image !\n";
} elseif ($article->isVideo()) {
    echo "C'est une vidéo !\n";
}

// ========================================
// 3. MISE À JOUR DU MÉDIA
// ========================================

// Changer le média de l'article
$article->update([
    'media' => 'public/articles/nouvelle-image.png'
]);

// Supprimer le média
$article->update([
    'media' => null
]);

// ========================================
// 4. REQUÊTES AVEC MÉDIAS
// ========================================

// Articles avec médias
$articlesWithMedia = Article::whereNotNull('media')->get();

// Articles avec images uniquement
$articlesWithImages = Article::whereNotNull('media')
    ->get()
    ->filter(fn($article) => $article->isImage());

// Articles avec vidéos uniquement
$articlesWithVideos = Article::whereNotNull('media')
    ->get()
    ->filter(fn($article) => $article->isVideo());

// ========================================
// 5. AFFICHAGE HTML SIMPLE
// ========================================

function renderArticleMedia($article) {
    if (!$article->hasMedia()) {
        return '<p>Aucun média</p>';
    }

    $url = $article->media_url;

    if ($article->isImage()) {
        return '<img src="' . e($url) . '" alt="Média" class="w-full h-64 object-cover rounded">';
    } elseif ($article->isVideo()) {
        return '<video controls class="w-full h-64 rounded">
                    <source src="' . e($url) . '" type="video/mp4">
                    Votre navigateur ne supporte pas la vidéo.
                </video>';
    }

    return '<p>Type de média non supporté</p>';
}

// Utilisation
echo renderArticleMedia($article);

// ========================================
// 6. GESTION DES FICHIERS
// ========================================

// Vérifier si le fichier existe
if (Storage::exists($article->media)) {
    echo "Le fichier existe sur le serveur\n";
} else {
    echo "Le fichier n'existe pas sur le serveur\n";
}

// Obtenir la taille du fichier
if (Storage::exists($article->media)) {
    $size = Storage::size($article->media);
    echo "Taille du fichier : " . number_format($size / 1024, 2) . " KB\n";
}

// ========================================
// 7. EXEMPLE D'UTILISATION DANS FILAMENT
// ========================================

/*
// Dans un Resource Filament
Forms\Components\FileUpload::make('media')
    ->label('Média de l\'article')
    ->directory('articles')
    ->acceptedFileTypes(['image/*', 'video/*'])
    ->maxSize(10240) // 10MB max
    ->afterStateUpdated(function ($state, $set) {
        if ($state) {
            $set('media', $state->store('public/articles'));
        }
    })

// Dans un champ d'affichage
Tables\Columns\ImageColumn::make('media')
    ->label('Média')
    ->getStateUsing(fn ($record) => $record->hasMedia() && $record->isImage() ? $record->media : null)
    ->defaultImageUrl(url('/images/default-article.png'))

// Ou pour les vidéos
Tables\Columns\TextColumn::make('media')
    ->label('Média')
    ->formatStateUsing(fn ($record) => $record->isVideo() ? 'Vidéo' : 'Image')
    ->visible(fn ($record) => $record->hasMedia())
*/
