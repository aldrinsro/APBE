<?php

namespace App\Filament\Resources\Articles\Schemas;

use Filament\Schemas\Schema;
use Filament\Infolists\Components\TextEntry;
use Filament\Infolists\Components\ImageEntry;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Group;
use Filament\Schemas\Components\Grid;

class ArticleInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make()
                    ->schema([
                        Grid::make(3) // Utilisation d'une grille de 3 colonnes pour remplacer le Split
                            ->schema([
                                Group::make([
                                    TextEntry::make('titre')
                                        ->hiddenLabel()
                                        ->weight('bold')
                                        ->size('lg')
                                        ->extraAttributes(['class' => 'mb-4']),

                                    ImageEntry::make('media')
                                        ->hiddenLabel()
                                        ->disk('public')
                                        ->height(400)
                                        ->width('100%')
                                        ->extraImgAttributes([
                                            'class' => 'rounded-xl shadow-sm object-contain w-full max-h-[500px] bg-gray-50',
                                        ])
                                        ->visible(fn ($record) => $record->hasMedia() && $record->isImage()),

                                    TextEntry::make('video_media')
                                        ->hiddenLabel()
                                        ->formatStateUsing(function ($record) {
                                            if (!$record->hasMedia() || !$record->isVideo()) {
                                                return null;
                                            }

                                            $url = $record->media_url;
                                            $extension = strtolower(pathinfo($record->media, PATHINFO_EXTENSION));
                                            $videoMimes = ['mp4' => 'video/mp4', 'webm' => 'video/webm', 'ogg' => 'video/ogg', 'ogv' => 'video/ogg', 'mov' => 'video/quicktime', 'm4v' => 'video/x-m4v'];
                                            $mime = $videoMimes[$extension] ?? 'video/mp4';

                                            return '<video controls class="w-full max-w-4xl h-auto rounded-xl shadow-lg">' .
                                                   '<source src="' . e($url) . '" type="' . e($mime) . '">' .
                                                   'Votre navigateur ne supporte pas la lecture vidéo.' .
                                                   '</video>';
                                        })
                                        ->html()
                                        ->visible(fn ($record) => $record->hasMedia() && $record->isVideo()),
                                ])->columnSpan(2), // 2 colonnes pour le contenu principal

                                Group::make([
                                    Grid::make(1)
                                        ->schema([
                                            TextEntry::make('statut')
                                                ->label('Statut')
                                                ->badge()
                                                ->color(fn (string $state): string => match ($state) {
                                                    'publiee' => 'success',
                                                    'brouillon' => 'warning',
                                                    'archivee' => 'gray',
                                                    default => 'gray',
                                                }),

                                            TextEntry::make('category.nom')
                                                ->label('Catégorie')
                                                ->icon('heroicon-o-tag')
                                                ->placeholder('—'),

                                            TextEntry::make('tags')
                                                ->label('Tags')
                                                ->icon('heroicon-o-hashtag')
                                                ->getStateUsing(fn ($record) => ($record->tags?->pluck('nom')->implode(', ')) ?: '—'),

                                            TextEntry::make('date_publication')
                                                ->label('Publication')
                                                ->icon('heroicon-o-calendar')
                                                ->dateTime('d/m/Y H:i')
                                                ->visible(fn ($record) => $record->statut === 'publiee'),
                                        ]),
                                ])->columnSpan(1), // 1 colonne pour les métadonnées
                            ]),
                    ]),

                Section::make('Contenu de l\'article')
                    ->collapsible()
                    ->schema([
                        TextEntry::make('contenu')
                            ->hiddenLabel()
                            ->markdown(),
                    ]),
            ]);
    }
}
