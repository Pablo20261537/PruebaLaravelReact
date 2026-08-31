<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UsuarioController;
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

Route::get('/dashboard', function () {
    // dd(session('fastapi_token'));

    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/usuario-token', [UsuarioController::class,'obtenerToken']);
    Route::get('/usuarios-api', [UsuarioController::class,'obtenerUsuarios'])->name('usuarios');

    Route::put('/usuarios/{id}/estatus', [UsuarioController::class, 'actualizarEstatus'])->name('usuarios.estatus');

    Route::post('/usuarios',[UsuarioController::class, 'crearUsuario']);
    Route::delete('/usuarios/{id}',[UsuarioController::class,'eliminarUsuario']);
});

require __DIR__.'/auth.php';
