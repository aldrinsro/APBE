<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
		Schema::create('articles', function (Blueprint $table) {
			$table->id();
			$table->foreignId('category_id')->nullable()->constrained('categories')->nullOnDelete();
			$table->string('titre');
			$table->text('contenu');
			$table->string('media')->nullable(); // Chemin vers le fichier média (image ou vidéo)
			$table->enum('statut', ['publiee', 'brouillon', 'archivee'])->default('brouillon');
			$table->timestamp('date_publication')->nullable();
			$table->timestamps();
			$table->softDeletes();
			$table->index(['statut', 'date_publication']);
		});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
		Schema::table('articles', function (Blueprint $table) {
			$table->dropIndex(['statut', 'date_publication']);
		});
		Schema::dropIfExists('articles');
    }
};
