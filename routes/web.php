<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/news', function () {
    return Inertia::render('News');
});

Route::get('/events', function () {
    return Inertia::render('Events');
});

Route::get('/administration', function () {
    return Inertia::render('Administration');
});

Route::get('/academics', function () {
    return Inertia::render('Academics');
});

Route::get('/faculties/{slug}', function ($slug) {
    return Inertia::render('Faculty', ['slug' => $slug]);
});

Route::get('/departments/{slug}', function ($slug) {
    return Inertia::render('Department', ['slug' => $slug]);
});

Route::get('/staff/{id}', function ($id) {
    return Inertia::render('StaffProfile', ['id' => $id]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
