<?php

namespace App\Filament\Resources\Articles\Schemas;

use Filament\Schemas\Schema;
use Filament\Infolists\Components\TextEntry;
use Filament\Infolists\Components\ImageEntry;
use Filament\Infolists\Components\RepeatableEntry;
// Storage lookups moved to model accessors to avoid heavy closures

class ArticleInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                ImageEntry::make('cover_url')
                    ->label('')
                    ->columnSpanFull()
                    ->visible(fn ($record) => (bool) $record->cover_url),

                TextEntry::make('titre')
                    ->label('')
                    ->weight('bold')
                    ->size('lg'),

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
