<?php

namespace App\Filament\Resources\Articles\Schemas;

use Filament\Schemas\Schema;
use Filament\Infolists\Components\TextEntry;
use Filament\Infolists\Components\ImageEntry;
use Filament\Infolists\Components\ViewEntry;
use Filament\Infolists\Components\RepeatableEntry;

class ArticleInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextEntry::make('titre')
                    ->label('Titre : ')
                    ->weight('bold')
                    ->size('lg'),

                ImageEntry::make('media')
                    ->label('Média de l\'article')
                    ->getStateUsing(function ($record) {
                        if (!$record->hasMedia()) {
                            return null;
                        }

                        // Pour les images, retourner le chemin direct
                        if ($record->isImage()) {
                            return $record->media;
                        }

                        // Pour les vidéos, ne pas afficher dans ImageEntry
                        return null;
                    })
                    ->height(300)
                    ->width(400)
                    ->visible(fn ($record) => $record->hasMedia() && $record->isImage()),

                TextEntry::make('video_media')
                    ->label('Vidéo de l\'article')
                    ->formatStateUsing(function ($record) {
                        if (!$record->hasMedia() || !$record->isVideo()) {
                            return null;
                        }

                        $url = $record->media_url;
                        if (!$url) {
                            return '<p class="text-red-500 italic">Fichier vidéo non trouvé</p>';
                        }

                        $extension = strtolower(pathinfo($record->media, PATHINFO_EXTENSION));
                        $videoMimes = [
                            'mp4' => 'video/mp4',
                            'webm' => 'video/webm',
                            'ogg' => 'video/ogg',
                            'ogv' => 'video/ogg',
                            'mov' => 'video/quicktime',
                            'm4v' => 'video/x-m4v',
                        ];
                        $mime = $videoMimes[$extension] ?? 'video/mp4';

                        return '<video controls class="w-full max-w-md h-64 rounded shadow-lg">' .
                               '<source src="' . e($url) . '" type="' . e($mime) . '">' .
                               'Votre navigateur ne supporte pas la lecture vidéo.' .
                               '</video>';
                    })
                    ->html()
                    ->visible(fn ($record) => $record->hasMedia() && $record->isVideo()),

                TextEntry::make('statut')
                    ->label('Statut')
                    ->formatStateUsing(fn ($state) => match ($state) {
                        'publiee' => 'Publiée',
                        'brouillon' => 'Brouillon',
                        'archivee' => 'Archivée',
                        default => (string) $state,
                    }),

                TextEntry::make('category.nom')
                    ->label('Catégorie')
                    ->placeholder('—'),

                TextEntry::make('tags')
                    ->label('Tags')
                    ->getStateUsing(fn ($record) => ($record->tags?->pluck('nom')->implode(', ')) ?: '—'),

                TextEntry::make('date_publication')
                    ->label('Publié le')
                    ->dateTime('d/m/Y H:i')
                    ->visible(fn ($record) => $record->statut === 'publiee'),

                TextEntry::make('contenu')
                    ->label('Contenu')
                    ->markdown()
                    ->columnSpanFull(),

            ]);
    }
}
