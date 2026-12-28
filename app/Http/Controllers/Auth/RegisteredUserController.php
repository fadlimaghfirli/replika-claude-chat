<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

/**
 * Registrasi publik dinonaktifkan.
 * Akun dibuat oleh Admin melalui halaman Manajemen Pengguna.
 */
class RegisteredUserController extends Controller
{
    public function create(): RedirectResponse
    {
        return redirect()->route('login')->with(
            'status',
            'Pendaftaran mandiri tidak tersedia. Hubungi administrator untuk mendapatkan akun.'
        );
    }

    public function store(Request $request): RedirectResponse
    {
        return redirect()->route('login')->with(
            'status',
            'Pendaftaran mandiri tidak tersedia. Hubungi administrator untuk mendapatkan akun.'
        );
    }
}
