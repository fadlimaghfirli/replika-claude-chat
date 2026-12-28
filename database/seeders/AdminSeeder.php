<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@replika.test'],
            [
                'name'     => 'Administrator REPLIKA',
                'email'    => 'admin@replika.test',
                'password' => Hash::make('Admin@Replika2026!'),
                'role'     => 'admin',
                'email_verified_at' => now(),
            ]
        );
    }
}
