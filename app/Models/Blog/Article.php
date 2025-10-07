<?php

namespace App\Models\Blog;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasFactory;

    protected $table = 'articles';

    protected $fillable = [
        'titre',
        'contenu',
        'statut',
        'date_creation',
        'date_publication',
    ];

    protected $casts = [
        'date_creation' => 'datetime',
        'date_publication' => 'datetime',
    ];

    /**
     * 🔗 Relation avec les médias associés à l’article
     */
    public function medias()
    {
        return $this->hasMany(Media::class);
    }

    /**
     * 🔗 Média principal de l’article
     */
    public function mediaPrincipal()
    {
        return $this->hasOne(Media::class)->where('est_principal', true);
    }
}
