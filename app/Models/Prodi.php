<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['nama', 'kode', 'aktif'])]
class Prodi extends Model
{
    protected $table = 'prodi';

    protected function casts(): array
    {
        return [
            'aktif' => 'boolean',
        ];
    }
}
