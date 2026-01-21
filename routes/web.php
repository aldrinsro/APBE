<?php

use App\Http\Controllers\BlogController;
use App\Http\Controllers\EventController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/articles', [BlogController::class, 'index'])->name('blog.index');
Route::get('/articles/{article}', [BlogController::class, 'show'])->name('blog.show');

Route::get('/evenements', [EventController::class, 'index'])->name('events.index');
