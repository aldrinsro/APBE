<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Blog\Article;
use App\Models\Blog\Category;

class ArticleMediaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Créer une catégorie si elle n'existe pas
        $category = Category::firstOrCreate([
            'nom' => 'Actualités'
        ]);

        // Créer des articles de test avec médias
        $articles = [
            [
                'titre' => 'Article avec image',
                'contenu' => 'Ceci est un article de test avec une image.',
                'media' => 'public/articles/test-image.svg',
                'statut' => 'publiee',
                'date_publication' => now(),
            ],
            [
                'titre' => 'Article avec vidéo',
                'contenu' => 'Ceci est un article de test avec une vidéo.',
                'media' => 'public/articles/video-test.mp4',
                'statut' => 'publiee',
                'date_publication' => now(),
            ],
            [
                'titre' => 'Article sans média',
                'contenu' => 'Ceci est un article de test sans média.',
                'media' => null,
                'statut' => 'brouillon',
                'date_publication' => null,
            ],
        ];

        foreach ($articles as $articleData) {
            $articleData['category_id'] = $category->id;
            Article::create($articleData);
        }

        $this->command->info('Articles avec médias créés avec succès !');
    }
}
