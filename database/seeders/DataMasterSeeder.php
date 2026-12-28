<?php

namespace Database\Seeders;

use App\Models\JenisPublikasi;
use App\Models\Prodi;
use Illuminate\Database\Seeder;

class DataMasterSeeder extends Seeder
{
    public function run(): void
    {
        // Program Studi
        $prodis = [
            ['nama' => 'Pendidikan Informatika',       'kode' => 'PTIK'],
            ['nama' => 'Teknik Informatika',            'kode' => 'TI'],
            ['nama' => 'Sistem Informasi',              'kode' => 'SI'],
            ['nama' => 'Manajemen Informatika',         'kode' => 'MI'],
        ];
        foreach ($prodis as $data) {
            Prodi::firstOrCreate(['kode' => $data['kode']], $data);
        }

        // Jenis Publikasi
        $jenis = [
            ['nama' => 'Jurnal Nasional Terakreditasi', 'kategori' => 'artikel', 'deskripsi' => 'Jurnal nasional dengan akreditasi Sinta 1–6'],
            ['nama' => 'Jurnal Internasional',          'kategori' => 'artikel', 'deskripsi' => 'Jurnal yang diterbitkan di luar negeri atau terindeks Scopus/WoS'],
            ['nama' => 'Prosiding Konferensi',          'kategori' => 'artikel', 'deskripsi' => 'Artikel yang dipresentasikan di seminar/konferensi'],
            ['nama' => 'Buku Referensi',                'kategori' => 'buku',    'deskripsi' => 'Buku yang diterbitkan dan ber-ISBN'],
            ['nama' => 'Buku Ajar',                     'kategori' => 'buku',    'deskripsi' => 'Buku yang digunakan sebagai bahan ajar resmi'],
            ['nama' => 'Paten',                         'kategori' => 'hki',     'deskripsi' => 'Hak paten yang terdaftar di DJKI'],
            ['nama' => 'Hak Cipta',                     'kategori' => 'hki',     'deskripsi' => 'Sertifikat hak cipta dari DJKI'],
            ['nama' => 'Merek',                         'kategori' => 'hki',     'deskripsi' => 'Hak merek yang terdaftar di DJKI'],
        ];
        foreach ($jenis as $data) {
            JenisPublikasi::firstOrCreate(['nama' => $data['nama']], $data);
        }
    }
}
