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
		Schema::create('media', function (Blueprint $table) {
            $table->id();
			$table->foreignId('article_id')->constrained()->onDelete('cascade');
            $table->string('nom');
			$table->enum('type_media', ['video', 'gif', 'image']);
			$table->unsignedBigInteger('taille');
            $table->string('chemin');
            $table->timestamps();
			$table->index('article_id');
        });
    }

    /**
     * Reverse the migrations.
     */
	public function down(): void
	{
		Schema::table('media', function (Blueprint $table) {
			$table->dropIndex(['article_id']);
		});
		Schema::dropIfExists('media');
	}
};
