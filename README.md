# APBE - Site Web & Blog

Une plateforme web moderne et dynamique conçue pour **APBE**, combinant la puissance de **Laravel 12** pour le backend et la réactivité de **React 19** via **Inertia.js 2**.

## 🚀 Technologies Utilisées

Ce projet repose sur une stack technologique de pointe :

- **Backend** : [Laravel 12](https://laravel.com) (PHP ^8.2)
- **Frontend** : [React 19](https://react.dev) avec [TypeScript](https://www.typescriptlang.org/)
- **Liaison SPA** : [Inertia.js 2](https://inertiajs.com)
- **Design & Styles** : [Tailwind CSS 4](https://tailwindcss.com)
- **Panel Administration** : [FilamentPHP 4](https://filamentphp.com)
- **Base de données** : SQLite (par défaut)
- **Outil de Build** : [Vite 7](https://vitejs.dev)

## ✨ Principales Fonctionnalités

### 📝 Système de Blog
- Gestion complète des **articles** (Titre, Contenu, Médias).
- Support multi-médias (Images et Vidéos).
- Organisation par **catégories** et **tags**.
- Système de statut de publication (Brouillon, Publié).

### 🛠️ Administration (Filament)
- Panel d'administration intuitif et puissant accessible sur `/admin`.
- CRUD complet pour les ressources du blog.
- Gestion des utilisateurs et des permissions.
- Interface moderne et réactive.

### 🎨 Frontend React
- Composants réutilisables et typés avec TypeScript.
- Navigation fluide sans rechargement de page (SPA).
- Design responsive et moderne avec Tailwind CSS 4.
- Support du **SSR** (Server-Side Rendering) pour un SEO optimal.

## 📦 Installation et Configuration

Pour configurer le projet localement, suivez ces étapes :

1. **Cloner le dépôt**
   ```bash
   git clone <url-du-depot>
   cd APBE
   ```

2. **Installer les dépendances PHP**
   ```bash
   composer install
   ```

3. **Installer les dépendances JavaScript**
   ```bash
   npm install
   ```

4. **Configurer l'environnement**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

5. **Préparer la base de données**
   ```bash
   # Créer le fichier SQLite si nécessaire
   touch database/database.sqlite
   # Lancer les migrations et les seeders
   php artisan migrate --seed
   ```

6. **Lier le stockage local**
   ```bash
   php artisan storage:link
   ```

## 🛠️ Développement

Lancer les serveurs de développement :

```bash
# Lancer le serveur Laravel
php artisan serve

# Lancer le serveur Vite pour les assets
npm run dev
```

Accéder à l'application :
- **Frontend** : `http://localhost:8000`
- **Administration** : `http://localhost:8000/admin`
  - *Identifiants par défaut (si seedés) : admin@example.com / password123*

## 📁 Structure du Projet

- `app/Models/Blog` : Modèles Eloquent pour le blog (Article, Category, Tag).
- `app/Filament/Resources` : Configuration des ressources de l'interface d'administration.
- `resources/js/pages` : Pages React de l'application.
- `resources/js/components` : Composants UI partagés.
- `routes/web.php` : Définition des routes de l'application.

---
Projet développé pour **APBE**.
