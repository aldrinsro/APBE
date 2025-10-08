<?php

namespace App\Filament\Resources\Articles\Tables;

use App\Filament\Resources\Articles\ArticleResource;
use App\Models\Blog\Article;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\ViewAction;
use Filament\Actions\DeleteAction;
use Filament\Tables\Table;
use Filament\Actions\Action;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Filters\Filter;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Str;
// Removed incorrect BulkAction import
use Filament\Tables\Actions\BulkAction;

class ArticlesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('medias.chemin')
                    ->label('')
                    ->size(40)
                    ->circular()
                    ->getStateUsing(function ($record) {
                        // Récupère le premier média de type image
                        $media = $record->medias->where('type_media', 'image')->first();
                        return $media ? $media->chemin : null;
                    })
                    ->defaultImageUrl(url('/images/default-article.png')),

                TextColumn::make('titre')
                    ->label('Titre')
                    ->searchable()
                    ->sortable()
                    ->weight('medium')
                    ->description(fn ($record) => Str::limit(strip_tags($record->contenu), 60))
                    ->wrap()
                    ->limit(50),

                TextColumn::make('statut')
                    ->label('Statut')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'publiee' => 'success',
                        'brouillon' => 'warning',
                        'archivee' => 'gray',
                        default => 'gray',
                    })
                    ->icon(fn (string $state): string => match ($state) {
                        'publiee' => 'heroicon-o-check-circle',
                        'brouillon' => 'heroicon-o-pencil',
                        'archivee' => 'heroicon-o-archive-box',
                        default => 'heroicon-o-question-mark-circle',
                    })
                    ->formatStateUsing(fn (string $state) => match ($state) {
                        'publiee' => 'Publiée',
                        'brouillon' => 'Brouillon',
                        'archivee' => 'Archivée',
                        default => $state,
                    }),

                TextColumn::make('created_at')
                    ->label('Créé le')
                    ->dateTime('d/m/Y H:i')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: false),

                TextColumn::make('updated_at')
                    ->label('Modifié le')
                    ->dateTime('d/m/Y H:i')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('medias_count')
                    ->label('Médias')
                    ->counts('medias')
                    ->badge()
                    ->color('info'),
            ])
            ->filters([
                SelectFilter::make('statut')
                    ->label('Statut')
                    ->options([
                        'publiee' => 'Publiée',
                        'brouillon' => 'Brouillon',
                        'archivee' => 'Archivée',
                    ])
                    ->multiple()
                    ->preload(),

                Filter::make('date_publication')
                    ->label('Date de publication')
                    ->form([
                        \Filament\Forms\Components\DatePicker::make('published_from')->label('Du'),
                        \Filament\Forms\Components\DatePicker::make('published_until')->label('Au'),
                    ])
                    ->query(function (Builder $query, array $data): Builder {
                        return $query
                            ->when(
                                $data['published_from'],
                                fn (Builder $query, $date): Builder => $query->whereDate('date_publication', '>=', $date),
                            )
                            ->when(
                                $data['published_until'],
                                fn (Builder $query, $date): Builder => $query->whereDate('date_publication', '<=', $date),
                            );
                    }),

                Filter::make('created_at')
                    ->label('Date de création')
                    ->form([
                        \Filament\Forms\Components\DatePicker::make('created_from')
                            ->label('Du'),
                        \Filament\Forms\Components\DatePicker::make('created_until')
                            ->label('Au'),
                    ])
                    ->query(function (Builder $query, array $data): Builder {
                        return $query
                            ->when(
                                $data['created_from'],
                                fn (Builder $query, $date): Builder => $query->whereDate('created_at', '>=', $date),
                            )
                            ->when(
                                $data['created_until'],
                                fn (Builder $query, $date): Builder => $query->whereDate('created_at', '<=', $date),
                            );
                    }),
            ])
            ->recordActions([
                ViewAction::make()
                    ->label('Voir')
                    ->icon('heroicon-o-eye'),

                EditAction::make()
                    ->label('Modifier')
                    ->icon('heroicon-o-pencil'),
                DeleteAction::make()
                    ->label('Supprimer')
                    ->icon('heroicon-o-trash')


            ])
            ->bulkActions([
                DeleteBulkAction::make()
                    ->label('Supprimer la sélection'),
            ])
            ->emptyStateHeading('Aucun article')
            ->emptyStateDescription('Créez votre premier article pour commencer.')
            ->emptyStateIcon('heroicon-o-document-text')
            ->emptyStateActions([
                Action::make('create')
                    ->label("Créer un article")
                    ->url(ArticleResource::getUrl('create'))
                    ->icon('heroicon-m-plus')
                    ->button(),
            ])
            ->deferLoading()
            ->paginated([5,10, 25, 50, 100])
            ->defaultPaginationPageOption(10);
    }
}
