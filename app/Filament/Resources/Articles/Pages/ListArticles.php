<?php

namespace App\Filament\Resources\Articles\Pages;

use App\Filament\Resources\Articles\ArticleResource;
use Filament\Actions\CreateAction;
use Filament\Actions\Action;
use Filament\Resources\Pages\ListRecords;

class ListArticles extends ListRecords
{
    protected static string $resource = ArticleResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
            Action::make('publish')
                ->label('Publier')
                ->icon('heroicon-o-check-circle')
                ->color('success')
                ->requiresConfirmation()
                ->action(function () {
                    $this->getSelectedTableRecords()->each(fn ($record) => 
                        $record->update(['statut' => 'Publiée'])
                    );
                    $this->notification()->success('Les articles ont été publiés');
                })
                ->visible(fn(): bool => $this->getSelectedTableRecords()->count() > 0),

            Action::make('draft')
                ->label('Mettre en brouillon')
                ->icon('heroicon-o-pencil')
                ->color('warning')
                ->requiresConfirmation()
                ->action(function () {
                    $this->getSelectedTableRecords()->each(fn ($record) => 
                        $record->update(['statut' => 'Brouillon'])
                    );
                    $this->notification()->success('Les articles ont été mis en brouillon');
                })
                ->visible(fn(): bool => $this->getSelectedTableRecords()->count() > 0),
        ];
    }
}
