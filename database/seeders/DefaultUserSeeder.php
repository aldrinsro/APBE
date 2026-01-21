<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;

class DefaultUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Vérifie si l'utilisateur existe déjà pour éviter les doublons
        User::updateOrCreate(
            ['email' => 'admin@example.com'], // email par défaut
            [
                'name' => 'Admin',
                'password' => bcrypt('password123'), // mot de passe par défaut
                'email_verified_at' => now(),
            ]
        );
    }
}
