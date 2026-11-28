<?php

use App\Http\Controllers\PlayerResourceController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    if (Auth::check()) {
        return redirect()->route('dashboard');
    }
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
});
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get(
        '/dashboard',
        fn() => Inertia::render('Dashboard')
    )->name('dashboard');

    Route::get(
        '/army',
        fn() => Inertia::render('Army')
    )->name('army');

    Route::get(
        '/worldMap',
        fn() => Inertia::render('WorldMap')
    )->name('worldMap');

    Route::get(
        '/expeditions',
        fn() => Inertia::render('Expeditions')
    )->name('expeditions');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
