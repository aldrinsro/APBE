<?php

namespace App\Models\Blog;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Media extends Model
{
    use HasFactory;

    protected $table = '_media';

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
}
