<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['nama', 'kategori', 'deskripsi', 'aktif'])]
class JenisPublikasi extends Model
{
    protected $table = 'jenis_publikasi';

    protected function casts(): array
    {
        return [
            'aktif' => 'boolean',
        ];
    }
}
