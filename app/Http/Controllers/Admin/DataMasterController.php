<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\JenisPublikasi;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DataMasterController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/DataMaster', [
            'jenisPublikasi' => JenisPublikasi::orderBy('kategori')->orderBy('nama')->get(),
        ]);
    }

    // ── Prodi routes dihapus — sistem khusus Prodi Pendidikan Informatika ────

    public function storeJenis(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'nama'      => ['required', 'string', 'max:100', 'unique:jenis_publikasi,nama'],
            'kategori'  => ['required', 'in:artikel,buku,hki'],
            'deskripsi' => ['nullable', 'string'],
        ]);

        JenisPublikasi::create($data);

        return back()->with('success', 'Jenis publikasi berhasil ditambahkan.');
    }

    public function updateJenis(Request $request, JenisPublikasi $jenis): RedirectResponse
    {
        $data = $request->validate([
            'nama'      => ['required', 'string', 'max:100', 'unique:jenis_publikasi,nama,' . $jenis->id],
            'kategori'  => ['required', 'in:artikel,buku,hki'],
            'deskripsi' => ['nullable', 'string'],
            'aktif'     => ['boolean'],
        ]);

        $jenis->update($data);

        return back()->with('success', 'Jenis publikasi berhasil diperbarui.');
    }

    public function destroyJenis(JenisPublikasi $jenis): RedirectResponse
    {
        $jenis->delete();

        return back()->with('success', 'Jenis publikasi berhasil dihapus.');
    }
}
