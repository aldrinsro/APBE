<?php

namespace App\Filament\Resources\Articles\Schemas;

use Filament\Schemas\Schema;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\MarkdownEditor;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\FileUpload;

class ArticleForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('titre')
                    ->label('Titre')
                    ->required(),

                MarkdownEditor::make('contenu')
                    ->toolbarButtons([
                                ['bold', 'italic', 'strike', 'link'],
                                ['heading'],
                                ['blockquote', 'codeBlock', 'bulletList', 'orderedList'],
                                ['table', 'attachFiles'],
                                ['undo', 'redo'],]),

                Select::make('statut')
                    ->label('Statut')
                    ->options([
                        'Publiée' => 'Publiée',
                        'Brouillon' => 'Brouillon',
                        'Archivée' => 'Archivée',
                    ])
                    ->default('Brouillon')
                    ->required(),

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
                        FileUpload::make('chemin')
                        ->label('Chemin du fichier')
                        ->required()
                        ->visibility('public')
                        ->previewable(true)
                        ->panelLayout('integrated')
                        ->helperText('Images (GIF, JPG, PNG, WebP) et Vidéos (MP4, MOV, AVI) - max 15MB')
                        ->afterStateUpdated(function ($state, $set, $get) {
                                // Calculer la taille automatiquement quand un fichier est uploadé
                                if ($state) {
                                    try {
                                        $filePath = storage_path('app/public/' . $state);
                                        if (file_exists($filePath)) {
                                            $fileSize = filesize($filePath);
                                            $set('taille', $fileSize);
                                        }
                                    } catch (\Exception $e) {
                                        $set('taille', 0);
                                    }
                                }
                            }),
                        TextInput::make('taille')
                        ->label('Taille (octets)')
                        ->numeric()
                        ->default(0)
                        ->required()
                        ->disabled() // Rendre le champ non modifiable
                        ->dehydrated() // Garder la valeur lors de la sauvegarde
                        ->helperText('Calculée automatiquement'),
                        ])
                    ->orderable()
                    ->collapsible(),
            ]);
    }
}
