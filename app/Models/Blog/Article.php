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
        'media',
        'statut',
        'date_publication',
        'category_id',
    ];

    protected $casts = [
        'date_publication' => 'datetime',
    ];

    protected $appends = [
        'media_url',
        'media_type',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function tags()
    {
        return $this->belongsToMany(Tag::class);
    }

    /**
     * 🔗 URL publique du média de l'article
     */
    public function getMediaUrlAttribute(): ?string
    {
        if (!$this->media) {
            return null;
        }

        return \Illuminate\Support\Facades\Storage::url($this->media);
    }

    /**
     * 🔗 Vérifie si l'article a un média
     */
    public function hasMedia(): bool
    {
        return !empty($this->media);
    }

    /**
     * 🔗 Type de média basé sur l'extension
     */
    public function getMediaTypeAttribute(): ?string
    {
        if (!$this->media) {
            return null;
        }

        $extension = strtolower(pathinfo($this->media, PATHINFO_EXTENSION));

        $imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'svg'];
        $videoExtensions = ['mp4', 'webm', 'ogg', 'ogv', 'mov', 'm4v', 'avi'];

        if (in_array($extension, $imageExtensions)) {
            return 'image';
        } elseif (in_array($extension, $videoExtensions)) {
            return 'video';
        }

        return 'unknown';
    }

    /**
     * 🔗 Vérifie si le média est une image
     */
    public function isImage(): bool
    {
        return $this->media_type === 'image';
    }

    /**
     * 🔗 Vérifie si le média est une vidéo
     */
    public function isVideo(): bool
    {
        return $this->media_type === 'video';
    }

}
