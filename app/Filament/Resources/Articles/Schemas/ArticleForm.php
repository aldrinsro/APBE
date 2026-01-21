<?php

namespace App\Filament\Resources\Articles\Schemas;

use Filament\Schemas\Schema;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\MarkdownEditor;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\MultiSelect;
use Filament\Forms\Components\FileUpload;
use App\Models\Blog\Category;
use App\Models\Blog\Tag;

class ArticleForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('titre')
                    ->label('Titre')
                    ->placeholder('Ex: Assemblée de prière du dimanche')
                    ->required()
                    ->minLength(3)
                    ->maxLength(150)
                    ->autofocus(),

                Select::make('statut')
                    ->label('Statut')
                    ->options([
                        'publiee' => 'Publiée',
                        'brouillon' => 'Brouillon',
                        'archivee' => 'Archivée',
                    ])
                    ->default('brouillon')
                    ->native(false)
                    ->required()
                    ->live()
                    ->afterStateUpdated(function ($state, $set, $get) {
                        if ($state === 'publiee' && empty($get('date_publication'))) {
                            $set('date_publication', now());
                        }
                        if ($state !== 'publiee') {
                            $set('date_publication', null);
                        }
                    }),

                DatePicker::make('date_publication')
                    ->label('Date de publication')
                    ->native(false)
                    ->seconds(false)
                    ->visible(fn ($get) => $get('statut') === 'publiee')
                    ->helperText("Visible lorsque l'article est publié"),

                Select::make('category_id')
                    ->label('Catégorie')
                    ->relationship('category', 'nom')
                    ->searchable()
                    ->preload()
                    ->native(false)
                    ->createOptionForm([
                        TextInput::make('nom')
                            ->label('Nom')
                            ->required()
                            ->maxLength(100),
                    ])
                    ->createOptionUsing(function (array $data) {
                        return Category::create($data)->getKey();
                    })
                    ->helperText('Choisissez ou créez une catégorie.'),

                MultiSelect::make('tags')
                    ->label('Tags')
                    ->relationship('tags', 'nom')
                    ->preload()
                    ->searchable()
                    ->createOptionForm([
                        TextInput::make('nom')
                            ->label('Nom')
                            ->required()
                            ->maxLength(50),
                    ])
                    ->createOptionUsing(function (array $data) {
                        return Tag::create($data)->getKey();
                    })
                    ->helperText('Ajoutez des mots-clés pour faciliter la recherche.'),

                FileUpload::make('media')
                    ->label('Média (Image ou Vidéo)')
                    ->disk('public')
                    ->directory('articles')
                    ->visibility('public')
                    ->acceptedFileTypes(['image/*', 'video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'])
                    ->maxSize(15360) // 15MB
                    ->imagePreviewHeight('200')
                    ->downloadable()
                    ->openable()
                    ->previewable(true)
                    ->panelLayout('integrated')
                    ->helperText('Images (JPG, PNG, GIF, WebP) ou Vidéos (MP4, WebM, OGG, MOV) - max 15MB')
                    ->columnSpanFull(),

                MarkdownEditor::make('contenu')
                    ->label('Contenu')
                    ->toolbarButtons([
                        ['bold', 'italic', 'strike', 'link'],
                        ['heading'],
                        ['blockquote', 'codeBlock', 'bulletList', 'orderedList'],
                        ['table', 'attachFiles'],
                        ['undo', 'redo'],
                    ])
                    ->fileAttachmentsDisk('public')
                    ->fileAttachmentsDirectory('articles/attachments')
                    ->helperText('Rédigez le contenu de votre article.'),
            ]);
    }
}
