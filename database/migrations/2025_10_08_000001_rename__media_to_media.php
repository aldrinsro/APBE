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
		if (Schema::hasTable('_media') && ! Schema::hasTable('media')) {
			Schema::rename('_media', 'media');
		}
		// Ne pas créer d'index ici pour éviter les conflits SQLite
	}

	/**
	 * Reverse the migrations.
	 */
	public function down(): void
	{
		if (Schema::hasTable('media') && ! Schema::hasTable('_media')) {
			Schema::rename('media', '_media');
		}
	}
};


