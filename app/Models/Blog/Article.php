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
        'date_publication',
        'category_id',
    ];

    protected $casts = [
        'date_publication' => 'datetime',
    ];

    /**
     * 🔗 Relation avec les médias associés à l’article
     */
    public function medias()
    {
        return $this->hasMany(Media::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function tags()
    {
        return $this->belongsToMany(Tag::class);
    }

    /**
     * 🔗 Média principal de l’article
     */
    public function mediaPrincipal()
    {
        return $this->hasOne(Media::class)->where('est_principal', true);
    }

    public function getCoverUrlAttribute(): ?string
    {
        $media = $this->medias?->where('type_media', 'image')->first();
        return $media?->url;
    }
}
