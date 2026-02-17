<?php

namespace Database\Seeders;

use App\Models\User;

use App\Models\Rol;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {

        Rol::create([
            'nombre' => 'SuperAdmin',
            
        ]);
         Rol::create([
            'nombre' => 'Admin',
            
        ]); Rol::create([
            'nombre' => 'User',
            
        ]);


        

        User::factory()->create([
            'email' => 'sadmin@sadmin.com',
            'password' => bcrypt('aaa111'),
            'role_id' =>1
        ]);
         User::factory()->create([
            'email' => 'admin@admin.com',
            'password' => bcrypt('aaa111'),
            'role_id' =>2
        ]);
         User::factory()->create([
            'email' => 'User@User.com',
            'password' => bcrypt('aaa111'),
            'role_id' =>3
        ]);

        
    }
}
