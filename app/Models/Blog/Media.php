<?php

namespace App\Models\Blog;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Media extends Model
{
    use HasFactory;

    protected $table = 'media';

    protected $fillable = [
        'article_id',
        'nom',
        'type_media',
        'taille',
        'chemin',
        'est_principal',
    ];

    protected $casts = [
        'est_principal' => 'boolean',
    ];

    public function article()
    {
        return $this->belongsTo(Article::class);
    }

    public function getUrlAttribute(): ?string
    {
        if (! $this->chemin) {
            return null;
        }

        return Storage::url($this->chemin);
    }
}
