<?php

use App\Http\Controllers\Admin\DataMasterController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Halaman Publik
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin'       => Route::has('login'),
        'laravelVersion' => Application::VERSION,
        'phpVersion'     => PHP_VERSION,
    ]);
});

/*
|--------------------------------------------------------------------------
| Dashboard — satu route, render sesuai role
|--------------------------------------------------------------------------
*/
Route::get('/dashboard', function () {
    $role = auth()->user()?->role ?? 'mahasiswa';

    return match ($role) {
        'admin'     => Inertia::render('Admin/Dashboard'),
        'dosen'     => Inertia::render('Dosen/Dashboard'),
        'mahasiswa' => Inertia::render('Mahasiswa/Dashboard'),
        default     => abort(403, 'Peran tidak dikenali.'),
    };
})->middleware(['auth', 'verified'])->name('dashboard');

/*
|--------------------------------------------------------------------------
| Route khusus Dosen  →  /dosen/*
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'verified', 'role:dosen,admin'])
    ->prefix('dosen')
    ->name('dosen.')
    ->group(function () {
        // placeholder — akan diisi fitur dosen
    });

/*
|--------------------------------------------------------------------------
| Route khusus Mahasiswa  →  /mahasiswa/*
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'verified', 'role:mahasiswa,admin'])
    ->prefix('mahasiswa')
    ->name('mahasiswa.')
    ->group(function () {
        // placeholder — akan diisi fitur mahasiswa
    });

/*
|--------------------------------------------------------------------------
| Route khusus Admin  →  /admin/*
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'verified', 'role:admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        // Data Master — Jenis Publikasi (Prodi tidak dikelola, sistem khusus Prodi Pendidikan Informatika)
        Route::get('/data-master', [DataMasterController::class, 'index'])
            ->name('data-master.index');

        Route::post('/data-master/jenis', [DataMasterController::class, 'storeJenis'])
            ->name('data-master.jenis.store');
        Route::patch('/data-master/jenis/{jenis}', [DataMasterController::class, 'updateJenis'])
            ->name('data-master.jenis.update');
        Route::delete('/data-master/jenis/{jenis}', [DataMasterController::class, 'destroyJenis'])
            ->name('data-master.jenis.destroy');
    });

/*
|--------------------------------------------------------------------------
| Profil (semua role)
|--------------------------------------------------------------------------
*/
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
