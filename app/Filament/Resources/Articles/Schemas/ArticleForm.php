<?php

namespace App\Filament\Resources\Articles\Schemas;

use Filament\Schemas\Schema;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\HasManyRepeater;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Components\Repeater;

class ArticleForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('titre')
                    ->label('Titre')
                    ->required(),

                Textarea::make('contenu')
                    ->label('Contenu')
                    ->rows(6),

                Select::make('statut')
                    ->label('Statut')
                    ->options([
                        'Publiée' => 'Publiée',
                        'Brouillon' => 'Brouillon',
                        'Archivée' => 'Archivée',
                    ])
                    ->default('Brouillon')
                    ->required(),

                DatePicker::make('date_publication')
                    ->label('Date de publication'),

                // Repeater pour les médias associés
                Repeater::make('medias')
                    ->relationship('medias')
                    ->label('Médias associés')
                    ->schema([
                        TextInput::make('nom')->label('Nom du fichier')->required(),
                        Select::make('type_media')
                            ->label('Type')
                            ->options([
                                'image' => 'Image',
                                'gif' => 'GIF',
                                'video' => 'Vidéo',
                            ])
                            ->required(),
                        TextInput::make('chemin')->label('Chemin du fichier')->required(),
                        Toggle::make('est_principal')->label('Média principal'),
                    ])
                    ->orderable()
                    ->collapsible(),
            ]);
    }
}
