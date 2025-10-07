<?php

namespace App\Filament\Resources\Articles\Tables;

use App\Filament\Resources\Articles\ArticleResource;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\ViewAction;
use Filament\Tables\Table;
use Filament\Actions\Action;

class ArticlesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                // Vos colonnes...
            ])
            ->filters([
                //
            ])
            ->recordActions([
                ViewAction::make(),
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ])
            // CORRECTION - Utilisez les méthodes spécifiques :
            ->emptyStateHeading('Aucun article')
            ->emptyStateDescription('Créez votre premier article pour commencer.')
            ->emptyStateIcon('heroicon-o-document-text')
            ->emptyStateActions([
                Action::make('create')
                ->label("Créer un article")
                ->url(ArticleResource::getUrl('create'))
                ->icon('heroicon-m-plus')
                ->button(),
            ]);
    }
}